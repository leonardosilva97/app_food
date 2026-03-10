import { useEffect, useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { useCheckout } from '@/hooks/useCheckout';
import { useNavigation } from '@/hooks/useNavigation';
import { normalizeCep } from '@/lib/formatters';
import { lookupAddressByCep } from '@/services/address/viaCepService';
import { getDeliveryFee } from '@/services/order/orderService';
import type { Address, DeliveryMethod } from '@/types';

export function useAddressForm() {
  const { cartTotal } = useCart();
  const { deliveryMethod, address, setAddress, setDeliveryMethod } = useCheckout();
  const { navigateTo } = useNavigation();

  const [method, setMethod] = useState<DeliveryMethod>(deliveryMethod);
  const [cep, setCep] = useState(address?.cep || '');
  const [addressForm, setAddressForm] = useState<Partial<Address>>({
    cep: address?.cep || '',
    street: address?.street || '',
    number: address?.number || '',
    complement: address?.complement || '',
    neighborhood: address?.neighborhood || '',
    city: address?.city || '',
  });
  const [showAddressForm, setShowAddressForm] = useState(Boolean(address && deliveryMethod === 'delivery'));
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState<string | null>(null);

  const fetchAddress = async (cepValue: string) => {
    const cleanCep = normalizeCep(cepValue);

    if (cleanCep.length !== 8) {
      return;
    }

    setIsLoadingCep(true);
    setCepError(null);

    try {
      const fetchedAddress = await lookupAddressByCep(cleanCep);
      setAddressForm((currentValue) => ({
        ...currentValue,
        ...fetchedAddress,
      }));
      setShowAddressForm(true);
    } catch (error) {
      setCepError(error instanceof Error ? error.message : 'Erro ao buscar CEP. Tente novamente.');
    } finally {
      setIsLoadingCep(false);
    }
  };

  useEffect(() => {
    const cleanCep = normalizeCep(cep);

    if (cleanCep.length === 8 && !showAddressForm) {
      const timeoutId = window.setTimeout(() => {
        void fetchAddress(cleanCep);
      }, 500);

      return () => window.clearTimeout(timeoutId);
    }
  }, [cep, showAddressForm]);

  const handleBack = () => {
    navigateTo('cart');
  };

  const handleMethodChange = (nextMethod: DeliveryMethod) => {
    setMethod(nextMethod);

    if (nextMethod === 'delivery') {
      setShowAddressForm(Boolean(address));
      return;
    }

    setShowAddressForm(false);
    setCepError(null);
  };

  const handleCepChange = (value: string) => {
    setCep(normalizeCep(value));
    setCepError(null);
  };

  const updateField = (field: keyof Address, value: string) => {
    setAddressForm((currentValue) => ({
      ...currentValue,
      [field]: value,
    }));
  };

  const handleAdvance = async () => {
    if (method === 'delivery' && !showAddressForm) {
      await fetchAddress(cep);
      return;
    }

    if (method === 'delivery') {
      setAddress({
        ...(addressForm as Address),
        cep: normalizeCep(cep),
      });
    } else {
      setAddress(null);
    }

    setDeliveryMethod(method);
    navigateTo('confirmation');
  };

  const deliveryFee = getDeliveryFee(method);
  const total = cartTotal + deliveryFee;
  const isAddressComplete = Boolean(
    addressForm.street && addressForm.number && addressForm.neighborhood && addressForm.city,
  );
  const canAdvance = !(
    (method === 'delivery' && !showAddressForm && normalizeCep(cep).length < 8) ||
    isLoadingCep ||
    (method === 'delivery' && showAddressForm && !isAddressComplete)
  );

  return {
    method,
    cep,
    addressForm,
    showAddressForm,
    isLoadingCep,
    cepError,
    cartTotal,
    deliveryFee,
    total,
    canAdvance,
    handleBack,
    handleAdvance,
    handleMethodChange,
    handleCepChange,
    updateField,
  };
}
