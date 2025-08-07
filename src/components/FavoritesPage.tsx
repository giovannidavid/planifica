import React, { useState } from 'react';
import { Heart, Star, MapPin, Euro, Trash2 } from 'lucide-react';

interface FavoritesPageProps {
  language: 'pt' | 'en';
  onSalonClick: (salonId: string) => void;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ language, onSalonClick }) => {
  const [favorites, setFavorites] = useState([
    {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Beleza Natural Studio',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 124,
      location: 'Lisboa, Chiado',
      category: 'Cabeleireiro',
      price: '25€',
      addedDate: '2025-01-15'
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440002',
      name: 'Spa Serenity',
      image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 67,
      location: 'Coimbra, Centro',
      category: 'Spa',
      price: '45€',
      addedDate: '2025-01-10'
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440003',
      name: 'Nails & Beauty Braga',
      image: 'https://images.pexels.com/photos/3997961/pexels-photo-3997961.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 156,
      location: 'Braga, Centro',
      category: 'Manicure',
      price: '20€',
      addedDate: '2025-01-08'
    }
  ]);

  const translations = {
    pt: {
      title: 'Meus Favoritos',
      subtitle: 'Salões que guardou para mais tarde',
      noFavorites: 'Ainda não tem favoritos',
      noFavoritesDesc: 'Comece a explorar salões e adicione os seus favoritos aqui',
      exploreSalons: 'Explorar Salões',
      bookNow: 'Reservar',
      viewProfile: 'Ver Perfil',
      removeFavorite: 'Remover dos Favoritos',
      addedOn: 'Adicionado em',
      from: 'A partir de',
      reviews: 'avaliações'
    },
    en: {
      title: 'My Favorites',
      subtitle: 'Salons you saved for later',
      noFavorites: 'No favorites yet',
      noFavoritesDesc: 'Start exploring salons and add your favorites here',
      exploreSalons: 'Explore Salons',
      bookNow: 'Book Now',
      viewProfile: 'View Profile',
      removeFavorite: 'Remove from Favorites',
      addedOn: 'Added on',
      from: 'From',
      reviews: 'reviews'
    }
  };

  const t = translations[language];

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-900 mb-2">{t.title}</h1>
          <p className="text-stone-600">{t.subtitle}</p>
        </div>

        {/* Content */}
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-12 w-12 text-stone-400" />
            </div>
            <h2 className="text-xl font-semibold text-stone-900 mb-2">{t.noFavorites}</h2>
            <p className="text-stone-600 mb-8">{t.noFavoritesDesc}</p>
            <button 
              onClick={() => window.history.back()}
              className="bg-stone-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-stone-800 transition-colors duration-200"
            >
              {t.exploreSalons}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((salon) => (
              <div key={salon.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <img
                    src={salon.image}
                    alt={salon.name}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    onClick={() => removeFavorite(salon.id)}
                    className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">{salon.name}</h3>
                  
                  <div className="flex items-center mb-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium">{salon.rating}</span>
                    <span className="ml-2 text-sm text-stone-500">({salon.reviews} {t.reviews})</span>
                  </div>

                  <div className="flex items-center text-sm text-stone-600 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{salon.location}</span>
                  </div>

                  <div className="mb-3">
                    <span className="inline-block px-2 py-1 bg-stone-100 text-stone-600 text-xs rounded-full">
                      {salon.category}
                    </span>
                  </div>

                  <div className="text-xs text-stone-500 mb-4">
                    {t.addedOn} {salon.addedDate}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-lg font-semibold text-stone-900">
                      <Euro className="h-4 w-4 mr-1" />
                      <span>{t.from} {salon.price}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => onSalonClick(salon.id)}
                        className="px-3 py-1 bg-stone-900 text-white rounded-lg text-sm hover:bg-stone-800 transition-colors duration-200"
                      >
                        {t.bookNow}
                      </button>
                      <button 
                        onClick={() => onSalonClick(salon.id)}
                        className="px-3 py-1 border border-stone-300 text-stone-700 rounded-lg text-sm hover:bg-stone-50 transition-colors duration-200"
                      >
                        {t.viewProfile}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;