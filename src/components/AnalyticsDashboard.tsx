import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Users, Calendar, Euro, Star, BarChart3, PieChart } from 'lucide-react';

interface AnalyticsDashboardProps {
  language: 'pt' | 'en';
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ language }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const translations = {
    pt: {
      analytics: 'Análises',
      overview: 'Visão Geral',
      revenue: 'Receita',
      bookings: 'Reservas',
      clients: 'Clientes',
      rating: 'Avaliação',
      growth: 'Crescimento',
      thisMonth: 'Este Mês',
      lastMonth: 'Mês Anterior',
      thisWeek: 'Esta Semana',
      today: 'Hoje',
      topServices: 'Serviços Mais Populares',
      revenueByService: 'Receita por Serviço',
      clientRetention: 'Retenção de Clientes',
      peakHours: 'Horários de Pico',
      newClients: 'Novos Clientes',
      returningClients: 'Clientes Recorrentes',
      averageBookingValue: 'Valor Médio por Reserva',
      conversionRate: 'Taxa de Conversão',
      periods: {
        week: 'Semana',
        month: 'Mês',
        quarter: 'Trimestre',
        year: 'Ano'
      }
    },
    en: {
      analytics: 'Analytics',
      overview: 'Overview',
      revenue: 'Revenue',
      bookings: 'Bookings',
      clients: 'Clients',
      rating: 'Rating',
      growth: 'Growth',
      thisMonth: 'This Month',
      lastMonth: 'Last Month',
      thisWeek: 'This Week',
      today: 'Today',
      topServices: 'Top Services',
      revenueByService: 'Revenue by Service',
      clientRetention: 'Client Retention',
      peakHours: 'Peak Hours',
      newClients: 'New Clients',
      returningClients: 'Returning Clients',
      averageBookingValue: 'Average Booking Value',
      conversionRate: 'Conversion Rate',
      periods: {
        week: 'Week',
        month: 'Month',
        quarter: 'Quarter',
        year: 'Year'
      }
    }
  };

  const t = translations[language];

  const mockData = {
    revenue: { current: 2450, previous: 2180, growth: 12.4 },
    bookings: { current: 89, previous: 76, growth: 17.1 },
    clients: { current: 156, previous: 142, growth: 9.9 },
    rating: { current: 4.8, previous: 4.6, growth: 4.3 }
  };

  const topServices = [
    { name: 'Corte Feminino', bookings: 45, revenue: 1575, growth: 15 },
    { name: 'Coloração', bookings: 28, revenue: 1820, growth: 8 },
    { name: 'Tratamento Facial', bookings: 22, revenue: 990, growth: 22 },
    { name: 'Manicure', bookings: 35, revenue: 700, growth: -5 }
  ];

  const peakHours = [
    { hour: '09:00', bookings: 12 },
    { hour: '10:00', bookings: 18 },
    { hour: '11:00', bookings: 15 },
    { hour: '14:00', bookings: 22 },
    { hour: '15:00', bookings: 25 },
    { hour: '16:00', bookings: 20 },
    { hour: '17:00', bookings: 16 }
  ];

  const MetricCard = ({ title, value, previousValue, growth, icon: Icon, format = 'number' }: any) => {
    const isPositive = growth > 0;
    const formattedValue = format === 'currency' ? `€${value}` : format === 'rating' ? value.toFixed(1) : value;
    
    return (
      <div className="bg-white rounded-xl p-6 border border-stone-200">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-stone-100 rounded-lg">
            <Icon className="h-6 w-6 text-stone-700" />
          </div>
          <div className={`flex items-center space-x-1 text-sm ${
            isPositive ? 'text-emerald-600' : 'text-red-600'
          }`}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span>{Math.abs(growth).toFixed(1)}%</span>
          </div>
        </div>
        <div className="text-2xl font-bold text-stone-900 mb-1">{formattedValue}</div>
        <div className="text-sm text-stone-600">{title}</div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-stone-900 mb-4 md:mb-0">{t.analytics}</h2>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
          >
            {Object.entries(t.periods).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title={t.revenue}
          value={mockData.revenue.current}
          previousValue={mockData.revenue.previous}
          growth={mockData.revenue.growth}
          icon={Euro}
          format="currency"
        />
        <MetricCard
          title={t.bookings}
          value={mockData.bookings.current}
          previousValue={mockData.bookings.previous}
          growth={mockData.bookings.growth}
          icon={Calendar}
        />
        <MetricCard
          title={t.clients}
          value={mockData.clients.current}
          previousValue={mockData.clients.previous}
          growth={mockData.clients.growth}
          icon={Users}
        />
        <MetricCard
          title={t.rating}
          value={mockData.rating.current}
          previousValue={mockData.rating.previous}
          growth={mockData.rating.growth}
          icon={Star}
          format="rating"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Services */}
        <div className="bg-white rounded-xl p-6 border border-stone-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-stone-900">{t.topServices}</h3>
            <BarChart3 className="h-5 w-5 text-stone-400" />
          </div>
          <div className="space-y-4">
            {topServices.map((service, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-stone-900">{service.name}</div>
                  <div className="text-sm text-stone-600">
                    {service.bookings} reservas • €{service.revenue}
                  </div>
                </div>
                <div className={`text-sm font-medium ${
                  service.growth > 0 ? 'text-emerald-600' : 'text-red-600'
                }`}>
                  {service.growth > 0 ? '+' : ''}{service.growth}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours */}
        <div className="bg-white rounded-xl p-6 border border-stone-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-stone-900">{t.peakHours}</h3>
            <PieChart className="h-5 w-5 text-stone-400" />
          </div>
          <div className="space-y-3">
            {peakHours.map((hour, index) => {
              const maxBookings = Math.max(...peakHours.map(h => h.bookings));
              const percentage = (hour.bookings / maxBookings) * 100;
              
              return (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-12 text-sm text-stone-600">{hour.hour}</div>
                  <div className="flex-1 bg-stone-100 rounded-full h-2">
                    <div
                      className="bg-stone-700 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="w-8 text-sm text-stone-900 font-medium">
                    {hour.bookings}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-stone-200">
          <h4 className="font-semibold text-stone-900 mb-4">{t.clientRetention}</h4>
          <div className="text-center">
            <div className="text-3xl font-bold text-stone-900 mb-2">78%</div>
            <div className="text-sm text-stone-600">Clientes que retornam</div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-stone-200">
          <h4 className="font-semibold text-stone-900 mb-4">{t.averageBookingValue}</h4>
          <div className="text-center">
            <div className="text-3xl font-bold text-stone-900 mb-2">€42</div>
            <div className="text-sm text-stone-600">Por reserva</div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-stone-200">
          <h4 className="font-semibold text-stone-900 mb-4">{t.conversionRate}</h4>
          <div className="text-center">
            <div className="text-3xl font-bold text-stone-900 mb-2">24%</div>
            <div className="text-sm text-stone-600">Visitas → Reservas</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;