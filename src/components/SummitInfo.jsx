import { motion } from 'framer-motion';
import { Calendar, MapPin, Target, Users, Award, Sparkles, CalendarDays } from 'lucide-react';
import useStore from '../store/useStore';
import { summitEvents, sevenChakras, threeSutras } from '../data/mockStats';
import { agendaByDay } from '../data/agendaData';

export default function SummitInfo() {
  const { darkMode } = useStore();

  const iconMap = {
    "People": Users,
    "Planet": Sparkles,
    "Progress": Target
  };

  return (
    <div className="space-y-6">
      {/* Summit Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-6 rounded-xl border ${
          darkMode
            ? 'bg-slate-900/60 border-indigo-500/20'
            : 'bg-white border-indigo-200/40'
        } backdrop-blur-sm`}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {summitEvents.mainSummit.name}
            </h3>
            <p className={`text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
              {summitEvents.mainSummit.theme}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-indigo-400" />
            <div>
              <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Event Dates
              </div>
              <div className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {summitEvents.mainSummit.dates}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-indigo-400" />
            <div>
              <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Venue
              </div>
              <div className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {summitEvents.mainSummit.venue}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Three Sutras */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`p-6 rounded-xl border ${
          darkMode
            ? 'bg-slate-900/60 border-indigo-500/20'
            : 'bg-white border-indigo-200/40'
        } backdrop-blur-sm`}
      >
        <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Three Sutras (Foundational Pillars)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {threeSutras.map((sutra, index) => {
            const Icon = iconMap[sutra.name];
            return (
              <motion.div
                key={sutra.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className={`p-4 rounded-lg ${
                  darkMode
                    ? 'bg-slate-800/60 hover:bg-slate-800'
                    : 'bg-slate-50 hover:bg-slate-100'
                } transition-colors`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={20} className="text-indigo-400" />
                  <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {sutra.name}
                  </h4>
                </div>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {sutra.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Global Impact Challenges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`p-6 rounded-xl border ${
          darkMode
            ? 'bg-slate-900/60 border-indigo-500/20'
            : 'bg-white border-indigo-200/40'
        } backdrop-blur-sm`}
      >
        <div className="flex items-center gap-2 mb-4">
          <Award size={20} className="text-indigo-400" />
          <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Global Impact Challenges
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summitEvents.challenges.map((challenge, index) => (
            <motion.div
              key={challenge.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`p-4 rounded-lg border ${
                darkMode
                  ? 'bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border-indigo-500/20'
                  : 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200/40'
              }`}
            >
              <h4 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {challenge.name}
              </h4>
              <p className={`text-xs mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {challenge.description}
              </p>
              {challenge.prizes && (
                <div className={`text-xs font-semibold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  Prizes: {challenge.prizes}
                </div>
              )}
              <div className={`text-xs mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {challenge.eligibility}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Seven Chakras */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`p-6 rounded-xl border ${
          darkMode
            ? 'bg-slate-900/60 border-indigo-500/20'
            : 'bg-white border-indigo-200/40'
        } backdrop-blur-sm`}
      >
        <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Seven Chakras (Working Groups)
        </h3>
        <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Focused domains of multilateral cooperation for holistic AI transformation
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sevenChakras.map((chakra, index) => (
            <motion.div
              key={chakra.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className={`p-4 rounded-lg ${
                darkMode
                  ? 'bg-slate-800/60 hover:bg-slate-800'
                  : 'bg-slate-50 hover:bg-slate-100'
              } transition-colors border-l-4 ${
                index % 7 === 0 ? 'border-indigo-500' :
                index % 7 === 1 ? 'border-purple-500' :
                index % 7 === 2 ? 'border-pink-500' :
                index % 7 === 3 ? 'border-cyan-500' :
                index % 7 === 4 ? 'border-green-500' :
                index % 7 === 5 ? 'border-yellow-500' :
                'border-orange-500'
              }`}
            >
              <div className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {chakra.name}
              </div>
              <p className={`text-xs mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {chakra.description}
              </p>
              <div className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'} italic`}>
                Focus: {chakra.focus}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summit Agenda */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`p-6 rounded-xl border ${
          darkMode
            ? 'bg-slate-900/60 border-indigo-500/20'
            : 'bg-white border-indigo-200/40'
        } backdrop-blur-sm`}
      >
        <div className="flex items-center gap-2 mb-6">
          <CalendarDays size={20} className="text-indigo-400" />
          <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Summit Agenda
          </h3>
        </div>
        <div className="space-y-4">
          {agendaByDay.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`p-5 rounded-lg border ${
                darkMode
                  ? 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              } transition-colors`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {day.day}
                  </div>
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {day.date}
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  darkMode
                    ? 'bg-indigo-500/20 text-indigo-300'
                    : 'bg-indigo-100 text-indigo-700'
                }`}>
                  {day.title}
                </div>
              </div>
              <p className={`text-sm mb-3 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {day.description}
              </p>
              <div className="mb-3">
                <div className={`text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Key Highlights:
                </div>
                <ul className={`space-y-1 text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {day.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-400 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {day.events.map((event, i) => (
                  <span
                    key={i}
                    className={`px-2 py-1 rounded text-xs ${
                      darkMode
                        ? 'bg-slate-700/60 text-slate-300'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {event}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
