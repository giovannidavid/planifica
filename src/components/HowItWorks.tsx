import React from 'react';
import { Search, Calendar, CheckCircle } from 'lucide-react';

interface HowItWorksProps {
  language: 'pt' | 'en';
}

const HowItWorks: React.FC<HowItWorksProps> = ({ language }) => {
  const translations = {
    pt: {
      title: 'Como Funciona',
      subtitle: 'Reserve o seu tratamento de beleza em 3 passos simples',
      steps: [
        {
          title: 'Procurar',
          description: 'Encontre salões próximos de si com base na localização, serviço e avaliações'
        },
        {
          title: 'Reservar',
          description: 'Escolha o horário perfeito e reserve instantaneamente online'
        },
        {
          title: 'Desfrutar',
          description: 'Compareça no salão e desfrute do seu tratamento de beleza'
        }
      ]
    },
    en: {
      title: 'How It Works',
      subtitle: 'Book your beauty treatment in 3 simple steps',
      steps: [
        {
          title: 'Search',
          description: 'Find nearby salons based on location, service, and reviews'
        },
        {
          title: 'Book',
          description: 'Choose the perfect time slot and book instantly online'
        },
        {
          title: 'Enjoy',
          description: 'Show up at the salon and enjoy your beauty treatment'
        }
      ]
    }
  };

  const t = translations[language];
  const icons = [Search, Calendar, CheckCircle];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.map((step, index) => {
            const IconComponent = icons[index];
            return (
              <div key={index} className="text-center relative">
                {index < t.steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-stone-200 z-0"></div>
                )}
                
                <div className="relative z-10">
                  <div className="flex items-center justify-center w-16 h-16 bg-stone-900 rounded-full mx-auto mb-6 shadow-lg">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                    <h3 className="text-xl font-semibold text-stone-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;