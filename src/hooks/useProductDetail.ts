import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { useNavigation } from '@/hooks/useNavigation';

export function useProductDetail() {
  const { selectedProduct, navigateTo } = useNavigation();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState('');

  const handleBack = () => {
    navigateTo('menu');
  };

  const increaseQuantity = () => {
    setQuantity((currentValue) => currentValue + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((currentValue) => Math.max(1, currentValue - 1));
  };

  const handleAddToCart = () => {
    if (!selectedProduct) {
      return;
    }

    addToCart(selectedProduct, quantity, observation);
    navigateTo('menu');
    setQuantity(1);
    setObservation('');
  };

  return {
    selectedProduct,
    quantity,
    observation,
    totalPrice: selectedProduct ? selectedProduct.price * quantity : 0,
    handleBack,
    handleAddToCart,
    increaseQuantity,
    decreaseQuantity,
    setObservation,
  };
}
