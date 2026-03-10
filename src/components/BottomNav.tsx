import { useCart } from '@/hooks/useCart';
import { useNavigation } from '@/hooks/useNavigation';
import { formatCurrency } from '@/lib/formatters';
import type { ViewType } from '@/types';
import { BookOpen, User, ShoppingBag, ChevronRight } from 'lucide-react';

export function BottomNav() {
  const { currentView, navigateTo } = useNavigation();
  const { items, cartTotal, cartCount } = useCart();

  // Show checkout button when cart has items and we're on menu
  const showCheckoutButton = items.length > 0 && currentView === 'menu';

  if (showCheckoutButton) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-bottom">
        <div className="px-4 py-3">
          <button
            onClick={() => navigateTo('cart')}
            className="w-full bg-red-500 text-white py-4 rounded-xl font-semibold text-lg
                       hover:bg-red-600 transition-all duration-200 active:scale-[0.98]
                       shadow-lg flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingBag className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-red-500 
                                 text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </div>
              <span>Finalizar Pedido</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">{formatCurrency(cartTotal)}</span>
              <ChevronRight className="w-5 h-5" />
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Don't show bottom nav on certain views
  if (['cart', 'address', 'confirmation', 'success', 'product-detail'].includes(currentView)) {
    return null;
  }

  const navItems: { id: ViewType; label: string; icon: typeof BookOpen }[] = [
    { id: 'menu', label: 'Cardápio', icon: BookOpen },
    { id: 'orders', label: 'Pedidos', icon: ShoppingBag },
    { id: 'login', label: 'Login', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 safe-area-bottom">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full
                         transition-all duration-200 active:scale-95 ${
                isActive ? 'text-red-500' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <Icon className={`w-6 h-6 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
              <span className={`text-xs mt-1 font-medium ${isActive ? 'text-red-500' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
