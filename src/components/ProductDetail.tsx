import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, Minus, Plus } from 'lucide-react';

export function ProductDetail() {
  const { state, navigateTo, addToCart } = useApp();
  const { selectedProduct } = state;
  
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState('');

  if (!selectedProduct) return null;

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, observation);
    navigateTo('menu');
  };

  const handleBack = () => {
    navigateTo('menu');
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const totalPrice = selectedProduct.price * quantity;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button
          onClick={handleBack}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <span className="font-semibold text-gray-900">{selectedProduct.name}</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Product Image */}
        <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 
                        flex items-center justify-center">
          <span className="text-8xl">
            {selectedProduct.category === 'hamburgers' && '🍔'}
            {selectedProduct.category === 'hotdogs' && '🌭'}
            {selectedProduct.category === 'combos' && '📦'}
            {selectedProduct.category === 'portions' && '🍟'}
            {selectedProduct.category === 'drinks' && '🥤'}
            {selectedProduct.category === 'desserts' && '🍦'}
          </span>
        </div>

        <div className="p-4 space-y-6">
          {/* Product Info */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h1>
            <p className="text-gray-500 mt-2">{selectedProduct.description}</p>
            <p className="text-red-500 font-bold text-2xl mt-3">
              {formatPrice(selectedProduct.price)}
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Observation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Observação
            </label>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="Ex: Sem cebola, bem passado..."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none
                         focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                         transition-all duration-200"
              rows={3}
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Quantidade
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
                className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center
                           hover:border-red-500 hover:text-red-500 transition-colors
                           disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-bold text-gray-900 w-12 text-center">{quantity}</span>
              <button
                onClick={increaseQuantity}
                className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center
                           hover:border-red-500 hover:text-red-500 transition-colors active:scale-95"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Add to Cart Button */}
      <div className="p-4 border-t border-gray-100 bg-white safe-area-bottom">
        <button
          onClick={handleAddToCart}
          className="w-full bg-red-500 text-white py-4 rounded-xl font-semibold text-lg
                     hover:bg-red-600 transition-all duration-200 active:scale-[0.98]
                     shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
        >
          <span>Adicionar</span>
          <span className="bg-white/20 px-3 py-1 rounded-lg">
            {formatPrice(totalPrice)}
          </span>
        </button>
      </div>
    </div>
  );
}
