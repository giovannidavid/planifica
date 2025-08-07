import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  language: 'pt' | 'en';
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login', language }) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    role: 'client' as 'client' | 'professional',
    salonName: '',
    city: '',
    address: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const translations = {
    pt: {
      login: 'Entrar',
      register: 'Criar Conta',
      email: 'Email',
      password: 'Palavra-passe',
      name: 'Nome Completo',
      phone: 'Telefone',
      client: 'Cliente',
      professional: 'Profissional',
      salonName: 'Nome do Salão',
      city: 'Cidade',
      address: 'Endereço',
      accountType: 'Tipo de Conta',
      forgotPassword: 'Esqueceu a palavra-passe?',
      noAccount: 'Não tem conta?',
      hasAccount: 'Já tem conta?',
      createAccount: 'Criar conta',
      signIn: 'Entrar',
      or: 'ou',
      continueWithGoogle: 'Continuar com Google',
      continueWithApple: 'Continuar com Apple',
      agreeTerms: 'Ao criar uma conta, aceita os nossos',
      terms: 'Termos de Uso',
      and: 'e',
      privacy: 'Política de Privacidade',
      loading: 'A processar...',
      clientDescription: 'Reservar serviços de beleza',
      professionalDescription: 'Gerir o meu salão'
    },
    en: {
      login: 'Sign In',
      register: 'Create Account',
      email: 'Email',
      password: 'Password',
      name: 'Full Name',
      phone: 'Phone',
      client: 'Client',
      professional: 'Professional',
      salonName: 'Salon Name',
      city: 'City',
      address: 'Address',
      accountType: 'Account Type',
      forgotPassword: 'Forgot password?',
      noAccount: 'Don\'t have an account?',
      hasAccount: 'Already have an account?',
      createAccount: 'Create account',
      signIn: 'Sign in',
      or: 'or',
      continueWithGoogle: 'Continue with Google',
      continueWithApple: 'Continue with Apple',
      agreeTerms: 'By creating an account, you agree to our',
      terms: 'Terms of Use',
      and: 'and',
      privacy: 'Privacy Policy',
      loading: 'Processing...',
      clientDescription: 'Book beauty services',
      professionalDescription: 'Manage my salon'
    }
  };

  const t = translations[language];

  // Reset form when modal opens/closes
  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrors({});
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      if (mode === 'login') {
        await signIn(formData.email, formData.password);
        toast.success(language === 'pt' ? 'Login realizado com sucesso!' : 'Login successful!');
        // Small delay to ensure state is updated
        setTimeout(() => {
          onClose();
        }, 100);
      } else {
        // Validate required fields
        if (!formData.name.trim()) {
          setErrors({ general: language === 'pt' ? 'Nome é obrigatório' : 'Name is required' });
          return;
        }
        
        if (!formData.email.trim()) {
          setErrors({ general: language === 'pt' ? 'Email é obrigatório' : 'Email is required' });
          return;
        }
        
        if (formData.password.length < 6) {
          setErrors({ general: language === 'pt' ? 'Palavra-passe deve ter pelo menos 6 caracteres' : 'Password must be at least 6 characters' });
          return;
        }
        
        const userData = {
          name: formData.name,
          phone: formData.phone,
          role: formData.role,
        };
        
        await signUp(formData.email, formData.password, userData);
        toast.success(language === 'pt' ? 'Conta criada com sucesso!' : 'Account created successfully!');
        onClose();
      }
    } catch (error) {
      const errorMessage = (error as Error).message;
      
      // Handle specific "user already exists" error
      if (errorMessage.includes('User already registered') || errorMessage.includes('user_already_exists')) {
        const friendlyMessage = language === 'pt' 
          ? 'Este email já está registado. Tente fazer login em vez disso.' 
          : 'This email is already registered. Please try logging in instead.';
        setErrors({ general: friendlyMessage });
        toast.error(friendlyMessage);
      } else if (errorMessage.includes('Invalid login credentials')) {
        const friendlyMessage = language === 'pt' 
          ? 'Email ou palavra-passe incorretos.' 
          : 'Invalid email or password.';
        setErrors({ general: friendlyMessage });
        toast.error(friendlyMessage);
      } else {
        setErrors({ general: errorMessage });
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-stone-900">
              {mode === 'login' ? t.login : t.register}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-stone-100 rounded-full transition-colors duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center space-x-3 py-3 px-4 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors duration-200">
              <div className="w-5 h-5 bg-red-500 rounded"></div>
              <span>{t.continueWithGoogle}</span>
            </button>
            <button className="w-full flex items-center justify-center space-x-3 py-3 px-4 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors duration-200">
              <div className="w-5 h-5 bg-black rounded"></div>
              <span>{t.continueWithApple}</span>
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-stone-500">{t.or}</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.general && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {errors.general}
              </div>
            )}

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    {t.accountType}
                  </label>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, role: 'client' }))}
                      className={`p-4 border-2 rounded-xl text-center transition-all duration-200 ${
                        formData.role === 'client'
                          ? 'border-stone-900 bg-stone-50'
                          : 'border-stone-300 hover:border-stone-400'
                      }`}
                    >
                      <div className="font-medium">{t.client}</div>
                      <div className="text-sm text-stone-600 mt-1">{t.clientDescription}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, role: 'professional' }))}
                      className={`p-4 border-2 rounded-xl text-center transition-all duration-200 ${
                        formData.role === 'professional'
                          ? 'border-stone-900 bg-stone-50'
                          : 'border-stone-300 hover:border-stone-400'
                      }`}
                    >
                      <div className="font-medium">{t.professional}</div>
                      <div className="text-sm text-stone-600 mt-1">{t.professionalDescription}</div>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    {t.name}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    {t.phone}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {formData.role === 'professional' && (
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      {t.salonName}
                    </label>
                    <input
                      type="text"
                      name="salonName"
                      value={formData.salonName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                      placeholder={language === 'pt' ? 'Ex: Beleza Natural Studio' : 'Ex: Beauty Natural Studio'}
                      required
                    />
                  </div>
                )}

                {formData.role === 'professional' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        {t.city}
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                        placeholder={language === 'pt' ? 'Lisboa' : 'Lisbon'}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        {t.address}
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                        placeholder={language === 'pt' ? 'Rua da Prata, 123' : 'Silver Street, 123'}
                        required
                    />
                    </div>
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {t.email}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {t.password}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-12 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-amber-600 hover:text-amber-700"
                >
                  {t.forgotPassword}
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-emerald-500 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50"
            >
              {loading ? t.loading : (mode === 'login' ? t.signIn : t.createAccount)}
            </button>
          </form>

          {mode === 'register' && (
            <p className="text-xs text-stone-500 mt-4 text-center">
              {t.agreeTerms} <a href="#" className="text-amber-600 hover:underline">{t.terms}</a> {t.and} <a href="#" className="text-amber-600 hover:underline">{t.privacy}</a>
            </p>
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-sm text-stone-600"
            >
              {mode === 'login' ? t.noAccount : t.hasAccount}{' '}
              <span className="text-amber-600 hover:underline font-medium">
                {mode === 'login' ? t.createAccount : t.signIn}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;