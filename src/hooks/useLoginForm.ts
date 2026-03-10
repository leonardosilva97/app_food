import { useState } from 'react';
import { useNavigation } from '@/hooks/useNavigation';
import { useSession } from '@/hooks/useSession';
import { normalizePhone } from '@/lib/formatters';
import { submitAuthForm } from '@/services/auth/authService';
import type { AuthFormData } from '@/types';

const initialFormState: AuthFormData = {
  name: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export function useLoginForm() {
  const { navigateTo } = useNavigation();
  const { setUser } = useSession();

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<AuthFormData>(initialFormState);

  const handleBack = () => {
    navigateTo('menu');
  };

  const updateField = (field: keyof AuthFormData, value: string) => {
    setFormData((currentValue) => ({
      ...currentValue,
      [field]: field === 'phone' ? normalizePhone(value) : value,
    }));
  };

  const toggleRegisterMode = () => {
    setIsRegister((currentValue) => !currentValue);
  };

  const togglePasswordVisibility = () => {
    setShowPassword((currentValue) => !currentValue);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const result = submitAuthForm(formData, isRegister);
      setUser(result.user);
      window.alert(result.message);
      navigateTo('menu');
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Não foi possível continuar.');
    }
  };

  return {
    isRegister,
    showPassword,
    formData,
    handleBack,
    handleSubmit,
    toggleRegisterMode,
    togglePasswordVisibility,
    updateField,
  };
}
