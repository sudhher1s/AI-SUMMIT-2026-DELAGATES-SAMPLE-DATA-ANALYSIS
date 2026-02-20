import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronUp, ChevronDown, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import useStore from '../store/useStore';

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'country', label: 'Country' },
  { key: 'organization', label: 'Organization' },
  { key: 'category', label: 'Category' },
  { key: 'topic', label: 'Topic' },
  { key: 'ideaSubmitted', label: 'Idea Submitted' },
  { key: 'status', label: 'Status' },
  { key: 'summitDay', label: 'Day' },
];

const PAGE_SIZE = 10;

export default function DataTable() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const { darkMode, setSearchQuery, filters } = useStore();
  const filtered = getFilteredDelegates();

  const [sortKey, setSortKey] = useState('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(0);
  const [localSearch, setLocalSearch] = useState('');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const sorted = useMemo(() => {
    const data = [...filtered];
    data.sort((a, b) => {
      const valA = (a[sortKey] || '').toLowerCase();
      const valB = (b[sortKey] || '').toLowerCase();
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
    return data;
  }, [filtered, sortKey, sortAsc]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paged = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleSearch = (e) => {
    const val = e.target.value;
    setLocalSearch(val);
    setSearchQuery(val);
    setPage(0);
  };

  const exportCSV = () => {
    const header = COLUMNS.map(c => c.label).join(',');
    const rows = sorted.map(d =>
      COLUMNS.map(c => `"${(d[c.key] || '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'delegates_export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className={`rounded-2xl overflow-hidden ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
    >
      {/* Table Header */}
      <div className="flex items-center justify-between p-4 border-b border-indigo-500/10">
        <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Delegate Records
          <span className="ml-2 text-xs font-normal text-slate-500">
            ({sorted.length} records)
          </span>
        </h3>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs
            ${darkMode ? 'bg-slate-800/80 border border-slate-700/50' : 'bg-white border border-slate-200'}`}>
            <Search size={14} className="text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={handleSearch}
              placeholder="Search name, org..."
              className={`bg-transparent outline-none w-40 ${darkMode ? 'text-white placeholder-slate-500' : 'text-slate-800 placeholder-slate-400'}`}
            />
          </div>
          {/* Export */}
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/20 text-indigo-400 text-xs font-medium hover:bg-indigo-600/30 transition-colors"
          >
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className={darkMode ? 'bg-slate-800/40' : 'bg-slate-50'}>
              {COLUMNS.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`px-4 py-3 text-left font-semibold cursor-pointer select-none whitespace-nowrap
                    ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'}
                    transition-colors`}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (
                      sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((d, i) => (
              <motion.tr
                key={d.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className={`border-t transition-colors
                  ${darkMode
                    ? 'border-slate-800/50 hover:bg-slate-800/40'
                    : 'border-slate-100 hover:bg-slate-50'}`}
              >
                <td className={`px-4 py-3 font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{d.name}</td>
                <td className={`px-4 py-3 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{d.country}</td>
                <td className={`px-4 py-3 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{d.organization}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium
                    ${d.category === 'Tech Giant' ? 'bg-cyan-500/20 text-cyan-400' :
                      d.category === 'Government' ? 'bg-indigo-500/20 text-indigo-400' :
                      d.category === 'Startup' ? 'bg-purple-500/20 text-purple-400' :
                      d.category === 'Researcher' ? 'bg-emerald-500/20 text-emerald-400' :
                      d.category === 'Investor' ? 'bg-amber-500/20 text-amber-400' :
                      d.category === 'Industry Leader' ? 'bg-orange-500/20 text-orange-400' :
                      d.category === 'International Org' ? 'bg-sky-500/20 text-sky-400' :
                      'bg-slate-500/20 text-slate-400'}`}>
                    {d.category}
                  </span>
                </td>
                <td className={`px-4 py-3 max-w-[160px] truncate ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{d.topic}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${d.ideaSubmitted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-500/20 text-slate-400'}`}>
                    {d.ideaSubmitted ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold
                    ${d.status === 'Present'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/20 text-red-400'}`}>
                    {d.status}
                  </span>
                </td>
                <td className={`px-4 py-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{d.summitDay}</td>
              </motion.tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="text-center py-8 text-slate-500">
                  No delegates match current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-indigo-500/10">
        <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          Page {page + 1} of {Math.max(totalPages, 1)}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
            className={`p-1.5 rounded-lg transition-colors disabled:opacity-30
              ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
            disabled={page >= totalPages - 1}
            className={`p-1.5 rounded-lg transition-colors disabled:opacity-30
              ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
