import { motion } from 'framer-motion';
import KPISection from '../components/KPISection';
import FilterPanel from '../components/FilterPanel';
import DomesticForeignPie from '../components/charts/DomesticForeignPie';
import DelegatesByCountryBar from '../components/charts/DelegatesByCountryBar';
import CategoryByCountryStacked from '../components/charts/CategoryByCountryStacked';
import AttendanceTrendLine from '../components/charts/AttendanceTrendLine';
import IdeasByDomainBar from '../components/charts/IdeasByDomainBar';
import AIInsightsPanel from '../components/AIInsightsPanel';
import DataTable from '../components/DataTable';

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* KPI Cards */}
      <KPISection />

      {/* Filter Panel (z-30 so dropdowns layer above charts) */}
      <FilterPanel />

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 relative z-0">
        <DomesticForeignPie />
        <DelegatesByCountryBar />
        <CategoryByCountryStacked />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AttendanceTrendLine />
        <IdeasByDomainBar />
      </div>

      {/* AI Insights */}
      <AIInsightsPanel />

      {/* Data Table */}
      <DataTable />
    </motion.div>
  );
}
