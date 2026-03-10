import { useCallback } from 'react';
import { useAppState } from '@/context/useAppState';
import { calculateCartCount, calculateCartTotal } from '@/services/order/orderService';
import type { Product } from '@/types';

export function useCart() {
  const { state, dispatch } = useAppState();
  const items = state.cart;

  const addToCart = useCallback((product: Product, quantity: number, observation?: string) => {
    dispatch({
      type: 'CART_ADD_ITEM',
      payload: { ...product, quantity, observation },
    });
  }, [dispatch]);

  const removeFromCart = useCallback((productId: number) => {
    dispatch({ type: 'CART_REMOVE_ITEM', payload: productId });
  }, [dispatch]);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    dispatch({ type: 'CART_UPDATE_QUANTITY', payload: { id: productId, quantity } });
  }, [dispatch]);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CART_CLEAR' });
  }, [dispatch]);

  const getItemQuantity = useCallback((productId: number) => {
    return items.find((item) => item.id === productId)?.quantity || 0;
  }, [items]);

  return {
    items,
    cartCount: calculateCartCount(items),
    cartTotal: calculateCartTotal(items),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemQuantity,
  };
}
