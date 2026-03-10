import { useNavigation } from '@/hooks/useNavigation';
import { useOrders } from '@/hooks/useOrders';
import { formatCurrency } from '@/lib/formatters';
import { ArrowLeft, Home } from 'lucide-react';

export function Orders() {
  const { navigateTo } = useNavigation();
  const { orders, statusConfig } = useOrders();

  const handleBack = () => {
    navigateTo('menu');
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100">
        <button
          onClick={handleBack}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <span className="font-semibold text-gray-900">Meus Pedidos</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <Home className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Nenhum pedido ainda</h2>
            <p className="text-gray-500 text-center mb-6 max-w-xs">
              Você ainda não fez nenhum pedido. Que tal experimentar nosso cardápio?
            </p>
            <button
              onClick={handleBack}
              className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold
                         hover:bg-red-600 transition-colors active:scale-95"
            >
              Fazer Pedido
            </button>
          </div>
        ) : (
          <div className="space-y-4 max-w-2xl mx-auto">
            {orders.map((order) => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;
              
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100
                             hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm text-gray-500">Pedido #{order.id}</p>
                      <p className="text-sm text-gray-400">{order.date}</p>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${status.color}`}>
                      <StatusIcon className="w-4 h-4" />
                      <span className="text-xs font-medium">{status.label}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {order.items.join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="font-bold text-lg text-gray-900">
                      {formatCurrency(order.total)}
                    </span>
                    <button
                      onClick={() => alert('Funcionalidade em desenvolvimento')}
                      className="text-red-500 text-sm font-medium hover:underline"
                    >
                      Ver detalhes
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
