import React, { memo } from 'react';
import { Users, Calendar, Award, MapPin } from 'lucide-react';

interface StatsProps {
  language: 'pt' | 'en';
}

const Stats: React.FC<StatsProps> = memo(({ language }) => {
  const translations = {
    pt: {
      title: 'Planifica em Números',
      subtitle: 'A plataforma de beleza mais confiável de Portugal',
      stats: [
        { label: 'Salões Parceiros', value: '500+', description: 'Em todo Portugal' },
        { label: 'Reservas por Mês', value: '10K+', description: 'E crescendo' },
        { label: 'Avaliação Média', value: '4.8', description: 'De 5 estrelas' },
        { label: 'Cidades', value: '25+', description: 'Norte a Sul' }
      ]
    },
    en: {
      title: 'Planifica in Numbers',
      subtitle: 'Portugal\'s most trusted beauty platform',
      stats: [
        { label: 'Partner Salons', value: '500+', description: 'Across Portugal' },
        { label: 'Monthly Bookings', value: '10K+', description: 'And growing' },
        { label: 'Average Rating', value: '4.8', description: 'Out of 5 stars' },
        { label: 'Cities', value: '25+', description: 'North to South' }
      ]
    }
  };

  const t = translations[language];
  const icons = [Users, Calendar, Award, MapPin];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.stats.map((stat, index) => {
            const IconComponent = icons[index];
            return (
              <div
                key={index}
                className="text-center bg-white rounded-2xl p-8 shadow-sm border border-stone-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-stone-100 rounded-2xl mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-stone-700" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-stone-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-stone-500">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default Stats;