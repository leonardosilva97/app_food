import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, Minus, Plus, Trash2, Tag, ChevronRight } from 'lucide-react';

export function Cart() {
  const { state, navigateTo, updateQuantity, removeFromCart, cartTotal } = useApp();
  const [couponCode, setCouponCode] = useState('');
  const [showCouponInput, setShowCouponInput] = useState(false);

  const handleBack = () => {
    navigateTo('menu');
  };

  const handleAdvance = () => {
    navigateTo('address');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const applyCoupon = () => {
    // Simulação de cupom
    if (couponCode.toLowerCase() === 'stop10') {
      alert('Cupom aplicado! 10% de desconto');
    } else {
      alert('Cupom inválido');
    }
  };

  if (state.cart.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <button
            onClick={handleBack}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <span className="font-semibold text-gray-900">Seu Pedido</span>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">🛒</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Carrinho vazio</h2>
          <p className="text-gray-500 text-center mb-6">Adicione itens do cardápio para começar seu pedido</p>
          <button
            onClick={handleBack}
            className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold
                       hover:bg-red-600 transition-colors active:scale-95"
          >
            Ver Cardápio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button
          onClick={handleBack}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <span className="font-semibold text-gray-900">Seu Pedido</span>
        <span className="ml-auto text-sm text-gray-500">
          {state.cart.reduce((acc, item) => acc + item.quantity, 0)} itens
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Items List */}
        <div className="p-4 space-y-4">
          {state.cart.map((item) => (
            <div 
              key={item.id} 
              className="bg-gray-50 rounded-xl p-4 flex gap-3 animate-in fade-in slide-in-from-right"
            >
              {/* Product Image */}
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">
                  {item.category === 'hamburgers' && '🍔'}
                  {item.category === 'hotdogs' && '🌭'}
                  {item.category === 'combos' && '📦'}
                  {item.category === 'portions' && '🍟'}
                  {item.category === 'drinks' && '🥤'}
                  {item.category === 'desserts' && '🍦'}
                </span>
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    {item.observation && (
                      <p className="text-xs text-gray-500 mt-0.5">Obs: {item.observation}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors active:scale-95"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-gray-200 
                                 flex items-center justify-center hover:border-red-500 
                                 hover:text-red-500 transition-colors active:scale-95"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-gray-200 
                                 flex items-center justify-center hover:border-red-500 
                                 hover:text-red-500 transition-colors active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                    <p className="text-xs text-gray-500">{formatPrice(item.price)} cada</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coupon */}
        <div className="px-4">
          {!showCouponInput ? (
            <button
              onClick={() => setShowCouponInput(true)}
              className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl
                         hover:bg-gray-100 transition-colors"
            >
              <Tag className="w-5 h-5 text-gray-500" />
              <span className="flex-1 text-left text-gray-700">Adicionar Cupom</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ) : (
            <div className="flex gap-2 p-4 bg-gray-50 rounded-xl">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Digite o cupom"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg
                           focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
              />
              <button
                onClick={applyCoupon}
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium
                           hover:bg-red-600 transition-colors active:scale-95"
              >
                Aplicar
              </button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="p-4 mt-4">
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Taxa de entrega</span>
              <span className="text-green-600">A calcular</span>
            </div>
            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-red-500">{formatPrice(cartTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Add More Products */}
        <div className="px-4 pb-4">
          <button
            onClick={handleBack}
            className="w-full py-3 text-red-500 font-medium hover:bg-red-50 
                       rounded-xl transition-colors"
          >
            + Adicionar mais produtos
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 bg-white safe-area-bottom">
        <button
          onClick={handleAdvance}
          className="w-full bg-red-500 text-white py-4 rounded-xl font-semibold text-lg
                     hover:bg-red-600 transition-all duration-200 active:scale-[0.98]
                     shadow-lg flex items-center justify-center gap-3"
        >
          <span>Avançar</span>
          <span className="bg-white/20 px-3 py-1 rounded-lg">
            {formatPrice(cartTotal)}
          </span>
        </button>
      </div>
    </div>
  );
}
