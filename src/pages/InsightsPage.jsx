import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { Brain, Globe, MessageSquare, Lightbulb, TrendingUp, Sparkles, BarChart3, PieChart, Users, Award, Zap, Target, Building2 } from 'lucide-react';
import useStore from '../store/useStore';
import FilterPanel from '../components/FilterPanel';

const iconBgMap = {
  cyan: 'bg-cyan-500/10',
  indigo: 'bg-indigo-500/10',
  purple: 'bg-purple-500/10',
  amber: 'bg-amber-500/10',
  emerald: 'bg-emerald-500/10',
  rose: 'bg-rose-500/10',
};
const iconColorMap = {
  cyan: 'text-cyan-400',
  indigo: 'text-indigo-400',
  purple: 'text-purple-400',
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
  rose: 'text-rose-400',
};
const badgeBgMap = {
  cyan: 'bg-cyan-500/10 text-cyan-400',
  indigo: 'bg-indigo-500/10 text-indigo-400',
  purple: 'bg-purple-500/10 text-purple-400',
  amber: 'bg-amber-500/10 text-amber-400',
  emerald: 'bg-emerald-500/10 text-emerald-400',
  rose: 'bg-rose-500/10 text-rose-400',
};
const barGradients = {
  cyan: 'from-cyan-500 to-indigo-500',
  indigo: 'from-indigo-500 to-purple-500',
  purple: 'from-purple-500 to-pink-500',
  amber: 'from-amber-500 to-orange-500',
  emerald: 'from-emerald-500 to-teal-500',
  rose: 'from-rose-500 to-pink-500',
};

