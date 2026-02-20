import { create } from 'zustand';
import { mockDelegates } from '../data/mockDelegates';
import { fetchDelegates as apiFetchDelegates } from '../services/api';

const useStore = create((set, get) => ({
  // Raw data (starts with mock, replaced by API data on load)
  delegates: mockDelegates,
  apiReady: false,

  // Load delegates from API (falls back to mock data)
  loadDelegates: async () => {
    try {
      const data = await apiFetchDelegates();
      set({ delegates: data, apiReady: true });
    } catch {
      console.log('API not available, using mock data');
      set({ apiReady: false });
    }
  },

  // Filter state
  filters: {
    countries: [],
    categories: [],
    organizations: [],
    topics: [],
    summitDays: [],
    statuses: [],
    ideaDomains: [],
    searchQuery: '',
  },

  // Theme
  darkMode: true,
  toggleTheme: () => set(state => ({ darkMode: !state.darkMode })),

  // Sidebar
  sidebarCollapsed: false,
  toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  // Active page
  activePage: 'dashboard',
  setActivePage: (page) => set({ activePage: page }),

  // Filter actions
  setFilter: (key, values) => set(state => ({
    filters: { ...state.filters, [key]: values }
  })),

  toggleFilterValue: (key, value) => set(state => {
    const current = state.filters[key];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    return { filters: { ...state.filters, [key]: updated } };
  }),

  setSearchQuery: (query) => set(state => ({
    filters: { ...state.filters, searchQuery: query }
  })),

  clearFilters: () => set({
    filters: {
      countries: [],
      categories: [],
      organizations: [],
      topics: [],
      summitDays: [],
      statuses: [],
      ideaDomains: [],
      searchQuery: '',
    }
  }),

  // Derived: filtered delegates (computed via selector)
  getFilteredDelegates: () => {
    const { delegates, filters } = get();
    return delegates.filter(d => {
      if (filters.countries.length && !filters.countries.includes(d.country)) return false;
      if (filters.categories.length && !filters.categories.includes(d.category)) return false;
      if (filters.organizations.length && !filters.organizations.includes(d.organization)) return false;
      if (filters.topics.length && !filters.topics.includes(d.topic)) return false;
      if (filters.summitDays.length && !filters.summitDays.includes(d.summitDay)) return false;
      if (filters.statuses.length && !filters.statuses.includes(d.status)) return false;
      if (filters.ideaDomains.length && !filters.ideaDomains.includes(d.ideaDomain)) return false;
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        return (
          d.name.toLowerCase().includes(q) ||
          d.organization.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q)
        );
      }
      return true;
    });
  },

  hasActiveFilters: () => {
    const { filters } = get();
    return (
      filters.countries.length > 0 ||
      filters.categories.length > 0 ||
      filters.organizations.length > 0 ||
      filters.topics.length > 0 ||
      filters.summitDays.length > 0 ||
      filters.statuses.length > 0 ||
      filters.ideaDomains.length > 0 ||
      filters.searchQuery !== ''
    );
  },
}));

export default useStore;
