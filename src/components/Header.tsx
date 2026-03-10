import { storeInfo } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useNavigation } from '@/hooks/useNavigation';
import { useStoreStatus } from '@/hooks/useStoreStatus';
import { Clock, MapPin, Phone, ShoppingBag, ArrowLeft } from 'lucide-react';

export function Header() {
  const { currentView, navigateTo } = useNavigation();
  const { cartCount, items } = useCart();
  const { isOpen } = useStoreStatus();

  const showBackButton = currentView !== 'menu' && currentView !== 'success';
  const showCartButton = items.length > 0 && currentView === 'menu';

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left side */}
          <div className="flex items-center gap-3">
            {showBackButton ? (
              <button
                onClick={() => navigateTo('menu')}
                className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
            ) : (
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">S</span>
              </div>
            )}
            
            <div>
              <h1 className="font-bold text-lg leading-tight text-gray-900">
                {showBackButton ? 'Voltar' : storeInfo.name}
              </h1>
              {!showBackButton && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>Hoje: {storeInfo.openingHours.weekdays}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {!showBackButton && (
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                isOpen 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {isOpen ? 'Aberto' : 'Fechado'}
              </div>
            )}
            
            {showCartButton && (
              <button
                onClick={() => navigateTo('cart')}
                className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-sm font-medium">{cartCount}</span>
              </button>
            )}
          </div>
        </div>

        {/* Store info bar */}
        {!showBackButton && (
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[120px]">{storeInfo.address}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>{storeInfo.phone}</span>
            </div>
            <div className="ml-auto">
              <span>{storeInfo.deliveryTime}</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
