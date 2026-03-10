import { Clock, CheckCircle, ChefHat, Package } from 'lucide-react';

type OrderStatus = 'delivered' | 'preparing' | 'ready' | 'pending';

interface OrdersHistoryItem {
  id: string;
  date: string;
  items: string[];
  total: number;
  status: OrderStatus;
}

const mockOrders: OrdersHistoryItem[] = [
  {
    id: '123456',
    date: '05/02/2026',
    items: ['STOP Burguer', 'Batata Frita G', 'Refrigerante 2L'],
    total: 51.8,
    status: 'delivered',
  },
  {
    id: '123455',
    date: '01/02/2026',
    items: ['Combo Casal'],
    total: 49.9,
    status: 'delivered',
  },
  {
    id: '123454',
    date: '28/01/2026',
    items: ['Dog Completo', 'Milk Shake 500ml'],
    total: 38.8,
    status: 'delivered',
  },
];

const statusConfig = {
  pending: { label: 'Pendente', icon: Clock, color: 'text-yellow-600 bg-yellow-100' },
  preparing: { label: 'Preparando', icon: ChefHat, color: 'text-blue-600 bg-blue-100' },
  ready: { label: 'Pronto', icon: Package, color: 'text-purple-600 bg-purple-100' },
  delivered: { label: 'Entregue', icon: CheckCircle, color: 'text-green-600 bg-green-100' },
};

export function useOrders() {
  return {
    orders: mockOrders,
    statusConfig,
  };
}
