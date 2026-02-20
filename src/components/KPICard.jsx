import { motion } from 'framer-motion';
import useAnimatedCounter from '../hooks/useAnimatedCounter';
import useStore from '../store/useStore';

export default function KPICard({ title, value, icon: Icon, color, delay = 0, pct }) {
  const darkMode = useStore(s => s.darkMode);
  const animatedValue = useAnimatedCounter(value);

  const gradients = {
    indigo: 'from-indigo-500 to-indigo-700',
    cyan: 'from-cyan-400 to-cyan-600',
    purple: 'from-purple-500 to-purple-700',
    emerald: 'from-emerald-400 to-emerald-600',
    amber: 'from-amber-400 to-amber-600',
    rose: 'from-rose-400 to-rose-600',
    blue: 'from-blue-400 to-blue-600',
  };

  const glowColors = {
    indigo: 'hover:shadow-indigo-500/20',
    cyan: 'hover:shadow-cyan-500/20',
    purple: 'hover:shadow-purple-500/20',
    emerald: 'hover:shadow-emerald-500/20',
    amber: 'hover:shadow-amber-500/20',
    rose: 'hover:shadow-rose-500/20',
    blue: 'hover:shadow-blue-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.08, duration: 0.5 }}
      whileHover={{ scale: 1.04, y: -2 }}
      className={`relative rounded-2xl p-4 overflow-hidden cursor-pointer transition-shadow duration-300
        hover:shadow-xl ${glowColors[color] || glowColors.indigo}
        ${darkMode ? 'glass' : 'glass-light shadow-sm'}`}
    >
      {/* Background gradient accent */}
      <div className={`absolute top-0 right-0 w-20 h-20 rounded-full bg-gradient-to-br ${gradients[color] || gradients.indigo} opacity-10 -translate-y-6 translate-x-6`} />

      <div className="flex items-start justify-between relative z-10">
        <div className="min-w-0">
          <p className={`text-[11px] font-medium mb-1 truncate ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            {title}
          </p>
          <p className={`text-xl font-bold tabular-nums ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            {animatedValue.toLocaleString()}
          </p>
          {pct && (
            <span className="inline-block mt-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-400">
              {pct}% of total
            </span>
          )}
        </div>
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradients[color] || gradients.indigo} flex items-center justify-center shadow-lg flex-shrink-0`}>
          <Icon size={18} className="text-white" />
        </div>
      </div>
    </motion.div>
  );
}
