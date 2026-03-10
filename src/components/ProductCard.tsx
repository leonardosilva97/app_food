import type { Product, CartItem } from '@/types';
import { useApp } from '@/context/AppContext';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { selectProduct, addToCart, state } = useApp();
  
  const cartItem = state.cart.find((item: CartItem) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  if (compact) {
    return (
      <div 
        onClick={() => selectProduct(product)}
        className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 cursor-pointer
                   hover:shadow-md transition-all duration-200 active:scale-[0.99]"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-gray-900 truncate">{product.name}</h3>
            <p className="text-red-500 font-bold text-sm mt-0.5">{formatPrice(product.price)}</p>
          </div>
          <button
            onClick={handleAddClick}
            className="w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center
                       hover:bg-red-600 transition-colors active:scale-95"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => selectProduct(product)}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer
                 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.99]"
    >
      <div className="flex gap-4">
        {/* Product Image Placeholder */}
        <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl 
                        flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">
            {product.category === 'hamburgers' && '🍔'}
            {product.category === 'hotdogs' && '🌭'}
            {product.category === 'combos' && '📦'}
            {product.category === 'portions' && '🍟'}
            {product.category === 'drinks' && '🥤'}
            {product.category === 'desserts' && '🍦'}
          </span>
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base text-gray-900 leading-tight">{product.name}</h3>
          <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>
          
          <div className="flex items-center justify-between mt-3">
            <span className="text-red-500 font-bold text-lg">{formatPrice(product.price)}</span>
            
            {quantity > 0 ? (
              <div className="flex items-center gap-2 bg-red-50 rounded-lg px-2 py-1">
                <span className="text-red-600 font-semibold text-sm">{quantity}x</span>
              </div>
            ) : (
              <button
                onClick={handleAddClick}
                className="w-10 h-10 bg-red-500 text-white rounded-xl flex items-center justify-center
                           hover:bg-red-600 transition-all duration-200 active:scale-95
                           shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
