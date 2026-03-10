import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, User, Lock, Eye, EyeOff, Phone } from 'lucide-react';

export function Login() {
  const { navigateTo, setUser } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleBack = () => {
    navigateTo('menu');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isRegister) {
      if (formData.password !== formData.confirmPassword) {
        alert('As senhas não coincidem');
        return;
      }
      
      setUser({
        name: formData.name,
        phone: formData.phone,
        isLogged: true,
      });
      alert('Cadastro realizado com sucesso!');
    } else {
      // Simulação de login
      setUser({
        name: formData.name || 'Cliente',
        phone: formData.phone,
        isLogged: true,
      });
      alert('Login realizado com sucesso!');
    }
    
    navigateTo('menu');
  };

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
        <span className="font-semibold text-gray-900">
          {isRegister ? 'Criar Conta' : 'Login'}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl 
                          flex items-center justify-center shadow-lg mb-4">
            <span className="text-white font-bold text-3xl">S</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">STOP Lanche</h1>
          <p className="text-gray-500 text-sm mt-1">
            {isRegister ? 'Crie sua conta para começar' : 'Entre para fazer pedidos'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 max-w-sm mx-auto">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Completo
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Digite seu nome"
                  className="w-full px-4 py-3 pl-11 border border-gray-200 rounded-xl
                             focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                             transition-all duration-200"
                  required={isRegister}
                />
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telefone
            </label>
            <div className="relative">
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 11) })}
                placeholder="(00) 00000-0000"
                className="w-full px-4 py-3 pl-11 border border-gray-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                           transition-all duration-200"
                required
              />
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Senha
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Digite sua senha"
                className="w-full px-4 py-3 pl-11 pr-11 border border-gray-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                           transition-all duration-200"
                required
              />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirmar Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Confirme sua senha"
                  className="w-full px-4 py-3 pl-11 border border-gray-200 rounded-xl
                             focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500
                             transition-all duration-200"
                  required={isRegister}
                />
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-4 rounded-xl font-semibold text-lg
                       hover:bg-red-600 transition-all duration-200 active:scale-[0.98]
                       shadow-lg mt-6"
          >
            {isRegister ? 'Criar Conta' : 'Entrar'}
          </button>
        </form>

        {/* Toggle Register/Login */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            {isRegister ? 'Já tem uma conta?' : 'Ainda não tem conta?'}
          </p>
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-red-500 font-medium text-sm mt-1 hover:underline"
          >
            {isRegister ? 'Fazer login' : 'Criar conta'}
          </button>
        </div>

        {/* Skip Login */}
        {!isRegister && (
          <button
            onClick={handleBack}
            className="w-full text-center text-gray-500 text-sm mt-8 hover:text-gray-700"
          >
            Continuar sem login
          </button>
        )}
      </div>
    </div>
  );
}
