import type { AuthFormData, User } from '@/types';

interface AuthResult {
  user: User;
  message: string;
}

export function submitAuthForm(formData: AuthFormData, isRegister: boolean): AuthResult {
  if (isRegister && formData.password !== formData.confirmPassword) {
    throw new Error('As senhas não coincidem');
  }

  return {
    user: {
      name: formData.name || 'Cliente',
      phone: formData.phone,
      isLogged: true,
    },
    message: isRegister ? 'Cadastro realizado com sucesso!' : 'Login realizado com sucesso!',
  };
}
