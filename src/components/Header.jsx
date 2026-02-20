import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Clock, Filter } from 'lucide-react';
import useStore from '../store/useStore';

export default function Header() {
  const { darkMode, toggleTheme, hasActiveFilters, clearFilters } = useStore();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
  });
  const formattedDate = time.toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
  });

  const filtersActive = hasActiveFilters();

  return (
    <header className={`h-16 flex items-center justify-between px-6 border-b
      ${darkMode
        ? 'bg-slate-900/60 border-indigo-500/10'
        : 'bg-white/80 border-indigo-200/30'}
      backdrop-blur-md`}
    >
      <div>
        <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          India AI Impact Summit 2026
        </h2>
        <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Attendance & Insights Platform
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Clear Filters */}
        {filtersActive && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={clearFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs font-medium hover:bg-red-500/30 transition-colors"
          >
            <Filter size={14} />
            Clear Filters
          </motion.button>
        )}

        {/* Clock */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg
          ${darkMode ? 'bg-slate-800/60' : 'bg-slate-100'}`}>
          <Clock size={14} className="text-indigo-400" />
          <div>
            <div className={`text-xs font-mono font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {formattedTime}
            </div>
            <div className="text-[10px] text-slate-500">{formattedDate}</div>
          </div>
        </div>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors
            ${darkMode
              ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
              : 'bg-slate-100 text-indigo-600 hover:bg-slate-200'}`}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </motion.button>
      </div>
    </header>
  );
}
