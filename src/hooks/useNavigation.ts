import { useCallback } from 'react';
import { useAppState } from '@/context/useAppState';
import type { Product, ViewType } from '@/types';

export function useNavigation() {
  const { state, dispatch } = useAppState();
  const { navigation } = state;

  const navigateTo = useCallback((view: ViewType) => {
    dispatch({ type: 'NAVIGATION_SET_VIEW', payload: view });
  }, [dispatch]);

  const selectCategory = useCallback((category: string | null) => {
    dispatch({ type: 'NAVIGATION_SET_CATEGORY', payload: category });
  }, [dispatch]);

  const selectProduct = useCallback((product: Product | null) => {
    dispatch({ type: 'NAVIGATION_SET_PRODUCT', payload: product });

    if (product) {
      dispatch({ type: 'NAVIGATION_SET_VIEW', payload: 'product-detail' });
    }
  }, [dispatch]);

  return {
    currentView: navigation.currentView,
    selectedCategory: navigation.selectedCategory,
    selectedProduct: navigation.selectedProduct,
    navigateTo,
    selectCategory,
    selectProduct,
  };
}
