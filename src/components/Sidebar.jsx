import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Lightbulb, FileBarChart,
  ChevronLeft, ChevronRight, Sparkles, BarChart3, Building2, UserPlus, Info
} from 'lucide-react';
import useStore from '../store/useStore';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'summitInfo', label: 'Summit Info', icon: Info },
  { id: 'delegates', label: 'Delegates', icon: Users },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
  { id: 'reports', label: 'Reports', icon: FileBarChart },
  { id: 'register', label: 'Register', icon: UserPlus },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, activePage, setActivePage, darkMode } = useStore();

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed left-0 top-0 h-screen z-50 flex flex-col
        ${darkMode
          ? 'bg-slate-900/80 border-r border-indigo-500/10'
          : 'bg-white/90 border-r border-indigo-200/40'}
        backdrop-blur-xl`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-indigo-500/10">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center flex-shrink-0">
          <Sparkles size={20} className="text-white" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h1 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                India AI Summit 2026
              </h1>
              <p className="text-[10px] text-indigo-400">Bharat Mandapam, New Delhi</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                ${isActive
                  ? 'bg-gradient-to-r from-indigo-600/30 to-cyan-600/20 text-indigo-300 shadow-lg shadow-indigo-500/10'
                  : darkMode
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
            >
              <Icon size={20} className="flex-shrink-0" />
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className={`mx-auto mb-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors
          ${darkMode
            ? 'bg-slate-800 text-slate-400 hover:text-white'
            : 'bg-slate-100 text-slate-500 hover:text-slate-800'}`}
      >
        {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </motion.aside>
  );
}
