import { useCallback } from 'react';
import { useAppState } from '@/context/useAppState';
import type { User } from '@/types';

export function useSession() {
  const { state, dispatch } = useAppState();

  const setUser = useCallback((user: Partial<User>) => {
    dispatch({ type: 'SESSION_PATCH_USER', payload: user });
  }, [dispatch]);

  return {
    user: state.session.user,
    setUser,
  };
}
