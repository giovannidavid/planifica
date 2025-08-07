import React, { useState } from 'react';
import { Menu, X, User, Globe, Heart, Calendar, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import NotificationCenter from './NotificationCenter';

interface HeaderProps {
  language: 'pt' | 'en';
  setLanguage: (lang: 'pt' | 'en') => void;
  onAuthClick?: (mode: 'login' | 'register') => void;
  onDashboardClick?: () => void;
  onSearchClick?: () => void;
  onPricingClick?: () => void;
  onFavoritesClick?: () => void;
  onLogoClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  language, 
  setLanguage, 
  onAuthClick, 
  onDashboardClick,
  onSearchClick,
  onPricingClick,
  onFavoritesClick,
  onLogoClick,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  const translations = {
    pt: {
      search: 'Pesquisar',
      pricing: 'Planos',
      login: 'Entrar',
      signup: 'Registar',
      favorites: 'Favoritos',
      appointments: 'Consultas'
    },
    en: {
      search: 'Search',
      pricing: 'Plans',
      login: 'Login',
      signup: 'Sign Up',
      favorites: 'Favorites',
      appointments: 'Appointments'
    }
  };

  const handleClearFilters = () => {
    const emptyFilters = {
      priceRange: '',
      rating: '',
      distance: '',
      services: [],
      availability: '',
      sortBy: 'rating'
    };
    setFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const t = translations[language];

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-stone-100 fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={onLogoClick}
              className="text-2xl font-bold text-stone-900 hover:text-stone-700 transition-colors duration-200"
            >
              Planifica
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={onSearchClick}
              className="text-stone-600 hover:text-stone-900 transition-colors duration-200"
            >
              {t.search}
            </button>
            {user?.role === 'professional' && (
              <button
                onClick={onPricingClick}
                className="text-stone-600 hover:text-stone-900 transition-colors duration-200"
              >
                {t.pricing}
              </button>
            )}
          </nav>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
              className="flex items-center space-x-1 text-stone-600 hover:text-stone-900 transition-colors duration-200"
            >
              <Globe className="h-4 w-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>

            {/* User Actions */}
            {profile && profile.role === 'client' && (
              <div className="flex items-center space-x-2">
                <NotificationCenter language={language} userRole={profile.role} />
                <button 
                  onClick={onFavoritesClick}
                  className="p-2 text-stone-600 hover:text-stone-900 transition-colors duration-200"
                >
                  <Heart className="h-5 w-5" />
                </button>
                <button className="p-2 text-stone-600 hover:text-stone-900 transition-colors duration-200">
                  <Calendar className="h-5 w-5" />
                </button>
              </div>
            )}

            {profile && profile.role === 'professional' && (
              <div className="flex items-center space-x-2">
                <NotificationCenter language={language} userRole={profile.role} />
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {language === 'pt' ? 'Profissional' : 'Professional'}
                </span>
              </div>
            )}

            {/* Auth Buttons */}
            {user ? (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={onDashboardClick}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 relative ${
                    profile?.role === 'professional' 
                      ? 'bg-stone-900 text-white hover:bg-stone-800' 
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <User className="h-5 w-5" />
                  <span>{profile?.role === 'professional' ? 'Dashboard Pro' : (profile?.name || 'Mon Compte')}</span>
                </button>
                <button
                  onClick={signOut}
                  className="text-stone-600 hover:text-stone-900 transition-colors duration-200"
                >
                  {language === 'pt' ? 'Sair' : 'Sign Out'}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => onAuthClick && onAuthClick('login')}
                  className="text-stone-700 hover:text-stone-900 transition-colors duration-200"
                >
                  {t.login}
                </button>
                <button 
                  onClick={() => onAuthClick && onAuthClick('register')}
                  className="bg-stone-900 text-white px-4 py-2 rounded-full hover:bg-stone-800 transition-all duration-200"
                >
                  {t.signup}
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-stone-700 hover:text-stone-900 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-stone-100">
              <div className="flex items-center justify-between px-3 py-2">
                <button
                onClick={handleClearFilters}
                  className="flex items-center space-x-1 text-stone-600 hover:text-stone-900 transition-colors duration-200"
                >
                  <Globe className="h-4 w-4" />
                  <span className="text-sm font-medium">{language.toUpperCase()}</span>
                </button>
                <div className="flex items-center space-x-3">
                  {profile ? (
                    <button 
                      onClick={onDashboardClick}
                      className="text-stone-700 hover:text-stone-900 transition-colors duration-200"
                    >
                      {profile.name || 'Mon Compte'}
                    </button>
                  ) : (
                    <>
                      <button 
                        onClick={() => onAuthClick && onAuthClick('login')}
                        className="text-stone-700 hover:text-stone-900 transition-colors duration-200"
                      >
                        {t.login}
                      </button>
                      <button 
                        onClick={() => onAuthClick && onAuthClick('register')}
                        className="bg-stone-900 text-white px-4 py-2 rounded-full hover:bg-stone-800 transition-all duration-200"
                      >
                        {t.signup}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;