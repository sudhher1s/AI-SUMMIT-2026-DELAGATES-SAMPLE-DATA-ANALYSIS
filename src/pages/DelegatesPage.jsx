import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { Users, Globe, TrendingUp, Lightbulb } from 'lucide-react';
import FilterPanel from '../components/FilterPanel';
import DataTable from '../components/DataTable';
import useStore from '../store/useStore';

export default function DelegatesPage() {
  const darkMode = useStore(s => s.darkMode);
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const delegates = useStore(s => s.delegates);
  const filtered = getFilteredDelegates();

  const summary = useMemo(() => ({
    total: filtered.length,
    present: filtered.filter(d => d.status === 'Present').length,
    foreign: filtered.filter(d => d.country !== 'India').length,
    ideas: filtered.filter(d => d.ideaSubmitted).length,
  }), [filtered]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Delegate Management
        </h2>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Browse, search, and filter all summit delegates
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Users, label: 'Total', value: summary.total, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { icon: TrendingUp, label: 'Present', value: summary.present, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { icon: Globe, label: 'Foreign', value: summary.foreign, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { icon: Lightbulb, label: 'Ideas', value: summary.ideas, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl p-3 flex items-center gap-3 ${darkMode ? 'glass' : 'glass-light shadow-sm'}`}
          >
            <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center flex-shrink-0`}>
              <s.icon size={18} className={s.color} />
            </div>
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{s.value}</p>
              <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <FilterPanel />
      <DataTable />
    </motion.div>
  );
}
