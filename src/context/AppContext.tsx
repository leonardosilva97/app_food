import { useEffect, useReducer, type ReactNode } from 'react';
import { AppContext, type AppAction } from '@/context/appContextInstance';
import { appStorageService } from '@/services/storage/appStorageService';
import type { AppState } from '@/types';

const initialState: AppState = {
  navigation: {
    currentView: 'menu',
    selectedCategory: null,
    selectedProduct: null,
  },
  cart: [],
  session: {
    user: {
      name: '',
      phone: '',
      isLogged: false,
    },
  },
  checkout: {
    deliveryMethod: 'pickup',
    address: null,
    paymentMethod: 'cash',
    orderObservation: '',
    eatOnSite: false,
    registerUser: false,
    currentOrder: null,
  },
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return {
        ...state,
        cart: action.payload.cart || state.cart,
        session: {
          ...state.session,
          user: action.payload.user || state.session.user,
        },
        checkout: {
          ...state.checkout,
          address: action.payload.address ?? state.checkout.address,
        },
      };
    case 'NAVIGATION_SET_VIEW':
      return {
        ...state,
        navigation: {
          ...state.navigation,
          currentView: action.payload,
        },
      };
    case 'NAVIGATION_SET_CATEGORY':
      return {
        ...state,
        navigation: {
          ...state.navigation,
          selectedCategory: action.payload,
        },
      };
    case 'NAVIGATION_SET_PRODUCT':
      return {
        ...state,
        navigation: {
          ...state.navigation,
          selectedProduct: action.payload,
        },
      };
    case 'CART_ADD_ITEM': {
      const existingItem = state.cart.find((item) => item.id === action.payload.id);

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item,
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, action.payload],
      };
    }
    case 'CART_REMOVE_ITEM':
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case 'CART_UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter((item) => item.id !== action.payload.id),
        };
      }

      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item,
        ),
      };
    case 'CART_CLEAR':
      return {
        ...state,
        cart: [],
      };
    case 'SESSION_PATCH_USER':
      return {
        ...state,
        session: {
          ...state.session,
          user: {
            ...state.session.user,
            ...action.payload,
          },
        },
      };
    case 'CHECKOUT_SET_DELIVERY_METHOD':
      return {
        ...state,
        checkout: {
          ...state.checkout,
          deliveryMethod: action.payload,
        },
      };
    case 'CHECKOUT_SET_ADDRESS':
      return {
        ...state,
        checkout: {
          ...state.checkout,
          address: action.payload,
        },
      };
    case 'CHECKOUT_SET_PAYMENT_METHOD':
      return {
        ...state,
        checkout: {
          ...state.checkout,
          paymentMethod: action.payload,
        },
      };
    case 'CHECKOUT_PATCH':
      return {
        ...state,
        checkout: {
          ...state.checkout,
          ...action.payload,
        },
      };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const persistedState = appStorageService.load();

    if (persistedState) {
      dispatch({ type: 'HYDRATE', payload: persistedState });
    }
  }, []);

  useEffect(() => {
    appStorageService.save({
      cart: state.cart,
      user: state.session.user,
      address: state.checkout.address,
    });
  }, [state.cart, state.checkout.address, state.session.user]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}
