import { Users, Globe, Flag, Building2, Rocket, Lightbulb, ScrollText } from 'lucide-react';
import KPICard from './KPICard';
import useStore from '../store/useStore';
import { useMemo } from 'react';

export default function KPISection() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const delegates = useStore(s => s.delegates);
  const hasActiveFilters = useStore(s => s.hasActiveFilters);
  const filtered = getFilteredDelegates();
  const isFiltered = hasActiveFilters();

  const stats = useMemo(() => {
    const total = filtered.length;
    const foreign = filtered.filter(d => d.country !== 'India').length;
    const indian = filtered.filter(d => d.country === 'India').length;
    const techGiants = filtered.filter(d => d.category === 'Tech Giant').length;
    const startups = filtered.filter(d => d.category === 'Startup').length;
    const ideasCount = filtered.filter(d => d.ideaSubmitted).length;
    const policyCount = filtered.filter(d =>
      d.ideaDomain === 'Governance' || d.topic.toLowerCase().includes('governance')
    ).length;

    // Calculate % change from total when filters active
    const baseTotal = delegates.length;
    const pctChange = isFiltered ? ((total / baseTotal) * 100).toFixed(0) : null;

    return { total, foreign, indian, techGiants, startups, ideasCount, policyCount, pctChange };
  }, [filtered, delegates, isFiltered]);

  const cards = [
    { title: 'Total Delegates', value: stats.total, icon: Users, color: 'indigo', pct: stats.pctChange },
    { title: 'Foreign Delegates', value: stats.foreign, icon: Globe, color: 'cyan' },
    { title: 'Indian Delegates', value: stats.indian, icon: Flag, color: 'emerald' },
    { title: 'Tech Giants', value: stats.techGiants, icon: Building2, color: 'purple' },
    { title: 'Startups', value: stats.startups, icon: Rocket, color: 'amber' },
    { title: 'Ideas Submitted', value: stats.ideasCount, icon: Lightbulb, color: 'rose' },
    { title: 'Policy Proposals', value: stats.policyCount, icon: ScrollText, color: 'blue' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-3">
      {cards.map((card, i) => (
        <KPICard key={card.title} {...card} delay={i} />
      ))}
    </div>
  );
}
