import React from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';

interface PricingSectionProps {
  language: 'pt' | 'en';
}

const PricingSection: React.FC<PricingSectionProps> = ({ language }) => {
  const translations = {
    pt: {
      title: 'Planos para Profissionais',
      subtitle: 'Escolha o plano ideal para o seu negócio de beleza',
      monthly: 'Mensal',
      yearly: 'Anual',
      save: 'Poupe 20%',
      startTrial: 'Começar Teste Grátis',
      choosePlan: 'Escolher Plano',
      mostPopular: 'Mais Popular',
      features: 'Funcionalidades',
      plans: {
        free: {
          name: 'Gratuito',
          price: '0€',
          description: 'Perfeito para começar',
          features: [
            'Até 50 reservas por mês',
            'Perfil básico do salão',
            'Calendário simples',
            'Suporte por email',
            'Funcionalidades limitadas'
          ]
        },
        pro: {
          name: 'Profissional',
          price: '29€',
          description: 'Para salões em crescimento',
          features: [
            'Reservas ilimitadas',
            'Perfil premium com fotos/vídeos',
            'Calendário avançado com múltiplos profissionais',
            'Estatísticas detalhadas',
            'Gestão de clientes',
            'Notificações SMS',
            'Suporte prioritário',
            'Sistema de avaliações'
          ]
        },
        premium: {
          name: 'Premium',
          price: '59€',
          description: 'Para redes de salões',
          features: [
            'Tudo do plano Profissional',
            'Múltiplas localizações',
            'API personalizada',
            'Relatórios avançados',
            'Marketing automatizado',
            'Integração com redes sociais',
            'Gestor de conta dedicado',
            'Destaque na pesquisa'
          ]
        }
      },
      testimonial: {
        text: 'Desde que uso a Planifica Pro, as minhas reservas aumentaram 40% e posso focar-me no que faço melhor: cuidar dos meus clientes.',
        author: 'Sofia Mendes',
        role: 'Proprietária, Beleza Natural Studio'
      }
    },
    en: {
      title: 'Plans for Professionals',
      subtitle: 'Choose the perfect plan for your beauty business',
      monthly: 'Monthly',
      yearly: 'Yearly',
      save: 'Save 20%',
      startTrial: 'Start Free Trial',
      choosePlan: 'Choose Plan',
      mostPopular: 'Most Popular',
      features: 'Features',
      plans: {
        free: {
          name: 'Free',
          price: '€0',
          description: 'Perfect to get started',
          features: [
            'Up to 50 bookings per month',
            'Basic salon profile',
            'Simple calendar',
            'Email support',
            'Limited features'
          ]
        },
        pro: {
          name: 'Professional',
          price: '€29',
          description: 'For growing salons',
          features: [
            'Unlimited bookings',
            'Premium profile with photos/videos',
            'Advanced calendar with multiple staff',
            'Detailed analytics',
            'Client management',
            'SMS notifications',
            'Priority support',
            'Review system'
          ]
        },
        premium: {
          name: 'Premium',
          price: '€59',
          description: 'For salon chains',
          features: [
            'Everything in Professional',
            'Multiple locations',
            'Custom API',
            'Advanced reporting',
            'Automated marketing',
            'Social media integration',
            'Dedicated account manager',
            'Featured in search'
          ]
        }
      },
      testimonial: {
        text: 'Since using Planifica Pro, my bookings increased by 40% and I can focus on what I do best: taking care of my clients.',
        author: 'Sofia Mendes',
        role: 'Owner, Beleza Natural Studio'
      }
    }
  };

  const t = translations[language];

  return (
    <section className="py-16 bg-gradient-to-br from-stone-50 to-amber-50/30" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="flex items-center justify-center mb-12">
          <div className="bg-white rounded-xl p-1 border border-stone-200">
            <div className="flex items-center">
              <button className="px-6 py-2 bg-amber-500 text-white rounded-lg font-medium">
                {t.monthly}
              </button>
              <button className="px-6 py-2 text-stone-600 hover:text-stone-900 font-medium">
                {t.yearly}
              </button>
              <span className="ml-2 bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">
                {t.save}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Free Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-200">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-stone-900 mb-2">
                {t.plans.free.name}
              </h3>
              <div className="text-3xl font-bold text-stone-900 mb-2">
                {t.plans.free.price}
                <span className="text-lg font-normal text-stone-500">/mês</span>
              </div>
              <p className="text-stone-600">{t.plans.free.description}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {t.plans.free.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-stone-600">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-3 px-4 border border-stone-300 text-stone-700 rounded-xl hover:border-amber-500 hover:text-amber-600 transition-colors duration-200">
              {t.startTrial}
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-amber-200 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                <Star className="h-4 w-4 mr-1" />
                {t.mostPopular}
              </span>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-stone-900 mb-2">
                {t.plans.pro.name}
              </h3>
              <div className="text-3xl font-bold text-stone-900 mb-2">
                {t.plans.pro.price}
                <span className="text-lg font-normal text-stone-500">/mês</span>
              </div>
              <p className="text-stone-600">{t.plans.pro.description}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {t.plans.pro.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-stone-600">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
              {t.choosePlan}
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-200">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-2">
                <Crown className="h-6 w-6 text-amber-500 mr-2" />
                <h3 className="text-xl font-semibold text-stone-900">
                  {t.plans.premium.name}
                </h3>
              </div>
              <div className="text-3xl font-bold text-stone-900 mb-2">
                {t.plans.premium.price}
                <span className="text-lg font-normal text-stone-500">/mês</span>
              </div>
              <p className="text-stone-600">{t.plans.premium.description}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {t.plans.premium.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-stone-600">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-3 px-4 border border-stone-300 text-stone-700 rounded-xl hover:border-amber-500 hover:text-amber-600 transition-colors duration-200">
              {t.choosePlan}
            </button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-xl text-stone-700 italic mb-6">
              "{t.testimonial.text}"
            </blockquote>
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-emerald-100 rounded-full mr-4"></div>
              <div>
                <div className="font-semibold text-stone-900">{t.testimonial.author}</div>
                <div className="text-stone-600">{t.testimonial.role}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;