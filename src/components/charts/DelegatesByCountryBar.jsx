import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import ChartCard from '../ChartCard';
import useStore from '../../store/useStore';

export default function DelegatesByCountryBar() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const toggleFilterValue = useStore(s => s.toggleFilterValue);
  const darkMode = useStore(s => s.darkMode);
  const filtered = getFilteredDelegates();

  const data = useMemo(() => {
    const countMap = {};
    filtered.forEach(d => {
      countMap[d.country] = (countMap[d.country] || 0) + 1;
    });
    return Object.entries(countMap)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count);
  }, [filtered]);

  const handleClick = (entry) => {
    if (entry?.country) {
      toggleFilterValue('countries', entry.country);
    }
  };

  return (
    <ChartCard title="Delegates by Country">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
          <XAxis
            dataKey="country"
            tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
            angle={-35}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: darkMode ? '#1e293b' : '#fff',
              border: '1px solid rgba(99,102,241,0.2)',
              borderRadius: '12px',
              color: darkMode ? '#e2e8f0' : '#1e293b',
              fontSize: '12px',
            }}
          />
          <Bar
            dataKey="count"
            fill="url(#barGradient)"
            radius={[6, 6, 0, 0]}
            onClick={handleClick}
            className="cursor-pointer"
            animationDuration={1200}
          />
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
