import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, MapPin, Store, User, Phone, CreditCard, FileText, Check, ChevronRight } from 'lucide-react';
import { storeInfo } from '@/data/products';
import type { PaymentMethod } from '@/types';

export function Confirmation() {
  const { state, navigateTo, setUser, setPaymentMethod, createOrder, cartTotal } = useApp();
  
  const [name, setName] = useState(state.user.name);
  const [phone, setPhone] = useState(state.user.phone);
  const [payment, setPayment] = useState<PaymentMethod>(state.paymentMethod);
  const [observation, setObservation] = useState('');
  const [eatOnSite, setEatOnSite] = useState(false);
  const [registerUser, setRegisterUser] = useState(false);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const handleBack = () => {
    navigateTo('address');
  };

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim()) {
      alert('Por favor, preencha seu nome e telefone');
      return;
    }

    setUser({ name, phone });
    setPaymentMethod(payment);
    
    createOrder();
    navigateTo('success');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const deliveryFee = state.deliveryMethod === 'delivery' ? 5.0 : 0;
  const total = cartTotal + deliveryFee;

  const paymentOptions: { value: PaymentMethod; label: string; icon: string }[] = [
    { value: 'cash', label: 'Dinheiro', icon: '💵' },
    { value: 'credit', label: 'Cartão de Crédito', icon: '💳' },
    { value: 'debit', label: 'Cartão de Débito', icon: '💳' },
    { value: 'pix', label: 'PIX', icon: '📱' },
  ];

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
        <span className="font-semibold text-gray-900">Confirmação</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Delivery Info */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">
              {state.deliveryMethod === 'delivery' ? 'Entrega' : 'Retirada'}
            </h3>
            <button
              onClick={() => navigateTo('address')}
              className="text-red-500 text-sm font-medium hover:underline"
            >
              Alterar
            </button>
          </div>
          
          <div className="flex items-start gap-3">
            {state.deliveryMethod === 'delivery' ? (
              <>
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-900">
                    {state.address?.street}, {state.address?.number}
                  </p>
                  {state.address?.complement && (
                    <p className="text-gray-500 text-sm">{state.address.complement}</p>
                  )}
                  <p className="text-gray-500 text-sm">
                    {state.address?.neighborhood}, {state.address?.city}
                  </p>
                </div>
              </>
            ) : (
              <>
                <Store className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-900 font-medium">{storeInfo.name}</p>
                  <p className="text-gray-500 text-sm">{storeInfo.address}</p>
                  <p className="text-gray-500 text-sm">{storeInfo.phone}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Customer Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Seu Nome
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome completo"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                         transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Telefone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
              placeholder="(00) 00000-0000"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                         transition-all duration-200"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            Forma de Pagamento
          </label>
          
          {!showPaymentOptions ? (
            <button
              onClick={() => setShowPaymentOptions(true)}
              className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl
                         hover:bg-gray-100 transition-colors"
            >
              <span className="text-2xl">
                {paymentOptions.find(p => p.value === payment)?.icon}
              </span>
              <span className="flex-1 text-left text-gray-700">
                {paymentOptions.find(p => p.value === payment)?.label}
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ) : (
            <div className="space-y-2 animate-in fade-in">
              {paymentOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setPayment(option.value);
                    setShowPaymentOptions(false);
                  }}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                    payment === option.value
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl">{option.icon}</span>
                  <span className={`flex-1 text-left font-medium ${
                    payment === option.value ? 'text-red-700' : 'text-gray-700'
                  }`}>
                    {option.label}
                  </span>
                  {payment === option.value && (
                    <Check className="w-5 h-5 text-red-500" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Observation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Observação do Pedido
          </label>
          <textarea
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            placeholder="Alguma observação geral para o pedido..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none
                       focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                       transition-all duration-200"
            rows={3}
          />
        </div>

        {/* Options */}
        {state.deliveryMethod === 'pickup' && (
          <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={eatOnSite}
              onChange={(e) => setEatOnSite(e.target.checked)}
              className="w-5 h-5 text-red-500 rounded border-gray-300 focus:ring-red-500"
            />
            <span className="text-gray-700">Vou comer no local</span>
          </label>
        )}

        <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
          <input
            type="checkbox"
            checked={registerUser}
            onChange={(e) => setRegisterUser(e.target.checked)}
            className="w-5 h-5 text-red-500 rounded border-gray-300 focus:ring-red-500"
          />
          <span className="text-gray-700 text-sm">
            Quero me cadastrar para ter todos os benefícios da plataforma
          </span>
        </label>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
          <h3 className="font-semibold text-gray-900 mb-3">Resumo do Pedido</h3>
          
          {state.cart.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-gray-600">
              <span>{item.quantity}x {item.name}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          
          <div className="border-t border-gray-200 pt-2 mt-2 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Taxa de entrega</span>
              <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
                {deliveryFee === 0 ? 'Grátis' : formatPrice(deliveryFee)}
              </span>
            </div>
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-red-500">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 bg-white safe-area-bottom">
        <button
          onClick={handleSubmit}
          disabled={!name.trim() || !phone.trim()}
          className="w-full bg-red-500 text-white py-4 rounded-xl font-semibold text-lg
                     hover:bg-red-600 transition-all duration-200 active:scale-[0.98]
                     shadow-lg flex items-center justify-center gap-3
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Enviar Pedido</span>
          <span className="bg-white/20 px-3 py-1 rounded-lg">
            {formatPrice(total)}
          </span>
        </button>
      </div>
    </div>
  );
}
