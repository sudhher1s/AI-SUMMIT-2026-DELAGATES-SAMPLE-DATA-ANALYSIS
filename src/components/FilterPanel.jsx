import { motion } from 'framer-motion';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import MultiSelect from './MultiSelect';
import useStore from '../store/useStore';
import {
  allCountries, allCategories, allOrganizations,
  allTopics, allSummitDays, allStatuses, allIdeaDomains
} from '../data/mockDelegates';

export default function FilterPanel() {
  const { clearFilters, hasActiveFilters, darkMode } = useStore();
  const filtersActive = hasActiveFilters();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`rounded-2xl p-4 relative z-30 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-indigo-400" />
          <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Filters
          </h3>
          {filtersActive && (
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          )}
        </div>
        {filtersActive && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
          >
            <RotateCcw size={12} /> Reset All
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2">
        <MultiSelect label="Country" filterKey="countries" options={allCountries} />
        <MultiSelect label="Category" filterKey="categories" options={allCategories} />
        <MultiSelect label="Organization" filterKey="organizations" options={allOrganizations} />
        <MultiSelect label="Topic" filterKey="topics" options={allTopics} />
        <MultiSelect label="Idea Domain" filterKey="ideaDomains" options={allIdeaDomains} />
        <MultiSelect label="Summit Day" filterKey="summitDays" options={allSummitDays} />
        <MultiSelect label="Status" filterKey="statuses" options={allStatuses} />
      </div>
    </motion.div>
  );
}
