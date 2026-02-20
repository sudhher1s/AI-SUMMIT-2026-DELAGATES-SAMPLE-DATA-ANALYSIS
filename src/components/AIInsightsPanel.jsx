import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Brain, Globe, MessageSquare, Lightbulb, TrendingUp, Sparkles } from 'lucide-react';
import useStore from '../store/useStore';

export default function AIInsightsPanel() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const darkMode = useStore(s => s.darkMode);
  const filtered = getFilteredDelegates();

  const insights = useMemo(() => {
    if (filtered.length === 0) return [];

    // Most represented country
    const countryCounts = {};
    filtered.forEach(d => { countryCounts[d.country] = (countryCounts[d.country] || 0) + 1; });
    const topCountry = Object.entries(countryCounts).sort((a, b) => b[1] - a[1])[0];

    // Most discussed topic
    const topicCounts = {};
    filtered.forEach(d => { topicCounts[d.topic] = (topicCounts[d.topic] || 0) + 1; });
    const topTopic = Object.entries(topicCounts).sort((a, b) => b[1] - a[1])[0];

    // Top idea domain
    const domainCounts = {};
    filtered.forEach(d => { if (d.ideaDomain) domainCounts[d.ideaDomain] = (domainCounts[d.ideaDomain] || 0) + 1; });
    const topDomain = Object.entries(domainCounts).sort((a, b) => b[1] - a[1])[0];

    // Foreign participation %
    const foreignCount = filtered.filter(d => d.country !== 'India').length;
    const foreignPct = ((foreignCount / filtered.length) * 100).toFixed(1);

    // Startup innovation
    const startupIdeas = filtered.filter(d => d.category === 'Startup' && d.ideaSubmitted);
    const startupDomains = {};
    startupIdeas.forEach(d => {
      if (d.ideaDomain) startupDomains[d.ideaDomain] = (startupDomains[d.ideaDomain] || 0) + 1;
    });
    const topStartupDomain = Object.entries(startupDomains).sort((a, b) => b[1] - a[1])[0];

    return [
      {
        icon: Globe,
        color: 'text-cyan-400',
        bg: 'bg-cyan-500/10',
        title: 'Most Represented Country',
        value: topCountry ? `${topCountry[0]} (${topCountry[1]} delegates)` : 'N/A',
      },
      {
        icon: MessageSquare,
        color: 'text-indigo-400',
        bg: 'bg-indigo-500/10',
        title: 'Most Discussed Topic',
        value: topTopic ? topTopic[0] : 'N/A',
      },
      {
        icon: Lightbulb,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10',
        title: 'Top Idea Domain',
        value: topDomain ? `${topDomain[0]} (${topDomain[1]} ideas)` : 'N/A',
      },
      {
        icon: TrendingUp,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        title: 'Foreign Participation',
        value: `${foreignPct}% of delegates`,
      },
      {
        icon: Sparkles,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        title: 'Startup Innovation Trend',
        value: topStartupDomain
          ? `${topStartupDomain[0]} leads with ${topStartupDomain[1]} startup ideas`
          : 'No startup ideas found',
      },
    ];
  }, [filtered]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
    >
      <div className="flex items-center gap-2 mb-4">
        <Brain size={18} className="text-indigo-400" />
        <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          AI-Derived Insights
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {insights.map((insight, i) => {
          const Icon = insight.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.03 }}
              className={`rounded-xl p-3.5 transition-all
                ${darkMode ? 'bg-slate-800/50 hover:bg-slate-800/80' : 'bg-slate-50 hover:bg-slate-100'}`}
            >
              <div className={`w-8 h-8 rounded-lg ${insight.bg} flex items-center justify-center mb-2`}>
                <Icon size={16} className={insight.color} />
              </div>
              <p className={`text-[10px] font-medium mb-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {insight.title}
              </p>
              <p className={`text-xs font-semibold leading-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {insight.value}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
