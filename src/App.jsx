import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatBot from './components/ChatBot';
import DashboardPage from './pages/DashboardPage';
import SummitInfoPage from './pages/SummitInfoPage';
import DelegatesPage from './pages/DelegatesPage';
import AnalyticsPage from './pages/AnalyticsPage';
import InsightsPage from './pages/InsightsPage';
import ReportsPage from './pages/ReportsPage';
import RegisterPage from './pages/RegisterPage';
import OrganizationsPage from './pages/OrganizationsPage';
import useStore from './store/useStore';

function App() {
  const { activePage, sidebarCollapsed, darkMode, loadDelegates } = useStore();

  // Load delegates from API on mount
  useEffect(() => {
    loadDelegates();
  }, [loadDelegates]);

  const pages = {
    dashboard: DashboardPage,
    summitInfo: SummitInfoPage,
    delegates: DelegatesPage,
    organizations: OrganizationsPage,
    analytics: AnalyticsPage,
    insights: InsightsPage,
    reports: ReportsPage,
    register: RegisterPage,
  };

  const ActivePage = pages[activePage] || DashboardPage;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'}`}>
      {/* Background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl
          ${darkMode ? 'bg-indigo-600/5' : 'bg-indigo-300/10'}`} />
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl
          ${darkMode ? 'bg-cyan-600/5' : 'bg-cyan-300/10'}`} />
      </div>

      <Sidebar />

      <main
        className="transition-all duration-300 relative"
        style={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
      >
        <Header />
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <ActivePage />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Floating ChatBot */}
      <ChatBot />
    </div>
  );
}

export default App;
