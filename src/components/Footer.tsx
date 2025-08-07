import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  language: 'pt' | 'en';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const translations = {
    pt: {
      tagline: 'A sua plataforma de beleza de confiança em Portugal',
      quickLinks: 'Links Rápidos',
      forClients: 'Para Clientes',
      forProfessionals: 'Para Profissionais',
      support: 'Apoio',
      legal: 'Legal',
      contact: 'Contacto',
      followUs: 'Siga-nos',
      copyright: '© 2025 Planifica. Todos os direitos reservados.',
      links: {
        search: 'Procurar Salões',
        categories: 'Categorias',
        howItWorks: 'Como Funciona',
        mobile: 'App Mobile',
        joinUs: 'Junte-se a Nós',
        dashboard: 'Dashboard Pro',
        pricing: 'Preços',
        resources: 'Recursos',
        help: 'Centro de Ajuda',
        faq: 'FAQ',
        contact: 'Contactar',
        chat: 'Chat ao Vivo',
        privacy: 'Privacidade',
        terms: 'Termos de Uso',
        cookies: 'Cookies'
      }
    },
    en: {
      tagline: 'Your trusted beauty platform in Portugal',
      quickLinks: 'Quick Links',
      forClients: 'For Clients',
      forProfessionals: 'For Professionals',
      support: 'Support',
      legal: 'Legal',
      contact: 'Contact',
      followUs: 'Follow Us',
      copyright: '© 2025 Planifica. All rights reserved.',
      links: {
        search: 'Search Salons',
        categories: 'Categories',
        howItWorks: 'How It Works',
        mobile: 'Mobile App',
        joinUs: 'Join Us',
        dashboard: 'Pro Dashboard',
        pricing: 'Pricing',
        resources: 'Resources',
        help: 'Help Center',
        faq: 'FAQ',
        contact: 'Contact',
        chat: 'Live Chat',
        privacy: 'Privacy',
        terms: 'Terms of Use',
        cookies: 'Cookies'
      }
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">
              Planifica
            </h2>
            <p className="text-stone-300 mb-6 max-w-md">
              {t.tagline}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-white transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-white transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-white transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.forClients}</h3>
            <ul className="space-y-2">
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.search}</button></li>
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.categories}</button></li>
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.howItWorks}</button></li>
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.mobile}</button></li>
            </ul>
          </div>

          {/* For Professionals */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.forProfessionals}</h3>
            <ul className="space-y-2">
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.joinUs}</button></li>
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.dashboard}</button></li>
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.pricing}</button></li>
              <li><button onClick={() => window.scrollTo(0, 0)} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.resources}</button></li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.support}</h3>
            <ul className="space-y-2 mb-6">
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.help}</button></li>
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.faq}</button></li>
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.contact}</button></li>
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200">{t.links.chat}</button></li>
            </ul>
            
            <h4 className="text-sm font-semibold mb-2">{t.legal}</h4>
            <ul className="space-y-2">
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200 text-sm">{t.links.privacy}</button></li>
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200 text-sm">{t.links.terms}</button></li>
              <li><button onClick={() => alert(language === 'pt' ? 'Funcionalidade em desenvolvimento' : 'Feature in development')} className="text-stone-300 hover:text-white transition-colors duration-200 text-sm">{t.links.cookies}</button></li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-stone-800 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-white mr-3" />
              <span className="text-stone-300">hello@planifica.pt</span>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-white mr-3" />
              <span className="text-stone-300">+351 21 000 0000</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-white mr-3" />
              <span className="text-stone-300">Lisboa, Portugal</span>
            </div>
          </div>
          
          <div className="text-center text-stone-400 text-sm">
            {t.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;