import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  UserPlus, Send, CheckCircle, AlertCircle, ChevronDown,
} from 'lucide-react';
import useStore from '../store/useStore';
import { createDelegate } from '../services/api';
import {
  allCountries, allCategories, allTopics,
  allSummitDays, allStatuses, allIdeaDomains,
} from '../data/mockDelegates';

const formFields = [
  { key: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter delegate name' },
  { key: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'delegate@example.com' },
  { key: 'phone', label: 'Phone Number', type: 'tel', required: false, placeholder: '+91 98765 43210' },
  { key: 'country', label: 'Country', type: 'select', required: true, options: allCountries },
  { key: 'organization', label: 'Organization', type: 'text', required: true, placeholder: 'Company / Institution' },
  { key: 'category', label: 'Category', type: 'select', required: true, options: allCategories },
  { key: 'topic', label: 'Topic of Interest', type: 'select', required: true, options: allTopics },
  { key: 'ideaDomain', label: 'Idea Domain', type: 'select', required: false, options: allIdeaDomains },
  { key: 'ideaSubmitted', label: 'Idea / Proposal', type: 'textarea', required: false, placeholder: 'Describe your idea or proposal...' },
  { key: 'summitDay', label: 'Summit Day', type: 'select', required: true, options: allSummitDays },
  { key: 'status', label: 'Attendance Status', type: 'select', required: false, options: allStatuses },
];

const initialForm = {
  name: '', email: '', phone: '', country: '', organization: '',
  category: '', topic: '', ideaDomain: '', ideaSubmitted: '',
  summitDay: '', status: 'Present',
};

export default function RegisterPage() {
  const darkMode = useStore(s => s.darkMode);
  const loadDelegates = useStore(s => s.loadDelegates);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { type: 'success' | 'error', message: string }

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (result) setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const newDelegate = await createDelegate(form);
      await loadDelegates();
      setResult({ type: 'success', message: `${newDelegate.name} registered successfully! (ID: ${newDelegate.id})` });
      setForm(initialForm);
    } catch (err) {
      setResult({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const isValid = useMemo(() => {
    return formFields.filter(f => f.required).every(f => form[f.key]?.trim());
  }, [form]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Register New Delegate
        </h2>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Add a new delegate to the India AI Impact Summit 2026
        </p>
      </div>

      {/* Result banner */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`rounded-xl p-4 flex items-center gap-3 ${
              result.type === 'success'
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}
          >
            {result.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-medium">{result.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl p-6 ${darkMode ? 'glass' : 'glass-light shadow-md'}`}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <UserPlus size={20} className="text-indigo-400" />
            </div>
            <div>
              <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Delegate Information
              </h3>
              <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Fields marked with * are required
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formFields.map((field) => (
              <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                <label className={`block text-xs font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {field.label} {field.required && <span className="text-red-400">*</span>}
                </label>

                {field.type === 'select' ? (
                  <div className="relative">
                    <select
                      value={form[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl text-sm appearance-none cursor-pointer transition-colors
                        ${darkMode
                          ? 'bg-slate-800/80 text-white border border-slate-700/50 focus:border-indigo-500/50'
                          : 'bg-white text-slate-800 border border-slate-200 focus:border-indigo-400'}
                        outline-none focus:ring-2 focus:ring-indigo-500/20`}
                    >
                      <option value="">Select {field.label}</option>
                      {field.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
                  </div>
                ) : field.type === 'textarea' ? (
                  <textarea
                    value={form[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    rows={3}
                    className={`w-full px-3 py-2.5 rounded-xl text-sm resize-none transition-colors
                      ${darkMode
                        ? 'bg-slate-800/80 text-white border border-slate-700/50 placeholder-slate-600 focus:border-indigo-500/50'
                        : 'bg-white text-slate-800 border border-slate-200 placeholder-slate-400 focus:border-indigo-400'}
                      outline-none focus:ring-2 focus:ring-indigo-500/20`}
                  />
                ) : (
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className={`w-full px-3 py-2.5 rounded-xl text-sm transition-colors
                      ${darkMode
                        ? 'bg-slate-800/80 text-white border border-slate-700/50 placeholder-slate-600 focus:border-indigo-500/50'
                        : 'bg-white text-slate-800 border border-slate-200 placeholder-slate-400 focus:border-indigo-400'}
                      outline-none focus:ring-2 focus:ring-indigo-500/20`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Submit */}
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setForm(initialForm)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-colors
                ${darkMode
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}
            >
              Clear Form
            </button>
            <button
              type="submit"
              disabled={!isValid || submitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-sm font-medium
                hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
            >
              {submitting ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send size={16} />
              )}
              {submitting ? 'Registering...' : 'Register Delegate'}
            </button>
          </div>
        </motion.div>
      </form>
    </motion.div>
  );
}
