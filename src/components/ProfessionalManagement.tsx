import React, { useState } from 'react';
import { Calendar, CreditCard, Settings, Users, BarChart3, Clock, Plus, Edit, Trash2, Check, X } from 'lucide-react';

interface ProfessionalManagementProps {
  language: 'pt' | 'en';
}

const ProfessionalManagement: React.FC<ProfessionalManagementProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('planning');
  const [showAddSlot, setShowAddSlot] = useState(false);

  const translations = {
    pt: {
      title: 'Gestão Profissional',
      planning: 'Planeamento',
      subscription: 'Subscrição',
      clients: 'Clientes',
      analytics: 'Análises',
      settings: 'Definições',
      addTimeSlot: 'Adicionar Horário',
      editSlot: 'Editar',
      deleteSlot: 'Eliminar',
      confirmSlot: 'Confirmar',
      cancelSlot: 'Cancelar',
      today: 'Hoje',
      tomorrow: 'Amanhã',
      thisWeek: 'Esta Semana',
      nextWeek: 'Próxima Semana',
      client: 'Cliente',
      service: 'Serviço',
      time: 'Hora',
      status: 'Estado',
      confirmed: 'Confirmado',
      pending: 'Pendente',
      cancelled: 'Cancelado',
      currentPlan: 'Plano Atual',
      upgrade: 'Fazer Upgrade',
      billingHistory: 'Histórico de Faturação',
      nextBilling: 'Próxima Cobrança',
      manageSubscription: 'Gerir Subscrição',
      totalClients: 'Total de Clientes',
      monthlyRevenue: 'Receita Mensal',
      bookingsToday: 'Reservas Hoje',
      averageRating: 'Avaliação Média',
      workingHours: 'Horário de Trabalho',
      breakTime: 'Pausa',
      unavailable: 'Indisponível',
      available: 'Disponível',
      save: 'Guardar',
      cancel: 'Cancelar'
    },
    en: {
      title: 'Professional Management',
      planning: 'Planning',
      subscription: 'Subscription',
      clients: 'Clients',
      analytics: 'Analytics',
      settings: 'Settings',
      addTimeSlot: 'Add Time Slot',
      editSlot: 'Edit',
      deleteSlot: 'Delete',
      confirmSlot: 'Confirm',
      cancelSlot: 'Cancel',
      today: 'Today',
      tomorrow: 'Tomorrow',
      thisWeek: 'This Week',
      nextWeek: 'Next Week',
      client: 'Client',
      service: 'Service',
      time: 'Time',
      status: 'Status',
      confirmed: 'Confirmed',
      pending: 'Pending',
      cancelled: 'Cancelled',
      currentPlan: 'Current Plan',
      upgrade: 'Upgrade',
      billingHistory: 'Billing History',
      nextBilling: 'Next Billing',
      manageSubscription: 'Manage Subscription',
      totalClients: 'Total Clients',
      monthlyRevenue: 'Monthly Revenue',
      bookingsToday: 'Bookings Today',
      averageRating: 'Average Rating',
      workingHours: 'Working Hours',
      breakTime: 'Break',
      unavailable: 'Unavailable',
      available: 'Available',
      save: 'Save',
      cancel: 'Cancel'
    }
  };

  const t = translations[language];

  const tabs = [
    { id: 'planning', label: t.planning, icon: Calendar },
    { id: 'subscription', label: t.subscription, icon: CreditCard },
    { id: 'clients', label: t.clients, icon: Users },
    { id: 'analytics', label: t.analytics, icon: BarChart3 },
    { id: 'settings', label: t.settings, icon: Settings }
  ];

  const mockAppointments = [
    {
      id: '1',
      client: 'Maria Silva',
      service: 'Corte e Coloração',
      time: '09:00 - 10:30',
      status: 'confirmed',
      price: '45€'
    },
    {
      id: '2',
      client: 'João Costa',
      service: 'Corte Masculino',
      time: '11:00 - 11:45',
      status: 'pending',
      price: '25€'
    },
    {
      id: '3',
      client: 'Ana Rodrigues',
      service: 'Manicure',
      time: '14:30 - 15:30',
      status: 'confirmed',
      price: '20€'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-stone-100 text-stone-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">{t.title}</h1>
        <p className="text-stone-600">Gerir o seu negócio de beleza</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 mb-8">
        <div className="border-b border-stone-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-stone-900 text-stone-900'
                      : 'border-transparent text-stone-500 hover:text-stone-700'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {/* Planning Tab */}
          {activeTab === 'planning' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-stone-900">Planeamento Diário</h2>
                <button
                  onClick={() => setShowAddSlot(true)}
                  className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors duration-200 flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.addTimeSlot}</span>
                </button>
              </div>

              {/* Quick Filters */}
              <div className="flex space-x-4">
                <button className="px-4 py-2 bg-stone-900 text-white rounded-lg">{t.today}</button>
                <button className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg">{t.tomorrow}</button>
                <button className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg">{t.thisWeek}</button>
                <button className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg">{t.nextWeek}</button>
              </div>

              {/* Appointments List */}
              <div className="space-y-4">
                {mockAppointments.map((appointment) => (
                  <div key={appointment.id} className="border border-stone-200 rounded-xl p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-stone-900 mb-2">{appointment.client}</h3>
                        <p className="text-stone-600 mb-2">{appointment.service}</p>
                        <div className="flex items-center space-x-4 text-sm text-stone-500">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{appointment.time}</span>
                          </div>
                          <span className="font-semibold text-stone-900">{appointment.price}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                          {t[appointment.status as keyof typeof t] || appointment.status}
                        </span>
                        <div className="flex space-x-2">
                          {appointment.status === 'pending' && (
                            <>
                              <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg">
                                <Check className="h-4 w-4" />
                              </button>
                              <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          )}
                          <button className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subscription Tab */}
          {activeTab === 'subscription' && (
            <div className="space-y-8">
              {/* Current Plan */}
              <div className="bg-gradient-to-br from-stone-50 to-amber-50 rounded-2xl p-6 border border-stone-200">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-stone-900">{t.currentPlan}</h2>
                  <span className="bg-stone-900 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Profissional
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-stone-900 mb-1">€29</div>
                    <div className="text-sm text-stone-600">Por mês</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">∞</div>
                    <div className="text-sm text-stone-600">Reservas</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
                    <div className="text-sm text-stone-600">Suporte</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white rounded-xl">
                  <div>
                    <div className="font-medium text-stone-900">{t.nextBilling}</div>
                    <div className="text-sm text-stone-600">20 de Fevereiro, 2025</div>
                  </div>
                  <button className="bg-stone-900 text-white px-6 py-2 rounded-lg hover:bg-stone-800 transition-colors duration-200">
                    {t.manageSubscription}
                  </button>
                </div>
              </div>

              {/* Billing History */}
              <div>
                <h3 className="text-lg font-semibold text-stone-900 mb-4">{t.billingHistory}</h3>
                <div className="space-y-3">
                  {[
                    { date: '20 Jan 2025', amount: '€29.00', status: 'Pago' },
                    { date: '20 Dez 2024', amount: '€29.00', status: 'Pago' },
                    { date: '20 Nov 2024', amount: '€29.00', status: 'Pago' }
                  ].map((bill, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-stone-200 rounded-lg">
                      <div>
                        <div className="font-medium text-stone-900">Plano Profissional</div>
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

              {/* Upgrade Option */}
              <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl p-6 border border-amber-200">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-stone-900 mb-2">Upgrade para Premium</h3>
                  <p className="text-stone-600">Desbloqueie funcionalidades avançadas</p>
                </div>
                <button className="w-full bg-gradient-to-r from-amber-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
                  {t.upgrade} para Premium - €59/mês
                </button>
              </div>
            </div>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-stone-900">Gestão de Clientes</h2>
              
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-stone-50 rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-stone-900 mb-1">156</div>
                  <div className="text-sm text-stone-600">{t.totalClients}</div>
                </div>
                <div className="bg-stone-50 rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-stone-900 mb-1">€2,450</div>
                  <div className="text-sm text-stone-600">{t.monthlyRevenue}</div>
                </div>
                <div className="bg-stone-50 rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-stone-900 mb-1">8</div>
                  <div className="text-sm text-stone-600">{t.bookingsToday}</div>
                </div>
                <div className="bg-stone-50 rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-stone-900 mb-1">4.8</div>
                  <div className="text-sm text-stone-600">{t.averageRating}</div>
                </div>
              </div>

              {/* Client List */}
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
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-stone-900">Análises de Desempenho</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-stone-200 rounded-xl p-6">
                  <h3 className="font-semibold text-stone-900 mb-4">Receita Mensal</h3>
                  <div className="h-32 bg-stone-50 rounded-lg flex items-center justify-center">
                    <span className="text-stone-500">Gráfico de receita</span>
                  </div>
                </div>
                
                <div className="border border-stone-200 rounded-xl p-6">
                  <h3 className="font-semibold text-stone-900 mb-4">Reservas por Dia</h3>
                  <div className="h-32 bg-stone-50 rounded-lg flex items-center justify-center">
                    <span className="text-stone-500">Gráfico de reservas</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-stone-900">Definições do Salão</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-stone-200 rounded-xl p-6">
                  <h3 className="font-semibold text-stone-900 mb-4">{t.workingHours}</h3>
                  <div className="space-y-3">
                    {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map((day, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-stone-700">{day}</span>
                        <div className="flex items-center space-x-2">
                          <input type="time" defaultValue="09:00" className="px-2 py-1 border border-stone-300 rounded" />
                          <span>-</span>
                          <input type="time" defaultValue="18:00" className="px-2 py-1 border border-stone-300 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-stone-200 rounded-xl p-6">
                  <h3 className="font-semibold text-stone-900 mb-4">Configurações Gerais</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Tempo de pausa entre consultas
                      </label>
                      <select className="w-full p-2 border border-stone-300 rounded-lg">
                        <option>15 minutos</option>
                        <option>30 minutos</option>
                        <option>45 minutos</option>
                      </select>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded mr-2" />
                        <span className="text-sm text-stone-700">Permitir reservas online</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded mr-2" />
                        <span className="text-sm text-stone-700">Enviar notificações SMS</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="bg-stone-900 text-white px-6 py-2 rounded-lg hover:bg-stone-800 transition-colors duration-200">
                  {t.save}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Time Slot Modal */}
      {showAddSlot && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">{t.addTimeSlot}</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Data</label>
                <input type="date" className="w-full p-3 border border-stone-300 rounded-lg" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Hora Início</label>
                  <input type="time" className="w-full p-3 border border-stone-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Hora Fim</label>
                  <input type="time" className="w-full p-3 border border-stone-300 rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Tipo</label>
                <select className="w-full p-3 border border-stone-300 rounded-lg">
                  <option>{t.available}</option>
                  <option>{t.breakTime}</option>
                  <option>{t.unavailable}</option>
                </select>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddSlot(false)}
                className="flex-1 bg-stone-900 text-white py-3 px-4 rounded-lg hover:bg-stone-800 transition-colors duration-200"
              >
                {t.save}
              </button>
              <button
                onClick={() => setShowAddSlot(false)}
                className="flex-1 px-4 py-3 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors duration-200"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalManagement;