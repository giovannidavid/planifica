import React, { useState } from 'react';
import { Calendar, Heart, User, Settings, Clock, Star, MapPin, CreditCard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface UserDashboardProps {
  language: 'pt' | 'en';
}

const UserDashboard: React.FC<UserDashboardProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('appointments');
  const { user, profile } = useAuth();

  const translations = {
    pt: {
      dashboard: 'Meu Painel',
      appointments: 'Consultas',
      favorites: 'Favoritos',
      profile: 'Perfil',
      settings: 'Definições',
      upcoming: 'Próximas',
      past: 'Anteriores',
      cancelled: 'Canceladas',
      noAppointments: 'Não tem consultas agendadas',
      bookNow: 'Reservar Agora',
      reschedule: 'Reagendar',
      cancel: 'Cancelar',
      review: 'Avaliar',
      viewSalon: 'Ver Salão',
      removeFavorite: 'Remover dos Favoritos',
      personalInfo: 'Informações Pessoais',
      notifications: 'Notificações',
      language: 'Idioma',
      privacy: 'Privacidade',
      paymentMethods: 'Métodos de Pagamento',
      addPaymentMethod: 'Adicionar Método',
      save: 'Guardar',
      name: 'Nome',
      email: 'Email',
      phone: 'Telefone',
      location: 'Localização',
      emailNotifications: 'Notificações por Email',
      pushNotifications: 'Notificações Push',
      marketingEmails: 'Emails de Marketing'
    },
    en: {
      dashboard: 'My Dashboard',
      appointments: 'Appointments',
      favorites: 'Favorites',
      profile: 'Profile',
      settings: 'Settings',
      upcoming: 'Upcoming',
      past: 'Past',
      cancelled: 'Cancelled',
      noAppointments: 'No appointments scheduled',
      bookNow: 'Book Now',
      reschedule: 'Reschedule',
      cancel: 'Cancel',
      review: 'Review',
      viewSalon: 'View Salon',
      removeFavorite: 'Remove from Favorites',
      personalInfo: 'Personal Information',
      notifications: 'Notifications',
      language: 'Language',
      privacy: 'Privacy',
      paymentMethods: 'Payment Methods',
      addPaymentMethod: 'Add Method',
      save: 'Save',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      emailNotifications: 'Email Notifications',
      pushNotifications: 'Push Notifications',
      marketingEmails: 'Marketing Emails'
    }
  };

  const t = translations[language];

  const tabs = [
    { id: 'appointments', label: t.appointments, icon: Calendar },
    { id: 'favorites', label: t.favorites, icon: Heart },
    { id: 'profile', label: t.profile, icon: User },
    { id: 'settings', label: t.settings, icon: Settings }
  ];

  const mockAppointments = [
    {
      id: '1',
      salonName: 'Beleza Natural Studio',
      service: 'Corte e Coloração',
      date: '2025-01-20',
      time: '14:30',
      status: 'confirmed',
      price: 45,
      address: 'Lisboa, Chiado'
    },
    {
      id: '2',
      salonName: 'Porto Hair Lounge',
      service: 'Corte Moderno',
      date: '2025-01-15',
      time: '16:00',
      status: 'completed',
      price: 30,
      address: 'Porto, Cedofeita'
    }
  ];

  const mockFavorites = [
    {
      id: '1',
      name: 'Beleza Natural Studio',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 4.9,
      location: 'Lisboa, Chiado',
      category: 'Cabeleireiro'
    },
    {
      id: '2',
      name: 'Spa Serenity',
      image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 4.7,
      location: 'Coimbra, Centro',
      category: 'Spa'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="h-10 w-10 text-amber-600" />
              </div>
              <h2 className="text-xl font-semibold text-stone-900">{profile?.name || user?.email || 'Utilisateur'}</h2>
              <p className="text-stone-600">{user?.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {profile?.role === 'professional' ? 'Compte Professionnel' : 'Compte Client'}
              </span>
            </div>

            <nav className="space-y-2">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100">
            <div className="p-6 border-b border-stone-200">
              <h1 className="text-2xl font-bold text-stone-900">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </h1>
            </div>

            <div className="p-6">
              {/* Appointments Tab */}
              {activeTab === 'appointments' && (
                <div>
                  <div className="flex space-x-4 mb-6">
                    <button className="px-4 py-2 bg-amber-500 text-white rounded-lg">
                      {t.upcoming}
                    </button>
                    <button className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg">
                      {t.past}
                    </button>
                    <button className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg">
                      {t.cancelled}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {mockAppointments.map((appointment) => (
                      <div key={appointment.id} className="border border-stone-200 rounded-xl p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-stone-900 mb-2">
                              {appointment.salonName}
                            </h3>
                            <p className="text-stone-600 mb-2">{appointment.service}</p>
                            <div className="flex items-center space-x-4 text-sm text-stone-500">
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                <span>{appointment.date}</span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                <span>{appointment.time}</span>
                              </div>
                              <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" />
                                <span>{appointment.address}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold text-stone-900 mb-2">
                              €{appointment.price}
                            </div>
                            <div className="flex space-x-2">
                              {appointment.status === 'confirmed' ? (
                                <>
                                  <button className="px-3 py-1 text-sm border border-stone-300 rounded-lg hover:bg-stone-50">
                                    {t.reschedule}
                                  </button>
                                  <button className="px-3 py-1 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-50">
                                    {t.cancel}
                                  </button>
                                </>
                              ) : (
                                <button className="px-3 py-1 text-sm bg-amber-500 text-white rounded-lg hover:bg-amber-600">
                                  {t.review}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Favorites Tab */}
              {activeTab === 'favorites' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockFavorites.map((salon) => (
                    <div key={salon.id} className="border border-stone-200 rounded-xl overflow-hidden">
                      <img
                        src={salon.image}
                        alt={salon.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold text-stone-900 mb-2">{salon.name}</h3>
                        <div className="flex items-center mb-2">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="ml-1 text-sm">{salon.rating}</span>
                        </div>
                        <p className="text-sm text-stone-600 mb-2">{salon.location}</p>
                        <span className="inline-block px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full mb-4">
                          {salon.category}
                        </span>
                        <div className="flex space-x-2">
                          <button className="flex-1 bg-amber-500 text-white py-2 px-4 rounded-lg text-sm hover:bg-amber-600">
                            {t.viewSalon}
                          </button>
                          <button className="px-4 py-2 border border-stone-300 rounded-lg text-sm hover:bg-stone-50">
                            <Heart className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="max-w-2xl">
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        {t.name}
                      </label>
                      <input
                        type="text"
                        defaultValue={profile?.name || ''}
                        className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        {t.email}
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email || ''}
                        className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        {t.phone}
                      </label>
                      <input
                        type="tel"
                        defaultValue={profile?.phone || ''}
                        className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        {t.location}
                      </label>
                      <input
                        type="text"
                        placeholder="Lisboa, Portugal"
                        className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                    >
                      {t.save}
                    </button>
                  </form>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="max-w-2xl space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t.notifications}</h3>
                    <div className="space-y-4">
                      <label className="flex items-center justify-between">
                        <span>{t.emailNotifications}</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span>{t.pushNotifications}</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span>{t.marketingEmails}</span>
                        <input type="checkbox" className="rounded" />
                      </label>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t.language}</h3>
                    <select className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                      <option value="pt">Português</option>
                      <option value="en">English</option>
                    </select>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t.paymentMethods}</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-stone-200 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="h-5 w-5 text-stone-400" />
                          <span>**** **** **** 1234</span>
                        </div>
                        <button className="text-red-600 hover:text-red-700">Remover</button>
                      </div>
                      <button className="w-full p-4 border-2 border-dashed border-stone-300 rounded-xl text-stone-600 hover:border-amber-300 hover:text-amber-600 transition-colors duration-200">
                        {t.addPaymentMethod}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;