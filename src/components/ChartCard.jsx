import { motion } from 'framer-motion';
import useStore from '../store/useStore';

export default function ChartCard({ title, children, className = '' }) {
  const darkMode = useStore(s => s.darkMode);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'} ${className}`}
    >
      <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
        {title}
      </h3>
      {children}
    </motion.div>
  );
}
