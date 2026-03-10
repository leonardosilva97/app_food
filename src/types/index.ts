// Tipos do Sistema de Pedidos STOP Lanche

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
  observation?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface User {
  name: string;
  phone: string;
  email?: string;
  address?: Address;
  isLogged: boolean;
}

export interface Address {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
}

export type DeliveryMethod = 'delivery' | 'pickup';
export type PaymentMethod = 'cash' | 'credit' | 'debit' | 'pix';

export interface Order {
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  address?: Address;
  paymentMethod: PaymentMethod;
  observation?: string;
  customerName: string;
  customerPhone: string;
  eatOnSite: boolean;
  registerUser: boolean;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered';
  createdAt: Date;
  orderNumber?: string;
}

export type ViewType = 
  | 'menu' 
  | 'product-detail' 
  | 'cart' 
  | 'address' 
  | 'confirmation' 
  | 'success' 
  | 'login' 
  | 'orders';

export interface AppState {
  currentView: ViewType;
  selectedCategory: string | null;
  selectedProduct: Product | null;
  cart: CartItem[];
  user: User;
  order: Partial<Order>;
}
