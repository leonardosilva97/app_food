import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Check, Clock, Home, ShoppingBag } from 'lucide-react';

export function OrderSuccess() {
  const { state, navigateTo, clearCart } = useApp();
  const order = state.currentOrder;

  useEffect(() => {
    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      clearCart();
      navigateTo('menu');
    }, 10000);

    return () => clearTimeout(timer);
  }, [clearCart, navigateTo]);

  const handleBackToMenu = () => {
    clearCart();
    navigateTo('menu');
  };

  if (!order) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex items-center justify-center">
        <p className="text-gray-500">Nenhum pedido encontrado</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-8 animate-in fade-in duration-500">
      {/* Success Animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-in zoom-in duration-500">
          <Check className="w-12 h-12 text-green-500 animate-in zoom-in duration-500 delay-200" />
        </div>
        <div className="absolute inset-0 w-24 h-24 bg-green-500/20 rounded-full animate-ping" />
      </div>

      {/* Success Message */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Pedido Enviado!
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Seu pedido foi recebido com sucesso
      </p>

      {/* Order Details */}
      <div className="w-full max-w-sm bg-gray-50 rounded-2xl p-6 mb-8">
        <div className="text-center mb-6">
          <p className="text-sm text-gray-500 mb-1">Número do Pedido</p>
          <p className="text-3xl font-bold text-gray-900">#{order.orderNumber}</p>
        </div>

        <div className="flex items-center justify-center gap-2 text-green-600 mb-6">
          <Clock className="w-5 h-5" />
          <span className="font-medium">
            {order.deliveryMethod === 'delivery' ? 'Entrega em 40-60 min' : 'Pronto em 20-30 min'}
          </span>
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Itens</span>
            <span className="text-gray-900 font-medium">
              {order.items.reduce((acc, item) => acc + item.quantity, 0)} produtos
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Pagamento</span>
            <span className="text-gray-900 font-medium">
              {order.paymentMethod === 'cash' && 'Dinheiro'}
              {order.paymentMethod === 'credit' && 'Cartão de Crédito'}
              {order.paymentMethod === 'debit' && 'Cartão de Débito'}
              {order.paymentMethod === 'pix' && 'PIX'}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
            <span>Total</span>
            <span className="text-red-500">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(order.total)}
            </span>
          </div>
        </div>
      </div>

      {/* Info Text */}
      <p className="text-sm text-gray-500 text-center mb-8 max-w-xs">
        Você receberá uma confirmação por WhatsApp em breve.
        Redirecionando em 10 segundos...
      </p>

      {/* Buttons */}
      <div className="flex gap-3 w-full max-w-sm">
        <button
          onClick={handleBackToMenu}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 
                     py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors active:scale-95"
        >
          <Home className="w-5 h-5" />
          <span>Início</span>
        </button>
        <button
          onClick={handleBackToMenu}
          className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white 
                     py-3 rounded-xl font-medium hover:bg-red-600 transition-colors active:scale-95"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Novo Pedido</span>
        </button>
      </div>
    </div>
  );
}
