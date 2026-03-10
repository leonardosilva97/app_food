import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, MapPin, Store, Search, ChevronRight, Loader2 } from 'lucide-react';
import { storeInfo } from '@/data/products';
import type { Address as AddressType } from '@/types';

interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export function Address() {
  const { state, navigateTo, setDeliveryMethod, setAddress, cartTotal } = useApp();
  
  const [method, setMethod] = useState<'delivery' | 'pickup'>(state.deliveryMethod);
  const [cep, setCep] = useState('');
  const [addressForm, setAddressForm] = useState<Partial<AddressType>>({
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState<string | null>(null);

  // Função para buscar CEP na API ViaCEP
  const fetchAddressByCep = async (cepValue: string) => {
    const cleanCep = cepValue.replace(/\D/g, '');
    
    if (cleanCep.length !== 8) {
      return;
    }

    setIsLoadingCep(true);
    setCepError(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data: ViaCepResponse = await response.json();

      if (data.erro) {
        setCepError('CEP não encontrado');
        setIsLoadingCep(false);
        return;
      }

      // Preencher o formulário com os dados retornados
      setAddressForm({
        cep: cleanCep,
        street: data.logradouro || '',
        neighborhood: data.bairro || '',
        city: data.localidade || '',
        complement: '',
        number: '',
      });

      // Mostrar o formulário automaticamente
      setShowAddressForm(true);
      setCepError(null);
    } catch (error) {
      setCepError('Erro ao buscar CEP. Tente novamente.');
      console.error('Erro ao buscar CEP:', error);
    } finally {
      setIsLoadingCep(false);
    }
  };

  // Buscar CEP automaticamente quando tiver 8 dígitos (apenas na tela inicial)
  useEffect(() => {
    const cleanCep = cep.replace(/\D/g, '');
    if (cleanCep.length === 8 && !showAddressForm) {
      const timeoutId = setTimeout(() => {
        fetchAddressByCep(cleanCep);
      }, 500); // Aguardar 500ms após parar de digitar

      return () => clearTimeout(timeoutId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cep, showAddressForm]);

  const handleBack = () => {
    navigateTo('cart');
  };

  const handleAdvance = () => {
    if (method === 'delivery' && !showAddressForm) {
      // Validar CEP e buscar endereço
      const cleanCep = cep.replace(/\D/g, '');
      if (cleanCep.length === 8) {
        fetchAddressByCep(cleanCep);
      }
      return;
    }

    if (method === 'delivery') {
      // Garantir que o CEP está incluído no endereço
      const completeAddress: AddressType = {
        ...addressForm,
        cep: cep.replace(/\D/g, ''),
      } as AddressType;
      setAddress(completeAddress);
    } else {
      setAddress(null);
    }
    setDeliveryMethod(method);
    navigateTo('confirmation');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const deliveryFee = method === 'delivery' ? 5.0 : 0;
  const total = cartTotal + deliveryFee;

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
        <span className="font-semibold text-gray-900">Endereço de Entrega</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Delivery Method Selection */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              setMethod('delivery');
              setShowAddressForm(false);
              setCepError(null);
            }}
            className={`p-4 rounded-xl border-2 transition-all duration-200 ${
              method === 'delivery'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <MapPin className={`w-6 h-6 mb-2 ${method === 'delivery' ? 'text-red-500' : 'text-gray-400'}`} />
            <p className={`font-semibold ${method === 'delivery' ? 'text-red-700' : 'text-gray-700'}`}>
              Entrega
            </p>
            <p className="text-xs text-gray-500 mt-1">Em casa</p>
          </button>

          <button
            onClick={() => setMethod('pickup')}
            className={`p-4 rounded-xl border-2 transition-all duration-200 ${
              method === 'pickup'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Store className={`w-6 h-6 mb-2 ${method === 'pickup' ? 'text-red-500' : 'text-gray-400'}`} />
            <p className={`font-semibold ${method === 'pickup' ? 'text-red-700' : 'text-gray-700'}`}>
              Retirar
            </p>
            <p className="text-xs text-gray-500 mt-1">No local</p>
          </button>
        </div>

        {method === 'delivery' ? (
          <>
            {!showAddressForm ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CEP
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cep.replace(/\D/g, '').replace(/(\d{5})(\d{3})/, '$1-$2')}
                      onChange={(e) => {
                        const cleanValue = e.target.value.replace(/\D/g, '').slice(0, 8);
                        setCep(cleanValue);
                        setCepError(null);
                      }}
                      placeholder="00000-000"
                      className={`w-full px-4 py-3 pl-11 border rounded-xl
                                 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                                 transition-all duration-200 ${
                                   cepError 
                                     ? 'border-red-300 bg-red-50' 
                                     : 'border-gray-200'
                                 }`}
                      disabled={isLoadingCep}
                    />
                    {isLoadingCep ? (
                      <Loader2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500 animate-spin" />
                    ) : (
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  {cepError && (
                    <p className="mt-2 text-sm text-red-600">{cepError}</p>
                  )}
                  {!cepError && cep.replace(/\D/g, '').length === 8 && !isLoadingCep && (
                    <p className="mt-2 text-sm text-green-600">CEP encontrado! Preencha os dados abaixo.</p>
                  )}
                </div>

                <button
                  onClick={() => alert('Funcionalidade em desenvolvimento')}
                  className="text-red-500 text-sm font-medium hover:underline"
                >
                  Não sei meu CEP
                </button>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CEP
                  </label>
                  <input
                    type="text"
                    value={cep.replace(/\D/g, '').replace(/(\d{5})(\d{3})/, '$1-$2')}
                    onChange={(e) => {
                      const cleanValue = e.target.value.replace(/\D/g, '').slice(0, 8);
                      setCep(cleanValue);
                      if (cleanValue.length === 8) {
                        fetchAddressByCep(cleanValue);
                      }
                    }}
                    placeholder="00000-000"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rua
                  </label>
                  <input
                    type="text"
                    value={addressForm.street}
                    onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número
                    </label>
                    <input
                      type="text"
                      value={addressForm.number}
                      onChange={(e) => setAddressForm({ ...addressForm, number: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl
                                 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Complemento
                    </label>
                    <input
                      type="text"
                      value={addressForm.complement}
                      onChange={(e) => setAddressForm({ ...addressForm, complement: e.target.value })}
                      placeholder="Apto, bloco..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl
                                 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bairro
                  </label>
                  <input
                    type="text"
                    value={addressForm.neighborhood}
                    onChange={(e) => setAddressForm({ ...addressForm, neighborhood: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cidade
                  </label>
                  <input
                    type="text"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  />
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Store className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{storeInfo.name}</p>
                <p className="text-sm text-gray-500">Retirada em 20-30 min</p>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
              <p className="text-gray-600">
                <span className="font-medium">Endereço:</span> {storeInfo.address}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Telefone:</span> {storeInfo.phone}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Horário:</span> {storeInfo.openingHours.weekdays}
              </p>
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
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
          <div className="border-t border-gray-200 pt-2 mt-2">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-red-500">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 bg-white safe-area-bottom">
        <button
          onClick={handleAdvance}
          disabled={
            (method === 'delivery' && !showAddressForm && cep.replace(/\D/g, '').length < 8) ||
            isLoadingCep ||
            (method === 'delivery' && showAddressForm && (!addressForm.street || !addressForm.number || !addressForm.neighborhood || !addressForm.city))
          }
          className="w-full bg-red-500 text-white py-4 rounded-xl font-semibold text-lg
                     hover:bg-red-600 transition-all duration-200 active:scale-[0.98]
                     shadow-lg flex items-center justify-center gap-3
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoadingCep ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Buscando...</span>
            </>
          ) : (
            <>
              <span>Avançar</span>
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
