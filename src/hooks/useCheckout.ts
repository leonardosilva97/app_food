import { useCallback } from 'react';
import { useAppState } from '@/context/useAppState';
import { buildOrder, createCheckoutDraft, getDeliveryFee } from '@/services/order/orderService';
import type { Address, CheckoutState, DeliveryMethod, PaymentMethod } from '@/types';

type CheckoutPatch = Partial<
  Pick<
    CheckoutState,
    'deliveryMethod' | 'address' | 'paymentMethod' | 'orderObservation' | 'eatOnSite' | 'registerUser' | 'currentOrder'
  >
>;

export function useCheckout() {
  const { state, dispatch } = useAppState();
  const checkout = state.checkout;

  const setDeliveryMethod = useCallback((method: DeliveryMethod) => {
    dispatch({ type: 'CHECKOUT_SET_DELIVERY_METHOD', payload: method });
  }, [dispatch]);

  const setAddress = useCallback((address: Address | null) => {
    dispatch({ type: 'CHECKOUT_SET_ADDRESS', payload: address });
  }, [dispatch]);

  const setPaymentMethod = useCallback((method: PaymentMethod) => {
    dispatch({ type: 'CHECKOUT_SET_PAYMENT_METHOD', payload: method });
  }, [dispatch]);

  const updateCheckout = useCallback((payload: CheckoutPatch) => {
    dispatch({ type: 'CHECKOUT_PATCH', payload });
  }, [dispatch]);

  const createOrder = useCallback((overrides?: CheckoutPatch) => {
    const nextCheckout = {
      ...checkout,
      ...overrides,
    };

    const checkoutDraft = createCheckoutDraft({
      deliveryMethod: nextCheckout.deliveryMethod,
      address: nextCheckout.address,
      paymentMethod: nextCheckout.paymentMethod,
      orderObservation: nextCheckout.orderObservation,
      eatOnSite: nextCheckout.eatOnSite,
      registerUser: nextCheckout.registerUser,
    });

    const order = buildOrder({
      cart: state.cart,
      user: state.session.user,
      checkout: checkoutDraft,
    });

    dispatch({
      type: 'CHECKOUT_PATCH',
      payload: {
        ...checkoutDraft,
        currentOrder: order,
      },
    });

    return order;
  }, [checkout, dispatch, state.cart, state.session.user]);

  return {
    ...checkout,
    deliveryFee: getDeliveryFee(checkout.deliveryMethod),
    setDeliveryMethod,
    setAddress,
    setPaymentMethod,
    updateCheckout,
    createOrder,
  };
}
