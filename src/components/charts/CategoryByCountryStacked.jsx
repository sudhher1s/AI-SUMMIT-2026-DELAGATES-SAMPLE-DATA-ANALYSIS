import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import ChartCard from '../ChartCard';
import useStore from '../../store/useStore';

const CATEGORY_COLORS = {
  Government: '#6366f1',
  'Tech Giant': '#22d3ee',
  Startup: '#a855f7',
  Researcher: '#10b981',
  Investor: '#f59e0b',
  'Industry Leader': '#f97316',
  'International Org': '#06b6d4',
  'General Delegate': '#64748b',
};

export default function CategoryByCountryStacked() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const darkMode = useStore(s => s.darkMode);
  const filtered = getFilteredDelegates();

  const data = useMemo(() => {
    const map = {};
    filtered.forEach(d => {
      if (!map[d.country]) map[d.country] = { country: d.country };
      map[d.country][d.category] = (map[d.country][d.category] || 0) + 1;
    });
    return Object.values(map).sort((a, b) => {
      const totalA = Object.values(a).reduce((s, v) => typeof v === 'number' ? s + v : s, 0);
      const totalB = Object.values(b).reduce((s, v) => typeof v === 'number' ? s + v : s, 0);
      return totalB - totalA;
    }).slice(0, 8);
  }, [filtered]);

  const categories = [...new Set(filtered.map(d => d.category))];

  return (
    <ChartCard title="Category Distribution per Country">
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
          <Legend wrapperStyle={{ fontSize: '10px' }} />
          {categories.map(cat => (
            <Bar
              key={cat}
              dataKey={cat}
              stackId="stack"
              fill={CATEGORY_COLORS[cat] || '#64748b'}
              radius={[0, 0, 0, 0]}
              animationDuration={1200}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
