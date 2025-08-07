import React, { useState } from 'react';
import { Filter, MapPin, Star, Clock, Euro, X } from 'lucide-react';

interface SearchFiltersProps {
  language: 'pt' | 'en';
  onFiltersChange: (filters: any) => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ language, onFiltersChange }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: '',
    rating: '',
    distance: '',
    services: [] as string[],
    availability: '',
    sortBy: 'rating'
  });

  const translations = {
    pt: {
      filters: 'Filtros',
      priceRange: 'Preço',
      rating: 'Avaliação',
      distance: 'Distância',
      services: 'Serviços',
      availability: 'Disponibilidade',
      sortBy: 'Ordenar por',
      applyFilters: 'Aplicar',
      clearFilters: 'Limpar',
      results: 'resultados',
      priceOptions: ['€ - Económico', '€€ - Médio', '€€€ - Premium'],
      ratingOptions: ['4+ estrelas', '4.5+ estrelas', '5 estrelas'],
      distanceOptions: ['2km', '5km', '10km', '20km'],
      serviceOptions: ['Corte', 'Coloração', 'Tratamentos', 'Manicure', 'Barba', 'Spa'],
      availabilityOptions: ['Hoje', 'Amanhã', 'Esta semana', 'Próxima semana'],
      sortOptions: ['Avaliação', 'Preço', 'Distância', 'Popularidade']
    },
    en: {
      filters: 'Filters',
      priceRange: 'Price',
      rating: 'Rating',
      distance: 'Distance',
      services: 'Services',
      availability: 'Availability',
      sortBy: 'Sort by',
      applyFilters: 'Apply',
      clearFilters: 'Clear',
      results: 'results',
      priceOptions: ['€ - Budget', '€€ - Mid-range', '€€€ - Premium'],
      ratingOptions: ['4+ stars', '4.5+ stars', '5 stars'],
      distanceOptions: ['2km', '5km', '10km', '20km'],
      serviceOptions: ['Haircut', 'Coloring', 'Treatments', 'Manicure', 'Beard', 'Spa'],
      availabilityOptions: ['Today', 'Tomorrow', 'This week', 'Next week'],
      sortOptions: ['Rating', 'Price', 'Distance', 'Popularity']
    }
  };

  const t = translations[language];

  const handleServiceToggle = (service: string) => {
    const newServices = filters.services.includes(service)
      ? filters.services.filter(s => s !== service)
      : [...filters.services, service];
    
    const newFilters = { ...filters, services: newServices };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const emptyFilters = {
      priceRange: '',
      rating: '',
      distance: '',
      services: [],
      availability: '',
      sortBy: 'rating'
    };
    setFilters(emptyFilters);
  };

  const applyFilters = () => {
    onFiltersChange(filters);
    console.log('Filtres appliqués:', filters);
  };

  return (
    <div className="bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-stone-300 rounded-lg hover:border-stone-400 transition-colors duration-200"
            >
              <Filter className="h-4 w-4" />
              <span>{t.filters}</span>
            </button>
            <span className="text-stone-600">147 {t.results}</span>
          </div>
          
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
          >
            {t.sortOptions.map((option, index) => (
              <option key={index} value={option.toLowerCase()}>{option}</option>
            ))}
          </select>
        </div>

        {showFilters && (
          <div className="mt-4 p-6 bg-stone-50 rounded-xl border border-stone-200">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <Euro className="inline h-4 w-4 mr-1" />
                  {t.priceRange}
                </label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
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
                  value={filters.rating}
                  onChange={(e) => handleFilterChange('rating', e.target.value)}
                  className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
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
                  value={filters.distance}
                  onChange={(e) => handleFilterChange('distance', e.target.value)}
                  className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                >
                  <option value="">Qualquer</option>
                  {t.distanceOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              {/* Availability */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <Clock className="inline h-4 w-4 mr-1" />
                  {t.availability}
                </label>
                <select
                  value={filters.availability}
                  onChange={(e) => handleFilterChange('availability', e.target.value)}
                  className="w-full p-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                >
                  <option value="">Qualquer</option>
                  {t.availabilityOptions.map((option, index) => (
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
                        checked={filters.services.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                        className="rounded border-stone-300 text-stone-600 focus:ring-stone-500"
                      />
                      <span className="ml-2 text-sm text-stone-700">{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-4 mt-6">
              <button
                onClick={clearAllFilters}
                className="px-4 py-2 text-stone-600 hover:text-stone-800 transition-colors duration-200"
              >
                {t.clearFilters}
              </button>
              <button 
                onClick={applyFilters}
                className="bg-stone-900 text-white px-6 py-2 rounded-lg hover:bg-stone-800 transition-all duration-200"
              >
                {t.applyFilters}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilters;