import type { PaymentMethod, Product } from '@/types';

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: 'Dinheiro',
  credit: 'Cartão de Crédito',
  debit: 'Cartão de Débito',
  pix: 'PIX',
};

export function getCategoryEmoji(category: Product['category']) {
  switch (category) {
    case 'hamburgers':
      return '🍔';
    case 'hotdogs':
      return '🌭';
    case 'combos':
      return '📦';
    case 'portions':
      return '🍟';
    case 'drinks':
      return '🥤';
    case 'desserts':
      return '🍦';
    default:
      return '🍽️';
  }
}
