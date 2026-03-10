import { useContext } from 'react';
import { AppContext } from '@/context/appContextInstance';

export function useAppState() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppState must be used within an AppProvider');
  }

  return context;
}
