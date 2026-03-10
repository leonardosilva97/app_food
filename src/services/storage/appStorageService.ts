import type { PersistedAppState } from '@/types';

const STORAGE_KEY = 'stopLancheState';

export const appStorageService = {
  load(): PersistedAppState | null {
    const rawValue = localStorage.getItem(STORAGE_KEY);

    if (!rawValue) {
      return null;
    }

    try {
      return JSON.parse(rawValue) as PersistedAppState;
    } catch (error) {
      console.error('Failed to load persisted app state:', error);
      return null;
    }
  },

  save(data: PersistedAppState) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
};
