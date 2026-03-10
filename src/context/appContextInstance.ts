import { createContext, type Dispatch } from 'react';
import type {
  Address,
  AppState,
  CartItem,
  CheckoutState,
  PersistedAppState,
  Product,
  User,
  ViewType,
} from '@/types';

export type AppAction =
  | { type: 'HYDRATE'; payload: PersistedAppState }
  | { type: 'NAVIGATION_SET_VIEW'; payload: ViewType }
  | { type: 'NAVIGATION_SET_CATEGORY'; payload: string | null }
  | { type: 'NAVIGATION_SET_PRODUCT'; payload: Product | null }
  | { type: 'CART_ADD_ITEM'; payload: CartItem }
  | { type: 'CART_REMOVE_ITEM'; payload: number }
  | { type: 'CART_UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'CART_CLEAR' }
  | { type: 'SESSION_PATCH_USER'; payload: Partial<User> }
  | { type: 'CHECKOUT_SET_DELIVERY_METHOD'; payload: CheckoutState['deliveryMethod'] }
  | { type: 'CHECKOUT_SET_ADDRESS'; payload: Address | null }
  | { type: 'CHECKOUT_SET_PAYMENT_METHOD'; payload: CheckoutState['paymentMethod'] }
  | { type: 'CHECKOUT_PATCH'; payload: Partial<CheckoutState> };

export interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

export const AppContext = createContext<AppContextValue | undefined>(undefined);
