import React, { useState, lazy, Suspense } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedSalons from './components/FeaturedSalons';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import { useAuth } from './contexts/AuthContext';
import { useSalons } from './hooks/useSalons';
import { supabase } from './lib/supabase';
import { Toaster } from 'react-hot-toast';
import { Salon } from './types';

// Lazy load heavy components
const UserDashboard = lazy(() => import('./components/UserDashboard'));
const ProfessionalDashboard = lazy(() => import('./components/ProfessionalDashboard'));
const SalonProfile = lazy(() => import('./components/SalonProfile'));
const SearchPage = lazy(() => import('./components/SearchPage'));
const PricingPage = lazy(() => import('./components/PricingPage'));
const FavoritesPage = lazy(() => import('./components/FavoritesPage'));
const ProfessionalOnboarding = lazy(() => import('./components/ProfessionalOnboarding'));

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600">Chargement...</p>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const [language, setLanguage] = useState<'pt' | 'en'>('pt');
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'salon' | 'search' | 'pricing' | 'favorites' | 'onboarding' | 'management'>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [selectedSalonId, setSelectedSalonId] = useState<string | null>(null);
  const { user, profile, loading } = useAuth();
  const { getSalonById } = useSalons();
  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(null);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  // Mock salon data for demo purposes
  const mockSalon: Salon = {
    id: '660e8400-e29b-41d4-a716-446655440001',
    name: 'Beleza Natural Studio',
    description: 'Um salão moderno e acolhedor especializado em tratamentos de beleza naturais e sustentáveis.',
    images: [
      'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    location: {
      address: 'Rua do Chiado, 123',
      city: 'Lisboa',
      coordinates: { lat: 38.7071, lng: -9.1395 }
    },
    contact: {
      phone: '+351 21 123 4567',
      email: 'info@belezanatural.pt',
      website: 'https://belezanatural.pt'
    },
    rating: 4.9,
    reviewCount: 847,
    priceRange: '€€',
    categories: ['Cabeleireiro', 'Estética', 'Tratamentos'],
    services: [
      {
        id: '1',
        name: 'Corte Feminino',
        description: 'Corte personalizado com consulta de estilo',
        duration: 60,
        price: 35,
        category: 'Cabeleireiro',
        isPopular: true
      },
      {
        id: '2',
        name: 'Coloração',
        description: 'Coloração completa com produtos naturais',
        duration: 120,
        price: 65,
        category: 'Cabeleireiro',
        isPopular: true
      },
      {
        id: '3',
        name: 'Tratamento Facial',
        description: 'Limpeza de pele profunda e hidratação',
        duration: 90,
        price: 45,
        category: 'Estética'
      }
    ],
    staff: [
      {
        id: '1',
        name: 'Sofia Mendes',
        specialties: ['Corte', 'Coloração'],
        experience: 8,
        rating: 4.9,
        bio: 'Especialista em cortes modernos e coloração natural'
      },
      {
        id: '2',
        name: 'Ana Costa',
        specialties: ['Estética', 'Tratamentos'],
        experience: 5,
        rating: 4.8,
        bio: 'Esteticista certificada em tratamentos faciais'
      }
    ],
    openingHours: {
      monday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      tuesday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      wednesday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      thursday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      friday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      saturday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      sunday: { isOpen: false }
    },
    amenities: ['Wi-Fi', 'Ar Condicionado', 'Estacionamento', 'Cartão'],
    languages: ['Português', 'English'],
    isVerified: true,
    isPremium: true,
    createdAt: new Date('2024-01-01')
  };

  // Check if professional needs onboarding
  React.useEffect(() => {
    const checkOnboarding = async () => {
      if (profile?.role === 'professional' && user && !loading) {
        try {
          const { data: salons } = await supabase
            .from('salons')
            .select('id')
            .eq('owner_id', user.id);
          
          if (!salons || salons.length === 0) {
            setNeedsOnboarding(true);
            setCurrentView('onboarding');
          } else {
            setNeedsOnboarding(false);
          }
        } catch (error) {
          console.error('Error checking onboarding:', error);
          setNeedsOnboarding(false);
        }
      }
    };

    if (user && profile) {
      checkOnboarding();
    }
  }, [user, profile, loading]);

  // Load selected salon when salon view is active
  React.useEffect(() => {
    if (currentView === 'salon' && selectedSalonId) {
      // For demo purposes, use mock data
      setSelectedSalon(mockSalon);
      
      // Uncomment this when database is ready:
      // getSalonById(selectedSalonId).then(setSelectedSalon).catch(() => {
      //   setSelectedSalon(mockSalon);
      // });
    }
  }, [currentView, selectedSalonId]);

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleDashboardClick = () => {
    if (user && !loading) {
      setCurrentView('dashboard');
    }
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  const handleLogoClick = () => {
    setCurrentView('home');
  };

  // Navigation handlers
  const handleSearchClick = () => setCurrentView('search');
  const handlePricingClick = () => setCurrentView('pricing');
  const handleFavoritesClick = () => {
    if (user) {
      setCurrentView('favorites');
    } else {
      handleAuthClick('login');
    }
  };

  const handleSalonClick = (salonId?: string) => {
    if (salonId) {
      setSelectedSalonId(salonId);
    } else {
      setSelectedSalonId('660e8400-e29b-41d4-a716-446655440001');
    }
    setCurrentView('salon');
  };

  const handleCategoryClick = (category: string) => {
    setCurrentView('search');
  };

  // Show loading spinner while authenticating
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-stone-300 border-t-stone-900 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">
            {language === 'pt' ? 'A carregar...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  // Show onboarding for new professionals
  if (currentView === 'onboarding' && needsOnboarding) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <Toaster position="top-right" />
        <ProfessionalOnboarding 
          language={language} 
          onComplete={() => {
            setNeedsOnboarding(false);
            setCurrentView('dashboard');
          }} 
        />
      </Suspense>
    );
  }

  if (currentView === 'dashboard' && user) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onAuthClick={handleAuthClick}
          onDashboardClick={handleDashboardClick}
          onSearchClick={handleSearchClick}
          onPricingClick={handlePricingClick}
          onFavoritesClick={handleFavoritesClick}
          onLogoClick={handleLogoClick}
        />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
              <button
                onClick={handleBackToHome}
                className="flex items-center text-stone-600 hover:text-stone-900 transition-colors duration-200"
              >
                ← {language === 'pt' ? 'Voltar ao início' : 'Back to home'}
              </button>
            </div>
          </div>
          {profile?.role === 'professional' ? (
            <ProfessionalDashboard language={language} />
          ) : (
            <UserDashboard language={language} />
          )}
        </div>
        </div>
      </Suspense>
    );
  }


  if (currentView === 'salon' && selectedSalon) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onAuthClick={handleAuthClick}
          onDashboardClick={handleDashboardClick}
          onSearchClick={handleSearchClick}
          onPricingClick={handlePricingClick}
          onFavoritesClick={handleFavoritesClick}
          onLogoClick={handleLogoClick}
        />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
              <button
                onClick={handleBackToHome}
                className="flex items-center text-stone-600 hover:text-stone-900 transition-colors duration-200"
              >
                ← {language === 'pt' ? 'Voltar' : 'Back'}
              </button>
            </div>
          </div>
          <SalonProfile salon={selectedSalon} language={language} />
        </div>
        </div>
      </Suspense>
    );
  }

  if (currentView === 'search') {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onAuthClick={handleAuthClick}
          onDashboardClick={handleDashboardClick}
          onSearchClick={handleSearchClick}
          onPricingClick={handlePricingClick}
          onFavoritesClick={handleFavoritesClick}
          onLogoClick={handleLogoClick}
        />
        <div className="pt-16">
          <SearchPage language={language} onSalonClick={handleSalonClick} />
        </div>
        </div>
      </Suspense>
    );
  }

  if (currentView === 'pricing') {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onAuthClick={handleAuthClick}
          onDashboardClick={handleDashboardClick}
          onSearchClick={handleSearchClick}
          onPricingClick={handlePricingClick}
          onFavoritesClick={handleFavoritesClick}
          onLogoClick={handleLogoClick}
        />
        <div className="pt-16">
          <PricingPage language={language} />
        </div>
        </div>
      </Suspense>
    );
  }

  if (currentView === 'favorites' && user) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onAuthClick={handleAuthClick}
          onDashboardClick={handleDashboardClick}
          onSearchClick={handleSearchClick}
          onPricingClick={handlePricingClick}
          onFavoritesClick={handleFavoritesClick}
          onLogoClick={handleLogoClick}
        />
        <div className="pt-16">
          <FavoritesPage language={language} onSalonClick={handleSalonClick} />
        </div>
        </div>
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />
      <Header 
        language={language} 
        setLanguage={setLanguage}
        onAuthClick={handleAuthClick}
        onDashboardClick={handleDashboardClick}
        onSearchClick={handleSearchClick}
        onPricingClick={handlePricingClick}
        onFavoritesClick={handleFavoritesClick}
        onLogoClick={handleLogoClick}
      />
      <Hero language={language} onSearchClick={handleSearchClick} />
      <Categories language={language} onCategoryClick={handleCategoryClick} />
      <FeaturedSalons 
        language={language} 
        onSalonClick={handleSalonClick}
      />
      <Stats language={language} />
      <HowItWorks language={language} />
      <Testimonials language={language} />
      <Footer language={language} />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        language={language}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;