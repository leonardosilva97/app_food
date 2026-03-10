import { storeInfo } from '@/data/products';
import type { Address, CartItem, CheckoutState, DeliveryMethod, Order, PaymentMethod, User } from '@/types';

interface CreateOrderInput {
  cart: CartItem[];
  user: User;
  checkout: Pick<
    CheckoutState,
    'deliveryMethod' | 'address' | 'paymentMethod' | 'orderObservation' | 'eatOnSite' | 'registerUser'
  >;
}

export function calculateCartTotal(cart: CartItem[]) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function calculateCartCount(cart: CartItem[]) {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

export function getDeliveryFee(method: DeliveryMethod) {
  return method === 'delivery' ? storeInfo.deliveryFee : 0;
}

export function buildOrder({ cart, user, checkout }: CreateOrderInput): Order {
  const subtotal = calculateCartTotal(cart);
  const deliveryFee = getDeliveryFee(checkout.deliveryMethod);

  return {
    items: [...cart],
    deliveryMethod: checkout.deliveryMethod,
    address: checkout.address || undefined,
    paymentMethod: checkout.paymentMethod,
    observation: checkout.orderObservation,
    customerName: user.name,
    customerPhone: user.phone,
    eatOnSite: checkout.eatOnSite,
    registerUser: checkout.registerUser,
    subtotal,
    deliveryFee,
    discount: 0,
    total: subtotal + deliveryFee,
    status: 'pending',
    createdAt: new Date(),
    orderNumber: generateOrderNumber(),
  };
}

export function createCheckoutDraft(input: {
  deliveryMethod: DeliveryMethod;
  address: Address | null;
  paymentMethod: PaymentMethod;
  orderObservation: string;
  eatOnSite: boolean;
  registerUser: boolean;
}) {
  return {
    deliveryMethod: input.deliveryMethod,
    address: input.address,
    paymentMethod: input.paymentMethod,
    orderObservation: input.orderObservation,
    eatOnSite: input.eatOnSite,
    registerUser: input.registerUser,
  };
}

function generateOrderNumber() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}
