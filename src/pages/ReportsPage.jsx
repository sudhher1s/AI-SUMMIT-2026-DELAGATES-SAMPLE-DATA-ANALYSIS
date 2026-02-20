import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { FileBarChart, Download, FileText, Globe, Users, TrendingUp, PieChart, Lightbulb, BarChart3, Calendar, Building2, Shield } from 'lucide-react';
import useStore from '../store/useStore';
import FilterPanel from '../components/FilterPanel';

export default function ReportsPage() {
  const darkMode = useStore(s => s.darkMode);
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const filtered = getFilteredDelegates();
  const [exported, setExported] = useState(null);

  const stats = useMemo(() => {
    const total = filtered.length;
    const present = filtered.filter(d => d.status === 'Present').length;
    const absent = total - present;
    const foreign = filtered.filter(d => d.country !== 'India').length;
    const indian = total - foreign;
    const ideas = filtered.filter(d => d.ideaSubmitted).length;
    const uniqueCountries = new Set(filtered.map(d => d.country)).size;
    const uniqueOrgs = new Set(filtered.map(d => d.organization)).size;

    // Category summary
    const catCounts = {};
    filtered.forEach(d => { catCounts[d.category] = (catCounts[d.category] || 0) + 1; });
    const categories = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);

    // Country summary
    const countryCounts = {};
    filtered.forEach(d => { countryCounts[d.country] = (countryCounts[d.country] || 0) + 1; });
    const countries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);

    // Domain summary
    const domainCounts = {};
    filtered.forEach(d => { if (d.ideaDomain) domainCounts[d.ideaDomain] = (domainCounts[d.ideaDomain] || 0) + 1; });
    const domains = Object.entries(domainCounts).sort((a, b) => b[1] - a[1]);

    // Day summary
    const dayCounts = {};
    filtered.forEach(d => {
      if (!dayCounts[d.summitDay]) dayCounts[d.summitDay] = { total: 0, present: 0 };
      dayCounts[d.summitDay].total++;
      if (d.status === 'Present') dayCounts[d.summitDay].present++;
    });
    const days = Object.entries(dayCounts).sort((a, b) => a[0].localeCompare(b[0]));

    // Topic summary
    const topicCounts = {};
    filtered.forEach(d => { topicCounts[d.topic] = (topicCounts[d.topic] || 0) + 1; });
    const topics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).slice(0, 10);

    return { total, present, absent, foreign, indian, ideas, uniqueCountries, uniqueOrgs, categories, countries, domains, days, topics };
  }, [filtered]);

  const downloadCSV = (filename, header, rows) => {
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setExported(filename);
    setTimeout(() => setExported(null), 2000);
  };

  const reports = [
    {
      title: 'Full Delegate Report',
      description: `Complete data for all ${stats.total} delegates`,
      icon: FileText,
      color: 'bg-indigo-500/10 text-indigo-400',
      action: () => {
        const header = 'Name,Country,Organization,Category,Topic,Idea,Domain,Status,Day';
        const rows = filtered.map(d =>
          [d.name, d.country, d.organization, d.category, d.topic, d.ideaSubmitted, d.ideaDomain, d.status, d.summitDay]
            .map(v => `"${(v || '').replace(/"/g, '""')}"`)
            .join(',')
        );
        downloadCSV('ai_summit_2026_full_report.csv', header, rows);
      },
    },
    {
      title: 'Country Report',
      description: `Distribution across ${stats.uniqueCountries} countries`,
      icon: Globe,
      color: 'bg-cyan-500/10 text-cyan-400',
      action: () => {
        const header = 'Country,Delegates,Present,Absent,Attendance Rate';
        const rows = stats.countries.map(([c, n]) => {
          const countryDelegates = filtered.filter(d => d.country === c);
          const p = countryDelegates.filter(d => d.status === 'Present').length;
          return `"${c}",${n},${p},${n - p},${((p / n) * 100).toFixed(1)}%`;
        });
        downloadCSV('country_distribution.csv', header, rows);
      },
    },
    {
      title: 'Ideas & Domains Report',
      description: `${stats.ideas} ideas across ${stats.domains.length} domains`,
      icon: Lightbulb,
      color: 'bg-amber-500/10 text-amber-400',
      action: () => {
        const header = 'Domain,Ideas Count,Percentage';
        const rows = stats.domains.map(([d, n]) =>
          `"${d}",${n},${((n / stats.total) * 100).toFixed(1)}%`
        );
        downloadCSV('ideas_analytics.csv', header, rows);
      },
    },
    {
      title: 'Category Report',
      description: `Breakdown by ${stats.categories.length} delegate categories`,
      icon: PieChart,
      color: 'bg-purple-500/10 text-purple-400',
      action: () => {
        const header = 'Category,Count,Percentage';
        const rows = stats.categories.map(([c, n]) =>
          `"${c}",${n},${((n / stats.total) * 100).toFixed(1)}%`
        );
        downloadCSV('category_report.csv', header, rows);
      },
    },
    {
      title: 'Attendance Report',
      description: `Day-wise attendance across ${stats.days.length} days`,
      icon: Calendar,
      color: 'bg-emerald-500/10 text-emerald-400',
      action: () => {
        const header = 'Day,Total,Present,Absent,Rate';
        const rows = stats.days.map(([day, data]) =>
          `"${day}",${data.total},${data.present},${data.total - data.present},${((data.present / data.total) * 100).toFixed(1)}%`
        );
        downloadCSV('attendance_report.csv', header, rows);
      },
    },
    {
      title: 'Organization Report',
      description: `Delegates from ${stats.uniqueOrgs} organizations`,
      icon: Building2,
      color: 'bg-rose-500/10 text-rose-400',
      action: () => {
        const orgCounts = {};
        filtered.forEach(d => { orgCounts[d.organization] = (orgCounts[d.organization] || 0) + 1; });
        const header = 'Organization,Delegates';
        const rows = Object.entries(orgCounts).sort((a, b) => b[1] - a[1]).map(([o, n]) =>
          `"${o}",${n}`
        );
        downloadCSV('organization_report.csv', header, rows);
      },
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Reports & Export Center</h2>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Generate and download analytics reports with current filters applied
        </p>
      </div>

      <FilterPanel />

      {/* Summary Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Total', value: stats.total, color: 'text-indigo-400' },
          { label: 'Present', value: stats.present, color: 'text-emerald-400' },
          { label: 'Absent', value: stats.absent, color: 'text-red-400' },
          { label: 'Indian', value: stats.indian, color: 'text-orange-400' },
          { label: 'Foreign', value: stats.foreign, color: 'text-cyan-400' },
          { label: 'Ideas', value: stats.ideas, color: 'text-amber-400' },
          { label: 'Countries', value: stats.uniqueCountries, color: 'text-purple-400' },
          { label: 'Orgs', value: stats.uniqueOrgs, color: 'text-rose-400' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className={`rounded-xl p-3 text-center ${darkMode ? 'glass' : 'glass-light shadow-sm'}`}
          >
            <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
            <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Inline Quick Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Countries Quick View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Globe size={16} className="text-cyan-400" />
            <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Country Distribution</h3>
          </div>
          <div className="space-y-2">
            {stats.countries.slice(0, 6).map(([country, count]) => (
              <div key={country} className="flex items-center gap-3">
                <span className={`text-xs w-24 truncate ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{country}</span>
                <div className="flex-1">
                  <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / stats.total) * 100}%` }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                    />
                  </div>
                </div>
                <span className={`text-xs font-semibold w-8 text-right ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{count}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Day-wise Attendance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={16} className="text-emerald-400" />
            <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Day-wise Attendance</h3>
          </div>
          <div className="space-y-3">
            {stats.days.map(([day, data]) => {
              const rate = data.total > 0 ? ((data.present / data.total) * 100).toFixed(0) : 0;
              return (
                <div key={day}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{day}</span>
                    <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {data.present}/{data.total} ({rate}%)
                    </span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${rate}%` }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Export Cards */}
      <div>
        <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Download Reports
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report, i) => {
            const Icon = report.icon;
            const isExported = exported === report.title;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
              >
                <div className={`w-10 h-10 rounded-xl ${report.color.split(' ')[0]} flex items-center justify-center mb-3`}>
                  <Icon size={20} className={report.color.split(' ')[1]} />
                </div>
                <h4 className={`text-sm font-semibold mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {report.title}
                </h4>
                <p className={`text-xs mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {report.description}
                </p>
                <button
                  onClick={report.action}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-indigo-500/20"
                >
                  <Download size={14} /> Download CSV
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Export success toast */}
      {exported && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-6 right-6 px-4 py-3 rounded-xl bg-emerald-600 text-white text-sm font-medium shadow-lg shadow-emerald-600/30 z-50"
        >
          ✓ Downloaded {exported}
        </motion.div>
      )}
    </motion.div>
  );
}
