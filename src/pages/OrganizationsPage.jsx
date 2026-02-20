import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Building2, Users, Globe, Lightbulb, ChevronRight, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import useStore from '../store/useStore';
import FilterPanel from '../components/FilterPanel';

const BAR_COLORS = ['#6366f1', '#22d3ee', '#a855f7', '#10b981', '#f59e0b', '#f43f5e', '#818cf8', '#2dd4bf', '#c084fc', '#34d399', '#fbbf24', '#fb7185'];

export default function OrganizationsPage() {
  const darkMode = useStore(s => s.darkMode);
  const getFilteredDelegates = useStore(s => s.getFilteredDelegates);
  const filtered = getFilteredDelegates();
  const [selectedOrg, setSelectedOrg] = useState(null);

  const orgData = useMemo(() => {
    const map = {};
    filtered.forEach(d => {
      if (!map[d.organization]) {
        map[d.organization] = {
          name: d.organization,
          delegates: [],
          countries: new Set(),
          categories: new Set(),
          topics: new Set(),
          domains: new Set(),
          presentCount: 0,
        };
      }
      const org = map[d.organization];
      org.delegates.push(d);
      org.countries.add(d.country);
      org.categories.add(d.category);
      org.topics.add(d.topic);
      if (d.ideaDomain) org.domains.add(d.ideaDomain);
      if (d.status === 'Present') org.presentCount++;
    });

    return Object.values(map)
      .map(org => ({
        ...org,
        count: org.delegates.length,
        countries: [...org.countries],
        categories: [...org.categories],
        topics: [...org.topics],
        domains: [...org.domains],
      }))
      .sort((a, b) => b.count - a.count);
  }, [filtered]);

  const barData = useMemo(() =>
    orgData.map(o => ({ name: o.name, count: o.count })),
  [orgData]);

  const tooltipStyle = {
    backgroundColor: darkMode ? '#1e293b' : '#fff',
    border: '1px solid rgba(99,102,241,0.2)',
    borderRadius: '12px',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    fontSize: '12px',
  };

  const selectedOrgData = selectedOrg ? orgData.find(o => o.name === selectedOrg) : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Organization Details
        </h2>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Company-wise delegate breakdown — {orgData.length} organizations, {filtered.length} delegates
        </p>
      </div>

      <FilterPanel />

      {/* Vertical Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`rounded-2xl p-5 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
      >
        <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Delegates per Organization
        </h3>
        <ResponsiveContainer width="100%" height={Math.max(320, orgData.length * 16)}>
          <BarChart data={barData} margin={{ top: 5, right: 20, left: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? 'rgba(99,102,241,0.1)' : 'rgba(0,0,0,0.06)'} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 9, fill: darkMode ? '#94a3b8' : '#64748b' }}
              axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
              angle={-45}
              textAnchor="end"
              height={120}
              interval={0}
            />
            <YAxis
              tick={{ fontSize: 10, fill: darkMode ? '#94a3b8' : '#64748b' }}
              axisLine={{ stroke: darkMode ? '#334155' : '#e2e8f0' }}
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar
              dataKey="count"
              radius={[6, 6, 0, 0]}
              onClick={(entry) => setSelectedOrg(entry?.name || null)}
              className="cursor-pointer"
              animationDuration={1200}
            >
              {barData.map((entry, i) => (
                <Cell
                  key={entry.name}
                  fill={entry.name === selectedOrg ? '#f59e0b' : BAR_COLORS[i % BAR_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Selected Organization Detail Modal */}
      {selectedOrgData && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl p-5 border-2 border-amber-500/30 ${darkMode ? 'glass' : 'glass-light shadow-lg'}`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <Building2 size={20} className="text-amber-400" />
              </div>
              <div>
                <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {selectedOrgData.name}
                </h3>
                <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {selectedOrgData.count} delegates · {selectedOrgData.presentCount} present
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedOrg(null)}
              className={`p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
            >
              <X size={16} />
            </button>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {[
              { icon: Users, label: 'Delegates', value: selectedOrgData.count, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
              { icon: Globe, label: 'Countries', value: selectedOrgData.countries.length, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
              { icon: Lightbulb, label: 'Idea Domains', value: selectedOrgData.domains.length, color: 'text-amber-400', bg: 'bg-amber-500/10' },
              { icon: Users, label: 'Present', value: selectedOrgData.presentCount, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            ].map(s => (
              <div key={s.label} className={`rounded-xl p-3 ${darkMode ? 'bg-slate-800/50' : 'bg-slate-50'}`}>
                <div className={`w-7 h-7 rounded-lg ${s.bg} flex items-center justify-center mb-1.5`}>
                  <s.icon size={14} className={s.color} />
                </div>
                <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{s.value}</p>
                <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="space-y-3 mb-4">
            <div>
              <p className={`text-[10px] font-medium mb-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Categories</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedOrgData.categories.map(c => (
                  <span key={c} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-500/10 text-indigo-400">{c}</span>
                ))}
              </div>
            </div>
            <div>
              <p className={`text-[10px] font-medium mb-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Countries</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedOrgData.countries.map(c => (
                  <span key={c} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-cyan-500/10 text-cyan-400">{c}</span>
                ))}
              </div>
            </div>
            {selectedOrgData.domains.length > 0 && (
              <div>
                <p className={`text-[10px] font-medium mb-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Idea Domains</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedOrgData.domains.map(d => (
                    <span key={d} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/10 text-amber-400">{d}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Member Table */}
          <div>
            <p className={`text-[10px] font-medium mb-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Members</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className={darkMode ? 'bg-slate-800/40' : 'bg-slate-50'}>
                    <th className={`px-3 py-2 text-left font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Name</th>
                    <th className={`px-3 py-2 text-left font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Country</th>
                    <th className={`px-3 py-2 text-left font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Category</th>
                    <th className={`px-3 py-2 text-left font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Topic</th>
                    <th className={`px-3 py-2 text-left font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrgData.delegates.map(d => (
                    <tr key={d.id} className={`border-t ${darkMode ? 'border-slate-800/50' : 'border-slate-100'}`}>
                      <td className={`px-3 py-2 font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{d.name}</td>
                      <td className={`px-3 py-2 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{d.country}</td>
                      <td className="px-3 py-2">
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-purple-500/10 text-purple-400">{d.category}</span>
                      </td>
                      <td className={`px-3 py-2 max-w-[180px] truncate ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{d.topic}</td>
                      <td className="px-3 py-2">
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          d.status === 'Present' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>{d.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* Organization Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orgData.map((org, i) => (
          <motion.div
            key={org.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.02, duration: 0.4 }}
            whileHover={{ scale: 1.02, y: -2 }}
            onClick={() => setSelectedOrg(org.name)}
            className={`rounded-2xl p-4 cursor-pointer transition-all ${
              selectedOrg === org.name
                ? 'ring-2 ring-amber-500/40 border-amber-500/30'
                : ''
            } ${darkMode ? 'glass hover:bg-slate-800/60' : 'glass-light shadow-sm hover:shadow-md'}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="min-w-0 flex-1">
                <h4 className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {org.name}
                </h4>
                <p className={`text-[10px] mt-0.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {org.countries.join(', ')}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0 ml-2">
                <span className="text-white text-sm font-bold">{org.count}</span>
              </div>
            </div>

            {/* Category badges */}
            <div className="flex flex-wrap gap-1 mb-3">
              {org.categories.slice(0, 3).map(c => (
                <span key={c} className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-indigo-500/10 text-indigo-400">{c}</span>
              ))}
            </div>

            {/* Attendance bar */}
            <div className="flex items-center gap-2">
              <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                  style={{ width: `${(org.presentCount / org.count) * 100}%` }}
                />
              </div>
              <span className={`text-[10px] font-medium ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {((org.presentCount / org.count) * 100).toFixed(0)}%
              </span>
            </div>

            <div className="flex items-center justify-between mt-2">
              <span className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {org.presentCount}/{org.count} present
              </span>
              <ChevronRight size={12} className={darkMode ? 'text-slate-600' : 'text-slate-300'} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