export default function InsightsPage() {
  const darkMode = useStore(s => s.darkMode);
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const delegates = useStore(s => s.delegates);
  const filtered = getFilteredDelegates();

  const analytics = useMemo(() => {
    if (filtered.length === 0) return null;

    // Country breakdown
    const countryCounts = {};
    filtered.forEach(d => { countryCounts[d.country] = (countryCounts[d.country] || 0) + 1; });
    const topCountries = Object.entries(countryCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    // Category breakdown
    const catCounts = {};
    filtered.forEach(d => { catCounts[d.category] = (catCounts[d.category] || 0) + 1; });
    const topCategories = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);

    // Topic breakdown
    const topicCounts = {};
    filtered.forEach(d => { topicCounts[d.topic] = (topicCounts[d.topic] || 0) + 1; });
    const topTopics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);

    // Domain breakdown
    const domainCounts = {};
    filtered.forEach(d => { if (d.ideaDomain) domainCounts[d.ideaDomain] = (domainCounts[d.ideaDomain] || 0) + 1; });
    const topDomains = Object.entries(domainCounts).sort((a, b) => b[1] - a[1]);

    // Organization breakdown
    const orgCounts = {};
    filtered.forEach(d => { orgCounts[d.organization] = (orgCounts[d.organization] || 0) + 1; });
    const topOrgs = Object.entries(orgCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

    // Attendance rate
    const presentCount = filtered.filter(d => d.status === 'Present').length;
    const attendanceRate = ((presentCount / filtered.length) * 100).toFixed(1);

    // Foreign %
    const foreignCount = filtered.filter(d => d.country !== 'India').length;
    const foreignPct = ((foreignCount / filtered.length) * 100).toFixed(1);

    // Ideas count
    const ideasCount = filtered.filter(d => d.ideaSubmitted).length;
    const ideasRate = ((ideasCount / filtered.length) * 100).toFixed(1);

    // Per-day stats
    const dayStats = {};
    filtered.forEach(d => {
      if (!dayStats[d.summitDay]) dayStats[d.summitDay] = { total: 0, present: 0 };
      dayStats[d.summitDay].total++;
      if (d.status === 'Present') dayStats[d.summitDay].present++;
    });
    const busiestDay = Object.entries(dayStats).sort((a, b) => b[1].total - a[1].total)[0];

    // Country diversity index
    const uniqueCountries = Object.keys(countryCounts).length;

    return {
      topCountries, topCategories, topTopics, topDomains, topOrgs,
      attendanceRate, foreignPct, foreignCount, ideasCount, ideasRate,
      total: filtered.length, presentCount, uniqueCountries,
      busiestDay: busiestDay ? { day: busiestDay[0], ...busiestDay[1] } : null,
    };
  }, [filtered]);

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        No data available for current filters.
      </div>
    );
  }

  const InsightCard = ({ icon: Icon, color, title, children, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-8 h-8 rounded-lg ${iconBgMap[color] || iconBgMap.indigo} flex items-center justify-center`}>
          <Icon size={16} className={iconColorMap[color] || iconColorMap.indigo} />
        </div>
        <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{title}</h3>
      </div>
      {children}
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Deep Insights & Analytics
        </h2>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          AI-derived analytics from {analytics.total} delegates across {analytics.uniqueCountries} countries
        </p>
      </div>

      <FilterPanel />

      {/* Key Metrics - 6 cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { icon: Users, label: 'Total Delegates', value: analytics.total, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { icon: TrendingUp, label: 'Attendance Rate', value: `${analytics.attendanceRate}%`, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { icon: Globe, label: 'International', value: `${analytics.foreignPct}%`, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { icon: Lightbulb, label: 'Ideas Submitted', value: analytics.ideasCount, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { icon: Target, label: 'Countries', value: analytics.uniqueCountries, color: 'text-purple-400', bg: 'bg-purple-500/10' },
          { icon: Zap, label: 'Busiest Day', value: analytics.busiestDay?.day || 'N/A', color: 'text-rose-400', bg: 'bg-rose-500/10' },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 + i * 0.05 }}
            whileHover={{ scale: 1.04, y: -2 }}
            className={`rounded-2xl p-4 text-center cursor-default ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
          >
            <div className={`w-10 h-10 rounded-xl ${m.bg} flex items-center justify-center mx-auto mb-2`}>
              <m.icon size={20} className={m.color} />
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{m.value}</p>
            <p className={`text-[10px] mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{m.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Main insight cards grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Countries */}
        <InsightCard icon={Globe} color="cyan" title="Top Countries" delay={0.1}>
          <div className="space-y-2.5">
            {analytics.topCountries.map(([country, count], i) => (
              <div key={country} className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`text-xs font-bold w-5 flex-shrink-0 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>#{i + 1}</span>
                  <span className={`text-sm truncate ${darkMode ? 'text-white' : 'text-slate-800'}`}>{country}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className={`w-28 h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / analytics.topCountries[0][1]) * 100}%` }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                    />
                  </div>
                  <span className={`text-xs font-semibold w-8 text-right ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{count}</span>
                </div>
              </div>
            ))}
          </div>
        </InsightCard>

        {/* Top Topics */}
        <InsightCard icon={MessageSquare} color="indigo" title="Most Discussed Topics" delay={0.15}>
          <div className="space-y-2">
            {analytics.topTopics.map(([topic, count], i) => (
              <div key={topic} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`text-xs font-bold w-5 flex-shrink-0 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>#{i + 1}</span>
                  <span className={`text-xs truncate ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{topic}</span>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 flex-shrink-0">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </InsightCard>

        {/* Category Breakdown with visual bars */}
        <InsightCard icon={PieChart} color="purple" title="Category Breakdown" delay={0.2}>
          <div className="space-y-3">
            {analytics.topCategories.map(([cat, count]) => {
              const pct = ((count / analytics.total) * 100).toFixed(1);
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{cat}</span>
                    <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{count} ({pct}%)</span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </InsightCard>

        {/* Idea Domains with visual bars */}
        <InsightCard icon={Lightbulb} color="amber" title="Idea Domains" delay={0.25}>
          <div className="space-y-3">
            {analytics.topDomains.map(([domain, count], i) => {
              const pct = analytics.topDomains[0] ? ((count / analytics.topDomains[0][1]) * 100).toFixed(0) : 0;
              return (
                <div key={domain}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`text-xs font-bold w-5 flex-shrink-0 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>#{i + 1}</span>
                      <span className={`text-xs truncate ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{domain}</span>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 flex-shrink-0">
                      {count}
                    </span>
                  </div>
                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.5 + i * 0.08, duration: 0.6 }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </InsightCard>

        {/* Top Organizations */}
        <InsightCard icon={Building2} color="emerald" title="Top Organizations" delay={0.3}>
          <div className="space-y-2.5">
            {analytics.topOrgs.map(([org, count], i) => (
              <div key={org} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`text-xs font-bold w-5 flex-shrink-0 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>#{i + 1}</span>
                  <span className={`text-xs truncate ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{org}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className={`w-20 h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / analytics.topOrgs[0][1]) * 100}%` }}
                      transition={{ delay: 0.4 + i * 0.08, duration: 0.6 }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                    />
                  </div>
                  <span className={`text-xs font-semibold w-6 text-right ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{count}</span>
                </div>
              </div>
            ))}
          </div>
        </InsightCard>

        {/* AI-Generated Summary */}
        <InsightCard icon={Brain} color="rose" title="AI Summary" delay={0.35}>
          <div className="space-y-3">
            <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              The summit features <span className="font-semibold text-indigo-400">{analytics.total} delegates</span> from{' '}
              <span className="font-semibold text-cyan-400">{analytics.uniqueCountries} countries</span>, with a{' '}
              <span className="font-semibold text-emerald-400">{analytics.attendanceRate}%</span> attendance rate.
            </p>
            <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              International participation stands at <span className="font-semibold text-cyan-400">{analytics.foreignPct}%</span> ({analytics.foreignCount} delegates).
              {analytics.topDomains[0] && (
                <> The most active idea domain is <span className="font-semibold text-amber-400">{analytics.topDomains[0][0]}</span> with {analytics.topDomains[0][1]} ideas.</>
              )}
            </p>
            {analytics.busiestDay && (
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                <span className="font-semibold text-rose-400">{analytics.busiestDay.day}</span> is the busiest with{' '}
                {analytics.busiestDay.total} delegates ({analytics.busiestDay.present} present).
              </p>
            )}
            <div className={`mt-3 p-3 rounded-xl ${darkMode ? 'bg-slate-800/60' : 'bg-slate-50'}`}>
              <p className={`text-[10px] font-medium mb-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Quick Stats</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-xs">
                  <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Ideas Rate: </span>
                  <span className="font-semibold text-amber-400">{analytics.ideasRate}%</span>
                </div>
                <div className="text-xs">
                  <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Present: </span>
                  <span className="font-semibold text-emerald-400">{analytics.presentCount}</span>
                </div>
              </div>
            </div>
          </div>
        </InsightCard>
      </div>
    </motion.div>
  );
}
