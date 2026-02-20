import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { BarChart3, ArrowUpRight, ArrowDownRight, Minus, Activity, Layers, Radar } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RadarShape, Legend } from 'recharts';
import useStore from '../store/useStore';
import FilterPanel from '../components/FilterPanel';

const PIE_COLORS = ['#6366f1', '#22d3ee', '#a855f7', '#10b981', '#f59e0b', '#f43f5e', '#64748b'];

export default function AnalyticsPage() {
  const darkMode = useStore(s => s.darkMode);
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const delegates = useStore(s => s.delegates);
  const hasActiveFilters = useStore(s => s.hasActiveFilters);
  const filtered = getFilteredDelegates();
  const isFiltered = hasActiveFilters();
  const [activeTab, setActiveTab] = useState('overview');

  const analytics = useMemo(() => {
    const compute = (data) => {
      const total = data.length;
      const present = data.filter(d => d.status === 'Present').length;
      const foreign = data.filter(d => d.country !== 'India').length;
      const ideas = data.filter(d => d.ideaSubmitted).length;
      const countries = new Set(data.map(d => d.country)).size;
      const orgs = new Set(data.map(d => d.organization)).size;

      const catCounts = {};
      data.forEach(d => { catCounts[d.category] = (catCounts[d.category] || 0) + 1; });

      const domainCounts = {};
      data.forEach(d => { if (d.ideaDomain) domainCounts[d.ideaDomain] = (domainCounts[d.ideaDomain] || 0) + 1; });

      const dayCounts = {};
      data.forEach(d => {
        if (!dayCounts[d.summitDay]) dayCounts[d.summitDay] = { total: 0, present: 0 };
        dayCounts[d.summitDay].total++;
        if (d.status === 'Present') dayCounts[d.summitDay].present++;
      });

      return { total, present, foreign, ideas, countries, orgs, catCounts, domainCounts, dayCounts };
    };

    const all = compute(delegates);
    const current = compute(filtered);

    // Category pie data
    const catPie = Object.entries(current.catCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // Domain bar data
    const domainBar = Object.entries(current.domainCounts)
      .map(([domain, count]) => ({ domain, count }))
      .sort((a, b) => b.count - a.count);

    // Radar data (category comparison)
    const radarData = Object.entries(all.catCounts).map(([cat, allCount]) => ({
      category: cat,
      all: allCount,
      filtered: current.catCounts[cat] || 0,
    }));

    // Day comparison
    const dayComparison = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'].map(day => ({
      day,
      allTotal: all.dayCounts[day]?.total || 0,
      allPresent: all.dayCounts[day]?.present || 0,
      filteredTotal: current.dayCounts[day]?.total || 0,
      filteredPresent: current.dayCounts[day]?.present || 0,
    }));

    return { all, current, catPie, domainBar, radarData, dayComparison };
  }, [filtered, delegates]);

  const ComparisonMetric = ({ label, allVal, filtVal, delay }) => {
    const diff = allVal > 0 ? (((filtVal - allVal) / allVal) * 100).toFixed(1) : 0;
    const isUp = diff > 0;
    const isNeutral = diff == 0;
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className={`rounded-xl p-4 ${darkMode ? 'glass' : 'glass-light shadow-sm'}`}
      >
        <p className={`text-[10px] font-medium mb-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{label}</p>
        <div className="flex items-end justify-between">
          <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{filtVal}</p>
          {isFiltered && (
            <div className={`flex items-center gap-0.5 text-[10px] font-semibold ${isNeutral ? 'text-slate-400' : isUp ? 'text-emerald-400' : 'text-red-400'}`}>
              {isNeutral ? <Minus size={10} /> : isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              {isNeutral ? '0' : diff}%
            </div>
          )}
        </div>
        {isFiltered && (
          <p className={`text-[10px] mt-1 ${darkMode ? 'text-slate-600' : 'text-slate-300'}`}>
            of {allVal} total
          </p>
        )}
      </motion.div>
    );
  };

  const tooltipStyle = {
    backgroundColor: darkMode ? '#1e293b' : '#fff',
    border: '1px solid rgba(99,102,241,0.2)',
    borderRadius: '12px',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    fontSize: '12px',
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'comparison', label: 'Comparison' },
    { id: 'distribution', label: 'Distribution' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Advanced Analytics
        </h2>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Comparative analysis & multi-dimensional insights
        </p>
      </div>

      <FilterPanel />

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl w-fit ${darkMode ? 'bg-slate-800/60' : 'bg-slate-100'}`}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all
              ${activeTab === tab.id
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-500/20'
                : darkMode
                  ? 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-white'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <ComparisonMetric label="Delegates" allVal={analytics.all.total} filtVal={analytics.current.total} delay={0.05} />
        <ComparisonMetric label="Present" allVal={analytics.all.present} filtVal={analytics.current.present} delay={0.08} />
        <ComparisonMetric label="Foreign" allVal={analytics.all.foreign} filtVal={analytics.current.foreign} delay={0.11} />
        <ComparisonMetric label="Ideas" allVal={analytics.all.ideas} filtVal={analytics.current.ideas} delay={0.14} />
        <ComparisonMetric label="Countries" allVal={analytics.all.countries} filtVal={analytics.current.countries} delay={0.17} />
        <ComparisonMetric label="Organizations" allVal={analytics.all.orgs} filtVal={analytics.current.orgs} delay={0.2} />
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Category Pie */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Category Distribution
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={analytics.catPie}
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  innerRadius={50}
                  paddingAngle={3}
                  dataKey="value"
                  animationDuration={1200}
                >
                  {analytics.catPie.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '10px', color: darkMode ? '#94a3b8' : '#475569' }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Domain Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Ideas by Domain
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={analytics.domainBar} layout="vertical" margin={{ top: 5, right: 15, left: 15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
                <XAxis type="number" tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }} />
                <YAxis dataKey="domain" type="category" width={85} tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" fill="url(#analyticsDomainGrad)" radius={[0, 6, 6, 0]} animationDuration={1200} />
                <defs>
                  <linearGradient id="analyticsDomainGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      )}

      {activeTab === 'comparison' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Category Comparison (All vs Filtered)
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsRadar cx="50%" cy="50%" outerRadius="70%" data={analytics.radarData}>
                <PolarGrid stroke={darkMode ? 'rgba(99,102,241,0.15)' : 'rgba(0,0,0,0.08)'} />
                <PolarAngleAxis dataKey="category" tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }} />
                <PolarRadiusAxis tick={{ fontSize: 9, fill: '#64748b' }} />
                <RadarShape name="All Delegates" dataKey="all" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
                <RadarShape name="Filtered" dataKey="filtered" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} strokeWidth={2} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Tooltip contentStyle={tooltipStyle} />
              </RechartsRadar>
            </ResponsiveContainer>
          </motion.div>

          {/* Day Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Day-wise Attendance Comparison
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={analytics.dayComparison} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }} />
                <YAxis tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="allPresent" name="All Present" fill="#6366f1" radius={[4, 4, 0, 0]} animationDuration={1200} />
                <Bar dataKey="filteredPresent" name="Filtered Present" fill="#22d3ee" radius={[4, 4, 0, 0]} animationDuration={1200} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      )}

      {activeTab === 'distribution' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Indian vs Foreign by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Indian vs Foreign by Category
            </h3>
            {(() => {
              const catData = {};
              filtered.forEach(d => {
                if (!catData[d.category]) catData[d.category] = { category: d.category, Indian: 0, Foreign: 0 };
                if (d.country === 'India') catData[d.category].Indian++;
                else catData[d.category].Foreign++;
              });
              const data = Object.values(catData).sort((a, b) => (b.Indian + b.Foreign) - (a.Indian + a.Foreign));
              return (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
                    <XAxis dataKey="category" tick={{ fontSize: 9, fill: darkMode ? '#94a3b8' : '#64748b' }} angle={-25} textAnchor="end" height={50} />
                    <YAxis tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '10px' }} />
                    <Bar dataKey="Indian" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} animationDuration={1200} />
                    <Bar dataKey="Foreign" stackId="a" fill="#22d3ee" radius={[4, 4, 0, 0]} animationDuration={1200} />
                  </BarChart>
                </ResponsiveContainer>
              );
            })()}
          </motion.div>

          {/* Status Distribution Pie */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Attendance Overview
            </h3>
            {(() => {
              const present = filtered.filter(d => d.status === 'Present').length;
              const absent = filtered.length - present;
              const data = [
                { name: 'Present', value: present },
                { name: 'Absent', value: absent },
              ];
              return (
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      innerRadius={55}
                      paddingAngle={5}
                      dataKey="value"
                      animationDuration={1200}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      <Cell fill="#10b981" stroke="transparent" />
                      <Cell fill="#f43f5e" stroke="transparent" />
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '11px', color: darkMode ? '#94a3b8' : '#475569' }} />
                  </PieChart>
                </ResponsiveContainer>
              );
            })()}
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
