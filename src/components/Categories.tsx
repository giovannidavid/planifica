import React, { memo } from 'react';
import { Scissors, User, Sparkles, Flower, Heart, Crown, Clock, Star } from 'lucide-react';

interface CategoriesProps {
  language: 'pt' | 'en';
  onCategoryClick?: (category: string) => void;
}

const Categories: React.FC<CategoriesProps> = memo(({ language, onCategoryClick }) => {
  const translations = {
    pt: {
      title: 'Os Nossos Serviços',
      subtitle: 'Descubra todos os nossos serviços de beleza e bem-estar',
      categories: [
        { 
          name: 'Cabeleireiro', 
          description: 'Corte, coloração, tratamentos', 
          count: '2.847 salões',
          avgPrice: 'A partir de 25€',
          avgDuration: '45 min',
          rating: 4.8
        },
        { 
          name: 'Estética', 
          description: 'Tratamentos faciais, depilação', 
          count: '1.523 institutos',
          avgPrice: 'A partir de 35€',
          avgDuration: '60 min',
          rating: 4.9
        },
        { 
          name: 'Manicure', 
          description: 'Verniz, nail art', 
          count: '892 salões',
          avgPrice: 'A partir de 20€',
          avgDuration: '30 min',
          rating: 4.7
        },
        { 
          name: 'Massagem', 
          description: 'Relaxamento, bem-estar', 
          count: '654 spas',
          avgPrice: 'A partir de 45€',
          avgDuration: '60 min',
          rating: 4.8
        },
        { 
          name: 'Barbeiro', 
          description: 'Corte masculino, barba', 
          count: '423 barbearias',
          avgPrice: 'A partir de 18€',
          avgDuration: '30 min',
          rating: 4.9
        },
        { 
          name: 'Sobrancelhas', 
          description: 'Depilação, coloração', 
          count: '756 especialistas',
          avgPrice: 'A partir de 15€',
          avgDuration: '20 min',
          rating: 4.8
        }
      ]
    },
    en: {
      title: 'Our Services',
      subtitle: 'Discover all our beauty and wellness services',
      categories: [
        { 
          name: 'Hair Salon', 
          description: 'Cut, color, treatments', 
          count: '2,847 salons',
          avgPrice: 'From €25',
          avgDuration: '45 min',
          rating: 4.8
        },
        { 
          name: 'Aesthetics', 
          description: 'Facial care, hair removal', 
          count: '1,523 institutes',
          avgPrice: 'From €35',
          avgDuration: '60 min',
          rating: 4.9
        },
        { 
          name: 'Manicure', 
          description: 'Polish, nail art', 
          count: '892 salons',
          avgPrice: 'From €20',
          avgDuration: '30 min',
          rating: 4.7
        },
        { 
          name: 'Massage', 
          description: 'Relaxation, wellness', 
          count: '654 spas',
          avgPrice: 'From €45',
          avgDuration: '60 min',
          rating: 4.8
        },
        { 
          name: 'Barber', 
          description: 'Men\'s cut, beard', 
          count: '423 barbers',
          avgPrice: 'From €18',
          avgDuration: '30 min',
          rating: 4.9
        },
        { 
          name: 'Eyebrows', 
          description: 'Shaping, coloring', 
          count: '756 specialists',
          avgPrice: 'From €15',
          avgDuration: '20 min',
          rating: 4.8
        }
      ]
    }
  };

  const t = translations[language];

  const icons = [Scissors, User, Sparkles, Flower, Heart, Crown];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.categories.map((category, index) => {
            const IconComponent = icons[index];
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all duration-300 cursor-pointer group"
                onClick={() => onCategoryClick?.(category.name)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors duration-300">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{category.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {category.description}
                </p>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>{category.count}</span>
                    <span className="font-medium text-gray-900">{category.avgPrice}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{category.avgDuration}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="text-blue-600 font-medium text-sm group-hover:text-blue-700">
                    {language === 'pt' ? 'Ver disponibilidades →' : 'View availability →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default Categories;