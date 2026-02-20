import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import ChartCard from '../ChartCard';
import useStore from '../../store/useStore';

export default function IdeasByDomainBar() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const darkMode = useStore(s => s.darkMode);
  const toggleFilterValue = useStore(s => s.toggleFilterValue);
  const filtered = getFilteredDelegates();

  const data = useMemo(() => {
    const domainMap = {};
    filtered.forEach(d => {
      if (d.ideaDomain) {
        domainMap[d.ideaDomain] = (domainMap[d.ideaDomain] || 0) + 1;
      }
    });
    return Object.entries(domainMap)
      .map(([domain, count]) => ({ domain, count }))
      .sort((a, b) => b.count - a.count);
  }, [filtered]);

  const handleClick = (entry) => {
    if (entry?.domain) {
      toggleFilterValue('ideaDomains', entry.domain);
    }
  };

  return (
    <ChartCard title="Ideas by Domain">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 10, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
          <XAxis
            type="number"
            tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
          />
          <YAxis
            dataKey="domain"
            type="category"
            tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
            width={90}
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
            fill="url(#domainGradient)"
            radius={[0, 6, 6, 0]}
            onClick={handleClick}
            className="cursor-pointer"
            animationDuration={1200}
          />
          <defs>
            <linearGradient id="domainGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
