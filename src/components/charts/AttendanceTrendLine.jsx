import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import ChartCard from '../ChartCard';
import useStore from '../../store/useStore';
import { allSummitDays } from '../../data/mockDelegates';

export default function AttendanceTrendLine() {
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const darkMode = useStore(s => s.darkMode);
  const filtered = getFilteredDelegates();

  const data = useMemo(() => {
    return allSummitDays.map(day => {
      const dayDelegates = filtered.filter(d => d.summitDay === day);
      return {
        day,
        total: dayDelegates.length,
        present: dayDelegates.filter(d => d.status === 'Present').length,
        absent: dayDelegates.filter(d => d.status === 'Absent').length,
      };
    });
  }, [filtered]);

  return (
    <ChartCard title="Attendance Trend (Summit Days)">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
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
          <Line
            type="monotone"
            dataKey="total"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ fill: '#6366f1', r: 5 }}
            activeDot={{ r: 7, fill: '#818cf8' }}
            name="Total"
            animationDuration={1500}
          />
          <Line
            type="monotone"
            dataKey="present"
            stroke="#22d3ee"
            strokeWidth={2}
            dot={{ fill: '#22d3ee', r: 4 }}
            name="Present"
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
