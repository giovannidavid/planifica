import React, { useState } from 'react';
import { Star, MapPin, Phone, Globe, Clock, Heart, Share2, Camera, Play } from 'lucide-react';
import { Salon } from '../types';
import BookingModal from './BookingModal';
import ReviewSystem from './ReviewSystem';

interface SalonProfileProps {
  salon: Salon;
  language: 'pt' | 'en';
}

const SalonProfile: React.FC<SalonProfileProps> = ({ salon, language }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const translations = {
    pt: {
      bookNow: 'Reservar Agora',
      overview: 'Visão Geral',
      services: 'Serviços',
      team: 'Equipa',
      reviews: 'Avaliações',
      photos: 'Fotos',
      about: 'Sobre',
      amenities: 'Comodidades',
      openingHours: 'Horários',
      contact: 'Contacto',
      location: 'Localização',
      verified: 'Verificado',
      premium: 'Premium',
      languages: 'Idiomas',
      priceRange: 'Preços',
      from: 'A partir de',
      duration: 'Duração',
      minutes: 'min',
      showAll: 'Ver Todos',
      writeReview: 'Escrever Avaliação',
      helpful: 'Útil',
      share: 'Partilhar',
      favorite: 'Favorito',
      getDirections: 'Como Chegar',
      callNow: 'Ligar Agora',
      website: 'Website'
    },
    en: {
      bookNow: 'Book Now',
      overview: 'Overview',
      services: 'Services',
      team: 'Team',
      reviews: 'Reviews',
      photos: 'Photos',
      about: 'About',
      amenities: 'Amenities',
      openingHours: 'Opening Hours',
      contact: 'Contact',
      location: 'Location',
      verified: 'Verified',
      premium: 'Premium',
      languages: 'Languages',
      priceRange: 'Price Range',
      from: 'From',
      duration: 'Duration',
      minutes: 'min',
      showAll: 'Show All',
      writeReview: 'Write Review',
      helpful: 'Helpful',
      share: 'Share',
      favorite: 'Favorite',
      getDirections: 'Get Directions',
      callNow: 'Call Now',
      website: 'Website'
    }
  };

  const t = translations[language];

  const tabs = [
    { id: 'overview', label: t.overview },
    { id: 'services', label: t.services },
    { id: 'team', label: t.team },
    { id: 'reviews', label: t.reviews },
    { id: 'photos', label: t.photos }
  ];

  const mockReviews = [
    {
      id: '1',
      userName: 'Maria Silva',
      rating: 5,
      comment: 'Excelente serviço! A equipa é muito profissional e o ambiente é relaxante.',
      date: '2025-01-10',
      helpful: 12
    },
    {
      id: '2',
      userName: 'João Costa',
      rating: 4,
      comment: 'Muito bom corte de cabelo. Recomendo!',
      date: '2025-01-08',
      helpful: 8
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden mb-8">
        {/* Image Gallery */}
        <div className="relative h-96">
          <img
            src={salon.images[selectedImage]}
            alt={salon.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex space-x-2">
            {salon.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-3 h-3 rounded-full ${
                  selectedImage === index ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
          <div className="absolute top-4 right-4 flex space-x-2">
            <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
              <Heart className="h-5 w-5 text-stone-600" />
            </button>
            <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
              <Share2 className="h-5 w-5 text-stone-600" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-3xl font-bold text-stone-900">{salon.name}</h1>
                {salon.isVerified && (
                  <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">
                    {t.verified}
                  </span>
                )}
                {salon.isPremium && (
                  <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                    {t.premium}
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="ml-1 font-medium">{salon.rating}</span>
                  <span className="ml-1 text-stone-500">({salon.reviewCount} avaliações)</span>
                </div>
                <div className="flex items-center text-stone-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{salon.location.address}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {salon.categories.map((category, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <p className="text-stone-600 mb-4">{salon.description}</p>
            </div>

            <div className="lg:ml-8 lg:w-80">
              <div className="bg-stone-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-stone-600">{t.priceRange}:</span>
                  <span className="font-semibold">{salon.priceRange}</span>
                </div>
                
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="w-full bg-gradient-to-r from-amber-500 to-emerald-500 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 mb-3"
                >
                  {t.bookNow}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center space-x-2 py-2 px-3 border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors duration-200">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{t.callNow}</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 py-2 px-3 border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors duration-200">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{t.getDirections}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100">
        <div className="border-b border-stone-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-amber-500 text-amber-600'
                    : 'border-transparent text-stone-500 hover:text-stone-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">{t.about}</h3>
                <p className="text-stone-600 leading-relaxed">{salon.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">{t.amenities}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {salon.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                      <span className="text-stone-600">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">{t.languages}</h3>
                <div className="flex flex-wrap gap-2">
                  {salon.languages.map((lang, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="space-y-4">
              {salon.services.map((service) => (
                <div key={service.id} className="p-4 border border-stone-200 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-stone-900">{service.name}</h4>
                      <p className="text-sm text-stone-600 mt-1">{service.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-stone-500">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {service.duration} {t.minutes}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-stone-900">€{service.price}</div>
                      <button
                        onClick={() => setIsBookingOpen(true)}
                        className="mt-2 px-4 py-1 bg-amber-500 text-white rounded-lg text-sm hover:bg-amber-600 transition-colors duration-200"
                      >
                        {t.bookNow}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salon.staff.map((member) => (
                <div key={member.id} className="text-center">
                  <div className="w-24 h-24 bg-stone-200 rounded-full mx-auto mb-4"></div>
                  <h4 className="font-medium text-stone-900">{member.name}</h4>
                  <div className="flex items-center justify-center mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm">{member.rating}</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-1 mt-2">
                    {member.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-stone-100 text-stone-600 rounded-full text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <ReviewSystem salonId={salon.id} language={language} />
          )}

          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {salon.images.map((image, index) => (
                <div key={index} className="relative aspect-square">
                  <img
                    src={image}
                    alt={`${salon.name} ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        salon={salon}
        language={language}
      />
    </div>
  );
};

export default SalonProfile;