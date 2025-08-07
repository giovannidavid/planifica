import React, { useState } from 'react';
import { Filter, MapPin, Star, Clock, Euro } from 'lucide-react';

interface SearchSectionProps {
  language: 'pt' | 'en';
}

const SearchSection: React.FC<SearchSectionProps> = ({ language }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: '',
    rating: '',
    distance: '',
    services: [] as string[]
  });

  const translations = {
    pt: {
      filters: 'Filtros',
      priceRange: 'Preço',
      rating: 'Avaliação',
      distance: 'Distância',
      services: 'Serviços',
      applyFilters: 'Aplicar Filtros',
      clearFilters: 'Limpar',
      results: 'salões encontrados',
      priceOptions: ['€ - Econômico', '€€ - Médio', '€€€ - Premium'],
      ratingOptions: ['4+ estrelas', '4.5+ estrelas', '5 estrelas'],
      distanceOptions: ['2km', '5km', '10km', '20km'],
      serviceOptions: ['Corte', 'Coloração', 'Tratamentos', 'Manicure', 'Barba', 'Spa']
    },
    en: {
      filters: 'Filters',
      priceRange: 'Price',
      rating: 'Rating',
      distance: 'Distance',
      services: 'Services',
      applyFilters: 'Apply Filters',
      clearFilters: 'Clear',
      results: 'salons found',
      priceOptions: ['€ - Budget', '€€ - Mid-range', '€€€ - Premium'],
      ratingOptions: ['4+ stars', '4.5+ stars', '5 stars'],
      distanceOptions: ['2km', '5km', '10km', '20km'],
      serviceOptions: ['Haircut', 'Coloring', 'Treatments', 'Manicure', 'Beard', 'Spa']
    }
  };

  const t = translations[language];

  const handleServiceToggle = (service: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  return (
    <section className="py-16 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-stone-300 rounded-lg hover:border-amber-500 transition-colors duration-200"
              >
                <Filter className="h-4 w-4" />
                <span>{t.filters}</span>
              </button>
              <span className="text-stone-600">147 {t.results}</span>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    <Euro className="inline h-4 w-4 mr-1" />
                    {t.priceRange}
                  </label>
                  <select
                    value={selectedFilters.priceRange}
                    onChange={(e) => setSelectedFilters(prev => ({ ...prev, priceRange: e.target.value }))}
                    className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Todos</option>
                    {t.priceOptions.map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    <Star className="inline h-4 w-4 mr-1" />
                    {t.rating}
                  </label>
                  <select
                    value={selectedFilters.rating}
                    onChange={(e) => setSelectedFilters(prev => ({ ...prev, rating: e.target.value }))}
                    className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Todas</option>
                    {t.ratingOptions.map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Distance */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    {t.distance}
                  </label>
                  <select
                    value={selectedFilters.distance}
                    onChange={(e) => setSelectedFilters(prev => ({ ...prev, distance: e.target.value }))}
                    className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Qualquer</option>
                    {t.distanceOptions.map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Services */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    {t.services}
                  </label>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {t.serviceOptions.map((service, index) => (
                      <label key={index} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedFilters.services.includes(service)}
                          onChange={() => handleServiceToggle(service)}
                          className="rounded border-stone-300 text-amber-600 focus:ring-amber-500"
                        />
                        <span className="ml-2 text-sm text-stone-700">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-4 mt-6">
                <button
                  onClick={() => setSelectedFilters({ priceRange: '', rating: '', distance: '', services: [] })}
                  className="px-4 py-2 text-stone-600 hover:text-stone-800 transition-colors duration-200"
                >
                  {t.clearFilters}
                </button>
                <button className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200">
                  {t.applyFilters}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchSection;