import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, Check } from 'lucide-react';
import useStore from '../store/useStore';

export default function MultiSelect({ label, filterKey, options }) {
  const [open, setOpen] = useState(false);
  const { filters, toggleFilterValue, setFilter, darkMode } = useStore();
  const selected = filters[filterKey] || [];
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150
          ${darkMode
            ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
            : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}
          ${selected.length > 0
            ? 'ring-2 ring-indigo-500/40 border-indigo-500/30'
            : ''}`}
      >
        <span className="truncate">
          {selected.length === 0
            ? label
            : `${label} (${selected.length})`}
        </span>
        <ChevronDown size={14} className={`transition-transform ml-1 flex-shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-[100] mt-1 w-56 max-h-60 overflow-y-auto rounded-xl shadow-2xl
              ${darkMode
                ? 'bg-slate-800 border border-slate-600'
                : 'bg-white border border-slate-200'}`}
            style={{ minWidth: '14rem' }}
          >
            {/* Clear selection */}
            {selected.length > 0 && (
              <button
                onClick={() => setFilter(filterKey, [])}
                className={`w-full px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 flex items-center gap-1.5 border-b
                  ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}
              >
                <X size={12} /> Clear {label}
              </button>
            )}
            {options.map(opt => {
              const isSelected = selected.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => toggleFilterValue(filterKey, opt)}
                  className={`w-full px-3 py-2 text-xs flex items-center gap-2 transition-colors
                    ${isSelected
                      ? darkMode
                        ? 'bg-indigo-600/20 text-indigo-300'
                        : 'bg-indigo-50 text-indigo-700'
                      : darkMode
                        ? 'text-slate-300 hover:bg-slate-700'
                        : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span className={`w-4 h-4 rounded flex items-center justify-center border flex-shrink-0
                    ${isSelected
                      ? 'bg-indigo-600 border-indigo-600'
                      : darkMode
                        ? 'border-slate-600'
                        : 'border-slate-300'}`}
                  >
                    {isSelected && <Check size={10} className="text-white" />}
                  </span>
                  <span className="truncate text-left">{opt}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
