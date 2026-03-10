import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { useCheckout } from '@/hooks/useCheckout';
import { useNavigation } from '@/hooks/useNavigation';
import { useSession } from '@/hooks/useSession';
import { normalizePhone } from '@/lib/formatters';
import type { PaymentMethod } from '@/types';

export function useConfirmationForm() {
  const { items, cartTotal } = useCart();
  const { user, setUser } = useSession();
  const { deliveryMethod, address, deliveryFee, paymentMethod, createOrder } = useCheckout();
  const { navigateTo } = useNavigation();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [payment, setPayment] = useState<PaymentMethod>(paymentMethod);
  const [observation, setObservation] = useState('');
  const [eatOnSite, setEatOnSite] = useState(false);
  const [registerUser, setRegisterUser] = useState(false);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const handleBack = () => {
    navigateTo('address');
  };

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim()) {
      window.alert('Por favor, preencha seu nome e telefone');
      return;
    }

    setUser({
      name,
      phone,
    });

    createOrder({
      paymentMethod: payment,
      orderObservation: observation,
      eatOnSite,
      registerUser,
      address,
      deliveryMethod,
    });
    navigateTo('success');
  };

  return {
    items,
    deliveryMethod,
    address,
    name,
    phone,
    payment,
    observation,
    eatOnSite,
    registerUser,
    showPaymentOptions,
    total: cartTotal + deliveryFee,
    cartTotal,
    deliveryFee,
    setName,
    setPhone: (value: string) => setPhone(normalizePhone(value)),
    setPayment,
    setObservation,
    setEatOnSite,
    setRegisterUser,
    setShowPaymentOptions,
    handleBack,
    handleSubmit,
  };
}
