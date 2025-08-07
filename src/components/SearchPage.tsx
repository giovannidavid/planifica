import React, { useState } from 'react';
import { Search, MapPin, Filter, Star, Heart, Euro, Clock, Calendar, Phone, Verified } from 'lucide-react';
import SearchFilters from './SearchFilters';

interface SearchPageProps {
  language: 'pt' | 'en';
  onSalonClick: (salonId: string) => void;
}

const SearchPage: React.FC<SearchPageProps> = ({ language, onSalonClick }) => {
  const mockSalons = [
    {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Beleza Natural Studio',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 847,
      location: 'Lisboa, Chiado',
      distance: '800m',
      price: '25€',
      priceValue: 25,
      priceRange: '€€',
      specialties: ['Corte', 'Coloração', 'Tratamentos'],
      nextAvailable: '14:30',
      isOpen: true,
      verified: true,
      phone: '+351 21 123 4567'
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440002',
      name: 'Estética Moderna',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 623,
      location: 'Porto, Cedofeita',
      distance: '1.2km',
      price: '35€',
      priceValue: 35,
      priceRange: '€€€',
      specialties: ['Estética', 'Depilação', 'Tratamentos'],
      nextAvailable: '15:45',
      isOpen: true,
      verified: true,
      phone: '+351 22 456 7890'
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440003',
      name: 'Nails & Beauty Studio',
      image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 456,
      location: 'Braga, Centro',
      distance: '500m',
      price: '20€',
      priceValue: 20,
      priceRange: '€',
      specialties: ['Manicure', 'Pedicure', 'Nail Art'],
      nextAvailable: '16:15',
      isOpen: true,
      verified: true,
      phone: '+351 25 789 0123'
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440004',
      name: 'Barbearia Clássica',
      image: 'https://images.pexels.com/photos/3997961/pexels-photo-3997961.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 234,
      location: 'Coimbra, Centro',
      distance: '1.8km',
      price: '18€',
      priceValue: 18,
      priceRange: '€',
      specialties: ['Corte masculino', 'Barba', 'Barbear'],
      nextAvailable: '17:30',
      isOpen: true,
      verified: false,
      phone: '+351 23 901 2345'
    }
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [filters, setFilters] = useState({
    priceRange: '',
    rating: '',
    distance: '',
    services: [] as string[],
    availability: '',
    sortBy: 'rating'
  });
  const [filteredSalons, setFilteredSalons] = useState(mockSalons);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  const translations = {
    pt: {
      title: 'Encontre o seu salão',
      searchPlaceholder: 'Procurar salões, serviços...',
      locationPlaceholder: 'Lisboa, Porto, Coimbra...',
      searchButton: 'Pesquisar',
      results: 'resultados encontrados',
      bookNow: 'Reservar',
      viewProfile: 'Ver Perfil',
      from: 'A partir de',
      nextSlot: 'Próximo horário',
      call: 'Ligar',
      verified: 'Verificado',
      open: 'Aberto',
      closed: 'Fechado'
    },
    en: {
      title: 'Find your salon',
      searchPlaceholder: 'Search salons, services...',
      locationPlaceholder: 'Lisbon, Porto, Coimbra...',
      searchButton: 'Search',
      results: 'results found',
      bookNow: 'Book Now',
      viewProfile: 'View Profile',
      from: 'From',
      nextSlot: 'Next slot',
      call: 'Call',
      verified: 'Verified',
      open: 'Open',
      closed: 'Closed'
    }
  };

  const t = translations[language];

  // Fonction de filtrage
  const applyFilters = (newFilters: any) => {
    let filtered = [...mockSalons];

    // Filtre par recherche textuelle
    if (searchQuery) {
      filtered = filtered.filter(salon => 
        salon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        salon.specialties.some(specialty => 
          specialty.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    // Filtre par localisation
    if (location) {
      filtered = filtered.filter(salon => 
        salon.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Filtre par gamme de prix
    if (newFilters.priceRange) {
      const priceMap: { [key: string]: string } = {
        '€ - Económico': '€',
        '€€ - Médio': '€€',
        '€€€ - Premium': '€€€',
        '€ - Budget': '€',
        '€€ - Mid-range': '€€',
        '€€€ - Premium': '€€€'
      };
      const targetRange = priceMap[newFilters.priceRange];
      if (targetRange) {
        filtered = filtered.filter(salon => salon.priceRange === targetRange);
      }
    }

    // Filtre par note
    if (newFilters.rating) {
      const ratingValue = parseFloat(newFilters.rating.split('+')[0]);
      filtered = filtered.filter(salon => salon.rating >= ratingValue);
    }

    // Filtre par services
    if (newFilters.services && newFilters.services.length > 0) {
      filtered = filtered.filter(salon => 
        newFilters.services.some((service: string) => 
          salon.specialties.some(specialty => 
            specialty.toLowerCase().includes(service.toLowerCase())
          )
        )
      );
    }

    // Tri
    switch (newFilters.sortBy) {
      case 'rating':
      case 'avaliação':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price':
      case 'preço':
        filtered.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case 'popularity':
      case 'popularidade':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    setFilteredSalons(filtered);
  };

  // Appliquer les filtres quand la recherche change
  React.useEffect(() => {
    applyFilters(filters);
  }, [searchQuery, location]);

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const handleSearch = () => {
    applyFilters(filters);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">{t.title}</h1>
          
          {/* Search Bar */}
          <div className="max-w-4xl">
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button 
                  onClick={handleSearch}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
                >
                  {t.searchButton}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <SearchFilters language={language} onFiltersChange={handleFiltersChange} />

        {/* Results */}
        <div className="mt-8">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <p className="text-gray-600 font-medium">{filteredSalons.length} {t.results}</p>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  ☰
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  ⊞
                </button>
              </div>
            </div>
          </div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredSalons.map((salon) => (
              <div key={salon.id} className={`bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 ${
                viewMode === 'list' ? 'flex' : ''
              }`}>
                {viewMode === 'grid' ? (
                  <>
                    <div className="relative">
                      <img
                        src={salon.image}
                        alt={salon.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-3 left-3 flex space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          salon.isOpen 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {salon.isOpen ? t.open : t.closed}
                        </span>
                        {salon.verified && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            ✓ {t.verified}
                          </span>
                        )}
                      </div>
                      <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
                        <Heart className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{salon.name}</h3>
                      
                      <div className="flex items-center mb-2">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="ml-1 text-sm font-medium">{salon.rating}</span>
                        <span className="ml-2 text-sm text-gray-500">({salon.reviews})</span>
                      </div>

                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{salon.location} • {salon.distance}</span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {salon.specialties.slice(0, 2).map((specialty, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-lg font-semibold text-gray-900">
                          <span>{t.from} {salon.price}</span>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => onSalonClick(salon.id)}
                            className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors duration-200"
                          >
                            {t.bookNow}
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-32 h-32 flex-shrink-0">
                      <img
                        src={salon.image}
                        alt={salon.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{salon.name}</h3>
                          <div className="flex items-center mb-2">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="ml-1 text-sm font-medium">{salon.rating}</span>
                            <span className="ml-2 text-sm text-gray-500">({salon.reviews})</span>
                            {salon.verified && (
                              <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                ✓ {t.verified}
                              </span>
                            )}
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200">
                          <Heart className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{salon.location} • {salon.distance}</span>
                        <span className={`ml-4 px-2 py-1 rounded-full text-xs font-medium ${
                          salon.isOpen 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {salon.isOpen ? t.open : t.closed}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {salon.specialties.map((specialty, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-lg font-semibold text-gray-900">{t.from} {salon.price}</span>
                          <span className="text-sm text-gray-600 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {t.nextSlot}: {salon.nextAvailable}
                          </span>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors duration-200">
                            <Phone className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => onSalonClick(salon.id)}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-1"
                          >
                            <Calendar className="h-4 w-4" />
                            <span>{t.bookNow}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;