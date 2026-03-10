import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Product, CartItem, User, Address, DeliveryMethod, PaymentMethod, ViewType, Order } from '@/types';

interface AppState {
  currentView: ViewType;
  selectedCategory: string | null;
  selectedProduct: Product | null;
  cart: CartItem[];
  user: User;
  deliveryMethod: DeliveryMethod;
  address: Address | null;
  paymentMethod: PaymentMethod;
  orderObservation: string;
  eatOnSite: boolean;
  registerUser: boolean;
  currentOrder: Order | null;
}

type AppAction =
  | { type: 'SET_VIEW'; payload: ViewType }
  | { type: 'SET_CATEGORY'; payload: string | null }
  | { type: 'SET_PRODUCT'; payload: Product | null }
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_USER'; payload: Partial<User> }
  | { type: 'SET_DELIVERY_METHOD'; payload: DeliveryMethod }
  | { type: 'SET_ADDRESS'; payload: Address | null }
  | { type: 'SET_PAYMENT_METHOD'; payload: PaymentMethod }
  | { type: 'SET_ORDER_OBSERVATION'; payload: string }
  | { type: 'SET_EAT_ON_SITE'; payload: boolean }
  | { type: 'SET_REGISTER_USER'; payload: boolean }
  | { type: 'SET_CURRENT_ORDER'; payload: Order | null }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

const initialState: AppState = {
  currentView: 'menu',
  selectedCategory: null,
  selectedProduct: null,
  cart: [],
  user: {
    name: '',
    phone: '',
    isLogged: false,
  },
  deliveryMethod: 'pickup',
  address: null,
  paymentMethod: 'cash',
  orderObservation: '',
  eatOnSite: false,
  registerUser: false,
  currentOrder: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'SET_PRODUCT':
      return { ...state, selectedProduct: action.payload };
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return { ...state, cart: [...state.cart, action.payload] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return { ...state, cart: state.cart.filter(item => item.id !== action.payload.id) };
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
        ),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'SET_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'SET_DELIVERY_METHOD':
      return { ...state, deliveryMethod: action.payload };
    case 'SET_ADDRESS':
      return { ...state, address: action.payload };
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.payload };
    case 'SET_ORDER_OBSERVATION':
      return { ...state, orderObservation: action.payload };
    case 'SET_EAT_ON_SITE':
      return { ...state, eatOnSite: action.payload };
    case 'SET_REGISTER_USER':
      return { ...state, registerUser: action.payload };
    case 'SET_CURRENT_ORDER':
      return { ...state, currentOrder: action.payload };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  cartTotal: number;
  cartCount: number;
  addToCart: (product: Product, quantity: number, observation?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  navigateTo: (view: ViewType) => void;
  selectProduct: (product: Product | null) => void;
  selectCategory: (category: string | null) => void;
  setUser: (user: Partial<User>) => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  setAddress: (address: Address | null) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  createOrder: () => Order;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('stopLancheState');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } catch (e) {
        console.error('Failed to load state:', e);
      }
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    const stateToSave = {
      cart: state.cart,
      user: state.user,
      address: state.address,
    };
    localStorage.setItem('stopLancheState', JSON.stringify(stateToSave));
  }, [state.cart, state.user, state.address]);

  const cartTotal = state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = state.cart.reduce((count, item) => count + item.quantity, 0);

  const addToCart = (product: Product, quantity: number, observation?: string) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { ...product, quantity, observation },
    });
  };

  const removeFromCart = (productId: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const navigateTo = (view: ViewType) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  const selectProduct = (product: Product | null) => {
    dispatch({ type: 'SET_PRODUCT', payload: product });
    if (product) {
      dispatch({ type: 'SET_VIEW', payload: 'product-detail' });
    }
  };

  const selectCategory = (category: string | null) => {
    dispatch({ type: 'SET_CATEGORY', payload: category });
  };

  const setUser = (user: Partial<User>) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  const setDeliveryMethod = (method: DeliveryMethod) => {
    dispatch({ type: 'SET_DELIVERY_METHOD', payload: method });
  };

  const setAddress = (address: Address | null) => {
    dispatch({ type: 'SET_ADDRESS', payload: address });
  };

  const setPaymentMethod = (method: PaymentMethod) => {
    dispatch({ type: 'SET_PAYMENT_METHOD', payload: method });
  };

  const createOrder = (): Order => {
    const deliveryFee = state.deliveryMethod === 'delivery' ? 5.0 : 0;
    const order: Order = {
      items: [...state.cart],
      deliveryMethod: state.deliveryMethod,
      address: state.address || undefined,
      paymentMethod: state.paymentMethod,
      observation: state.orderObservation,
      customerName: state.user.name,
      customerPhone: state.user.phone,
      eatOnSite: state.eatOnSite,
      registerUser: state.registerUser,
      subtotal: cartTotal,
      deliveryFee,
      discount: 0,
      total: cartTotal + deliveryFee,
      status: 'pending',
      createdAt: new Date(),
      orderNumber: Math.random().toString(36).substring(2, 8).toUpperCase(),
    };
    dispatch({ type: 'SET_CURRENT_ORDER', payload: order });
    return order;
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        cartTotal,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        navigateTo,
        selectProduct,
        selectCategory,
        setUser,
        setDeliveryMethod,
        setAddress,
        setPaymentMethod,
        createOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
