import React, { memo } from 'react';
import { useState } from 'react';
import { Star, MapPin, Clock, Heart, Euro, Calendar, Phone } from 'lucide-react';

interface FeaturedSalonsProps {
  language: 'pt' | 'en';
  onSalonClick?: (salonId: string) => void;
}

const FeaturedSalons: React.FC<FeaturedSalonsProps> = memo(({ language, onSalonClick }) => {
  const translations = {
    pt: {
      title: 'Salões populares perto de si',
      subtitle: 'Os mais bem avaliados na sua região',
      bookNow: 'Reservar',
      viewProfile: 'Ver perfil',
      closed: 'Fechado',
      open: 'Aberto',
      from: 'A partir de',
      nextSlot: 'Próximo horário',
      call: 'Ligar'
    },
    en: {
      title: 'Popular salons near you',
      subtitle: 'Top-rated in your area',
      bookNow: 'Book Now',
      viewProfile: 'View Profile',
      closed: 'Closed',
      open: 'Open',
      from: 'From',
      nextSlot: 'Next slot',
      call: 'Call'
    }
  };

  const t = translations[language];

  const featuredSalons = [
    {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Beleza Natural Studio',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 847,
      location: 'Lisboa, Chiado',
      distance: '800m',
      price: '25€',
      isOpen: true,
      specialties: ['Corte', 'Coloração', 'Tratamentos'],
      nextAvailable: '14:30',
      phone: '+351 21 123 4567',
      verified: true
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440002',
      name: 'Estética Moderna',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 623,
      location: 'Porto, Cedofeita',
      distance: '1.2km',
      price: '35€',
      isOpen: true,
      specialties: ['Estética', 'Depilação', 'Tratamentos'],
      nextAvailable: '15:45',
      phone: '+351 22 456 7890',
      verified: true
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440003',
      name: 'Nails & Beauty Studio',
      image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      rating: 4.9,
      reviews: 456,
      location: 'Braga, Centro',
      distance: '500m',
      price: '20€',
      isOpen: true,
      specialties: ['Manicure', 'Pedicure', 'Nail Art'],
      nextAvailable: '16:15',
      phone: '+351 25 789 0123',
      verified: true
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440004',
      name: 'Barbearia Moderna',
      image: 'https://images.pexels.com/photos/3997961/pexels-photo-3997961.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      rating: 4.8,
      reviews: 234,
      location: 'Coimbra, Centro',
      distance: '1.8km',
      price: '18€',
      isOpen: true,
      specialties: ['Corte masculino', 'Barba', 'Barbear'],
      nextAvailable: '17:30',
      phone: '+351 23 901 2345',
      verified: false
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSalons.map((salon) => (
            <div
              key={salon.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={salon.image}
                  alt={salon.name}
                  className="w-full h-40 object-cover"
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
                      ✓ {language === 'pt' ? 'Verificado' : 'Verified'}
                    </span>
                  )}
                </div>
                <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
                  <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
                </button>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center text-gray-700">
                        <Clock className="h-3 w-3 mr-1" />
                        {t.nextSlot}: {salon.nextAvailable}
                      </span>
                      <span className="font-semibold text-gray-900">{t.from} {salon.price}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                  {salon.name}
                </h3>

                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{salon.rating}</span>
                  </div>
                  <span className="ml-2 text-sm text-gray-500">({salon.reviews})</span>
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{salon.location}</span>
                  <span className="ml-auto text-gray-500">{salon.distance}</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {salon.specialties.slice(0, 2).map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                  {salon.specialties.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{salon.specialties.length - 2}
                    </span>
                  )}
                </div>

                <div className="flex space-x-2 mb-3">
                  <button 
                    onClick={() => onSalonClick?.(salon.id)}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 flex items-center justify-center space-x-1"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>{t.bookNow}</span>
                  </button>
                  <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:text-gray-900 transition-colors duration-200">
                    <Phone className="h-4 w-4" />
                  </button>
                </div>
                
                <button 
                  onClick={() => onSalonClick?.(salon.id)}
                  className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  {t.viewProfile}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default FeaturedSalons;