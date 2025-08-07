import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock } from 'lucide-react';

interface HeroProps {
  language: 'pt' | 'en';
  onSearchClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ language, onSearchClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  const translations = {
    pt: {
      title: 'Reserve o seu tratamento de beleza online',
      subtitle: 'Encontre e reserve instantaneamente nos melhores salões perto de si',
      searchPlaceholder: 'Procurar salões, serviços...',
      locationPlaceholder: 'Lisboa, Porto, Coimbra...',
      searchButton: 'Pesquisar',
      quickActions: {
        today: 'Hoje',
        tomorrow: 'Amanhã',
        weekend: 'Fim de semana'
      },
      popularServices: 'Serviços populares',
      services: ['Cabeleireiro', 'Estética', 'Manicure', 'Massagem', 'Barbeiro']
    },
    en: {
      title: 'Book your beauty appointment online',
      subtitle: 'Find and book instantly at the best salons near you',
      searchPlaceholder: 'Search salons, services...',
      locationPlaceholder: 'Lisbon, Porto, Coimbra...',
      searchButton: 'Search',
      quickActions: {
        today: 'Today',
        tomorrow: 'Tomorrow',
        weekend: 'Weekend'
      },
      popularServices: 'Popular services',
      services: ['Hair Salon', 'Aesthetics', 'Manicure', 'Massage', 'Barber']
    }
  };

  const t = translations[language];

  return (
    <section className="relative pt-20 pb-12 bg-white">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {t.title}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t.locationPlaceholder}
                  className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              <button 
                onClick={() => onSearchClick && onSearchClick()}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200"
              >
                {t.searchButton}
              </button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 justify-center">
              <button 
                onClick={() => onSearchClick && onSearchClick()}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium transition-colors duration-200"
              >
                <Calendar className="h-4 w-4" />
                <span>{t.quickActions.today}</span>
              </button>
              <button 
                onClick={() => onSearchClick && onSearchClick()}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium transition-colors duration-200"
              >
                <Clock className="h-4 w-4" />
                <span>{t.quickActions.tomorrow}</span>
              </button>
              <button 
                onClick={() => onSearchClick && onSearchClick()}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium transition-colors duration-200"
              >
                <Calendar className="h-4 w-4" />
                <span>{t.quickActions.weekend}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Popular Services */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.popularServices}</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {t.services.map((service, index) => (
              <button
                key={index}
                onClick={() => onSearchClick && onSearchClick()}
                className="px-6 py-3 bg-white border border-gray-200 rounded-full hover:border-blue-500 hover:text-blue-600 transition-all duration-200 font-medium"
              >
                {service}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;