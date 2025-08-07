import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialsProps {
  language: 'pt' | 'en';
}

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const translations = {
    pt: {
      title: 'O Que Dizem os Nossos Clientes',
      subtitle: 'Experiências reais de quem já usou a Planifica',
      testimonials: [
        {
          name: 'Maria Silva',
          location: 'Lisboa',
          text: 'Excelente plataforma! Consegui encontrar um salão fantástico perto de casa e reservar online. Muito prático e fácil de usar.',
          rating: 5,
          service: 'Corte e Coloração'
        },
        {
          name: 'João Costa',
          location: 'Porto',
          text: 'Uso a Planifica há 6 meses. A qualidade dos salões é sempre excelente e o processo de reserva é muito simples.',
          rating: 5,
          service: 'Barbearia'
        },
        {
          name: 'Ana Rodrigues',
          location: 'Coimbra',
          text: 'Adoro poder ver as avaliações e fotos antes de escolher. Já experimentei 3 salões diferentes, todos fantásticos!',
          rating: 5,
          service: 'Spa e Estética'
        }
      ]
    },
    en: {
      title: 'What Our Clients Say',
      subtitle: 'Real experiences from those who have used Planifica',
      testimonials: [
        {
          name: 'Maria Silva',
          location: 'Lisbon',
          text: 'Excellent platform! I found a fantastic salon near home and booked online. Very practical and easy to use.',
          rating: 5,
          service: 'Cut and Coloring'
        },
        {
          name: 'João Costa',
          location: 'Porto',
          text: 'I\'ve been using Planifica for 6 months. The quality of salons is always excellent and the booking process is very simple.',
          rating: 5,
          service: 'Barbershop'
        },
        {
          name: 'Ana Rodrigues',
          location: 'Coimbra',
          text: 'I love being able to see reviews and photos before choosing. I\'ve tried 3 different salons, all fantastic!',
          rating: 5,
          service: 'Spa and Aesthetics'
        }
      ]
    }
  };

  const t = translations[language];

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-stone-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-stone-100 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-stone-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-stone-500">
                      {testimonial.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-amber-600 font-medium">
                      {testimonial.service}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;