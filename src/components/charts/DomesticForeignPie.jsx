import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import ChartCard from '../ChartCard';
import useStore from '../../store/useStore';

const COLORS = ['#6366f1', '#22d3ee'];

export default function DomesticForeignPie() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const toggleFilterValue = useStore(s => s.toggleFilterValue);
  const darkMode = useStore(s => s.darkMode);
  const filtered = getFilteredDelegates();

  const data = useMemo(() => {
    const indian = filtered.filter(d => d.country === 'India').length;
    const foreign = filtered.filter(d => d.country !== 'India').length;
    return [
      { name: 'Indian', value: indian },
      { name: 'Foreign', value: foreign },
    ];
  }, [filtered]);

  const handleClick = (entry) => {
    if (entry.name === 'Indian') {
      toggleFilterValue('countries', 'India');
    }
    // For foreign, we can't filter to a single country - this is informational
  };

  const renderLabel = ({ name, percent }) =>
    `${name}: ${(percent * 100).toFixed(0)}%`;

  return (
    <ChartCard title="Domestic vs Foreign Delegates">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={55}
            paddingAngle={3}
            dataKey="value"
            label={renderLabel}
            onClick={handleClick}
            className="cursor-pointer"
            animationBegin={0}
            animationDuration={1200}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: darkMode ? '#1e293b' : '#fff',
              border: '1px solid rgba(99,102,241,0.2)',
              borderRadius: '12px',
              color: darkMode ? '#e2e8f0' : '#1e293b',
              fontSize: '12px',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: darkMode ? '#94a3b8' : '#475569' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
