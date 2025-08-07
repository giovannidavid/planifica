import React, { useState } from 'react';
import { BarChart3, Calendar, Users, Settings, Star, TrendingUp, Clock, Euro, CreditCard, Zap, Crown, PieChart } from 'lucide-react';
import CalendarManagement from './CalendarManagement';
import AnalyticsDashboard from './AnalyticsDashboard';

interface ProfessionalDashboardProps {
  language: 'pt' | 'en';
}

const ProfessionalDashboard: React.FC<ProfessionalDashboardProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const translations = {
    pt: {
      dashboard: 'Dashboard Profissional',
      overview: 'Visão Geral',
      bookings: 'Reservas',
      clients: 'Clientes',
      analytics: 'Análises',
      salon: 'Salão',
      settings: 'Definições',
      subscription: 'Subscrição',
      todayBookings: 'Reservas Hoje',
      monthlyRevenue: 'Receita Mensal',
      totalClients: 'Total de Clientes',
      averageRating: 'Avaliação Média',
      recentBookings: 'Reservas Recentes',
      upcomingAppointments: 'Próximas Consultas',
      viewAll: 'Ver Todas',
      confirm: 'Confirmar',
      reschedule: 'Reagendar',
      cancel: 'Cancelar',
      completed: 'Concluída',
      pending: 'Pendente',
      confirmed: 'Confirmada',
      cancelled: 'Cancelada',
      clientName: 'Cliente',
      service: 'Serviço',
      date: 'Data',
      time: 'Hora',
      status: 'Estado',
      price: 'Preço',
      manageServices: 'Gerir Serviços',
      manageSchedule: 'Gerir Horários',
      salonProfile: 'Perfil do Salão',
      photos: 'Fotos',
      reviews: 'Avaliações',
      currentPlan: 'Plano Atual',
      upgrade: 'Fazer Upgrade',
      billingHistory: 'Histórico de Faturação',
      nextBilling: 'Próxima Cobrança',
      planFeatures: 'Funcionalidades do Plano',
      commission: 'Comissão por Reserva',
      monthlyBookings: 'Reservas Mensais',
      support: 'Suporte',
      analytics: 'Análises Avançadas'
    },
    en: {
      dashboard: 'Professional Dashboard',
      overview: 'Overview',
      bookings: 'Bookings',
      clients: 'Clients',
      analytics: 'Analytics',
      salon: 'Salon',
      settings: 'Settings',
      subscription: 'Subscription',
      todayBookings: 'Today\'s Bookings',
      monthlyRevenue: 'Monthly Revenue',
      totalClients: 'Total Clients',
      averageRating: 'Average Rating',
      recentBookings: 'Recent Bookings',
      upcomingAppointments: 'Upcoming Appointments',
      viewAll: 'View All',
      confirm: 'Confirm',
      reschedule: 'Reschedule',
      cancel: 'Cancel',
      completed: 'Completed',
      pending: 'Pending',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled',
      clientName: 'Client',
      service: 'Service',
      date: 'Date',
      time: 'Time',
      status: 'Status',
      price: 'Price',
      manageServices: 'Manage Services',
      manageSchedule: 'Manage Schedule',
      salonProfile: 'Salon Profile',
      photos: 'Photos',
      reviews: 'Reviews',
      currentPlan: 'Current Plan',
      upgrade: 'Upgrade',
      billingHistory: 'Billing History',
      nextBilling: 'Next Billing',
      planFeatures: 'Plan Features',
      commission: 'Commission per Booking',
      monthlyBookings: 'Monthly Bookings',
      support: 'Support',
      analytics: 'Advanced Analytics'
    }
  };

  const t = translations[language];

  const tabs = [
    { id: 'overview', label: t.overview, icon: BarChart3 },
    { id: 'bookings', label: t.bookings, icon: Calendar },
    { id: 'calendar', label: 'Calendário', icon: Calendar },
    { id: 'clients', label: t.clients, icon: Users },
    { id: 'analytics', label: t.analytics, icon: PieChart },
    { id: 'salon', label: t.salon, icon: Settings },
    { id: 'subscription', label: t.subscription, icon: CreditCard }
  ];

  const mockStats = {
    todayBookings: 8,
    monthlyRevenue: 2450,
    totalClients: 156,
    averageRating: 4.8
  };

  const mockBookings = [
    {
      id: '1',
      clientName: 'Maria Silva',
      service: 'Corte e Coloração',
      date: '2025-01-20',
      time: '14:30',
      status: 'confirmed',
      price: 45
    },
    {
      id: '2',
      clientName: 'João Costa',
      service: 'Corte Masculino',
      date: '2025-01-20',
      time: '16:00',
      status: 'pending',
      price: 25
    },
    {
      id: '3',
      clientName: 'Ana Rodrigues',
      service: 'Manicure',
      date: '2025-01-21',
      time: '10:00',
      status: 'confirmed',
      price: 20
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-stone-100 text-stone-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Settings className="h-10 w-10 text-amber-600" />
              </div>
              <h2 className="text-xl font-semibold text-stone-900">Beleza Natural Studio</h2>
              <p className="text-stone-600">Lisboa, Chiado</p>
              <span className="inline-block mt-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                Compte Professionnel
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
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-stone-600 text-sm">{t.todayBookings}</p>
                      <p className="text-2xl font-bold text-stone-900">{mockStats.todayBookings}</p>
                    </div>
                    <Calendar className="h-8 w-8 text-amber-600" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-stone-600 text-sm">{t.monthlyRevenue}</p>
                      <p className="text-2xl font-bold text-stone-900">€{mockStats.monthlyRevenue}</p>
                    </div>
                    <Euro className="h-8 w-8 text-emerald-600" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-stone-600 text-sm">{t.totalClients}</p>
                      <p className="text-2xl font-bold text-stone-900">{mockStats.totalClients}</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-stone-600 text-sm">{t.averageRating}</p>
                      <p className="text-2xl font-bold text-stone-900">{mockStats.averageRating}</p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-500" />
                  </div>
                </div>
              </div>

              {/* Recent Bookings */}
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100">
                <div className="p-6 border-b border-stone-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-stone-900">{t.upcomingAppointments}</h2>
                    <button className="text-amber-600 hover:text-amber-700">{t.viewAll}</button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {mockBookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border border-stone-200 rounded-xl">
                        <div className="flex-1">
                          <h3 className="font-medium text-stone-900">{booking.clientName}</h3>
                          <p className="text-sm text-stone-600">{booking.service}</p>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-stone-500">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {booking.date}
                            </span>
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {booking.time}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                            {t[booking.status as keyof typeof t] || booking.status}
                          </span>
                          <span className="font-semibold">€{booking.price}</span>
                          {booking.status === 'pending' && (
                            <button className="px-3 py-1 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600">
                              {t.confirm}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100">
              <div className="p-6 border-b border-stone-200">
                <h2 className="text-xl font-semibold text-stone-900">{t.bookings}</h2>
              </div>
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-stone-200">
                        <th className="text-left py-3 px-4 font-medium text-stone-700">{t.clientName}</th>
                        <th className="text-left py-3 px-4 font-medium text-stone-700">{t.service}</th>
                        <th className="text-left py-3 px-4 font-medium text-stone-700">{t.date}</th>
                        <th className="text-left py-3 px-4 font-medium text-stone-700">{t.time}</th>
                        <th className="text-left py-3 px-4 font-medium text-stone-700">{t.status}</th>
                        <th className="text-left py-3 px-4 font-medium text-stone-700">{t.price}</th>
                        <th className="text-left py-3 px-4 font-medium text-stone-700">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-stone-100">
                          <td className="py-3 px-4">{booking.clientName}</td>
                          <td className="py-3 px-4">{booking.service}</td>
                          <td className="py-3 px-4">{booking.date}</td>
                          <td className="py-3 px-4">{booking.time}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {t[booking.status as keyof typeof t] || booking.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">€{booking.price}</td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              {booking.status === 'pending' && (
                                <button className="px-2 py-1 bg-emerald-500 text-white rounded text-xs hover:bg-emerald-600">
                                  {t.confirm}
                                </button>
                              )}
                              <button className="px-2 py-1 border border-stone-300 rounded text-xs hover:bg-stone-50">
                                {t.reschedule}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Calendar Tab */}
          {activeTab === 'calendar' && (
            <CalendarManagement language={language} />
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100">
              <div className="p-6 border-b border-stone-200">
                <h2 className="text-xl font-semibold text-stone-900">{t.clients}</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {['Maria Silva', 'João Costa', 'Ana Rodrigues', 'Pedro Santos', 'Sofia Mendes', 'Ricardo Alves'].map((client, index) => (
                    <div key={index} className="border border-stone-200 rounded-xl p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-12 h-12 bg-stone-200 rounded-full"></div>
                        <div>
                          <h3 className="font-medium text-stone-900">{client}</h3>
                          <p className="text-sm text-stone-600">Cliente desde 2024</p>
                        </div>
                      </div>
                      <div className="text-sm text-stone-600">
                        <p>Última visita: 15 Jan 2025</p>
                        <p>Total gasto: €{Math.floor(Math.random() * 500) + 100}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <AnalyticsDashboard language={language} />
          )}

          {/* Salon Tab */}
          {activeTab === 'salon' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <h3 className="text-lg font-semibold mb-4">{t.manageServices}</h3>
                  <p className="text-stone-600 mb-4">Gerir os serviços oferecidos pelo seu salão</p>
                  <button className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600">
                    Gerir Serviços
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <h3 className="text-lg font-semibold mb-4">{t.manageSchedule}</h3>
                  <p className="text-stone-600 mb-4">Definir horários de funcionamento e disponibilidade</p>
                  <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600">
                    Gerir Horários
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <h3 className="text-lg font-semibold mb-4">{t.salonProfile}</h3>
                  <p className="text-stone-600 mb-4">Atualizar informações e descrição do salão</p>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                    Editar Perfil
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                  <h3 className="text-lg font-semibold mb-4">{t.photos}</h3>
                  <p className="text-stone-600 mb-4">Gerir fotos e vídeos do seu salão</p>
                  <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600">
                    Gerir Fotos
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Subscription Tab */}
          {activeTab === 'subscription' && (
            <div className="space-y-8">
              {/* Current Plan */}
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-stone-900">{t.currentPlan}</h2>
                  <span className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <Crown className="h-4 w-4 mr-2" />
                    Profissional
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-stone-50 rounded-xl">
                    <div className="text-2xl font-bold text-stone-900 mb-1">€29</div>
                    <div className="text-sm text-stone-600">Por mês</div>
                  </div>
                  <div className="text-center p-4 bg-stone-50 rounded-xl">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">∞</div>
                    <div className="text-sm text-stone-600">Reservas</div>
                  </div>
                  <div className="text-center p-4 bg-stone-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
                    <div className="text-sm text-stone-600">Suporte</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center p-3 bg-emerald-50 rounded-lg">
                    <Zap className="h-5 w-5 text-emerald-600 mr-3" />
                    <span className="text-emerald-800">Reservas ilimitadas</span>
                  </div>
                  <div className="flex items-center p-3 bg-emerald-50 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-emerald-600 mr-3" />
                    <span className="text-emerald-800">{t.analytics}</span>
                  </div>
                  <div className="flex items-center p-3 bg-emerald-50 rounded-lg">
                    <Users className="h-5 w-5 text-emerald-600 mr-3" />
                    <span className="text-emerald-800">Gestão de clientes</span>
                  </div>
                  <div className="flex items-center p-3 bg-emerald-50 rounded-lg">
                    <Settings className="h-5 w-5 text-emerald-600 mr-3" />
                    <span className="text-emerald-800">{t.support} prioritário</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl">
                  <div>
                    <div className="font-medium text-amber-800">{t.nextBilling}</div>
                    <div className="text-sm text-amber-600">20 de Fevereiro, 2025</div>
                  </div>
                  <button className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200">
                    {t.upgrade} para Premium
                  </button>
                </div>
              </div>

              {/* Billing History */}
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                <h3 className="text-lg font-semibold text-stone-900 mb-4">{t.billingHistory}</h3>
                <div className="space-y-3">
                  {[
                    { date: '20 Jan 2025', amount: '€29.00', status: 'Pago', plan: 'Profissional' },
                    { date: '20 Dez 2024', amount: '€29.00', status: 'Pago', plan: 'Profissional' },
                    { date: '20 Nov 2024', amount: '€29.00', status: 'Pago', plan: 'Profissional' }
                  ].map((bill, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-stone-200 rounded-lg">
                      <div>
                        <div className="font-medium text-stone-900">{bill.plan}</div>
                        <div className="text-sm text-stone-600">{bill.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-stone-900">{bill.amount}</div>
                        <div className="text-sm text-emerald-600">{bill.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upgrade Options */}
              <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl p-6 border border-amber-200">
                <div className="text-center mb-6">
                  <Crown className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-stone-900 mb-2">Upgrade para Premium</h3>
                  <p className="text-stone-600">Desbloqueie funcionalidades avançadas e reduza as suas comissões</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-amber-600 mb-1">€59</div>
                    <div className="text-sm text-stone-600">Por mês</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">Multi</div>
                    <div className="text-sm text-stone-600">Localizações</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-1">+50%</div>
                    <div className="text-sm text-stone-600">Mais visibilidade</div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-amber-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
                  Fazer Upgrade Agora
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDashboard;