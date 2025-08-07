import React, { useState } from 'react';
import { Calendar, Clock, Plus, Edit, Trash2, Users, CheckCircle, XCircle } from 'lucide-react';

interface CalendarManagementProps {
  language: 'pt' | 'en';
}

const CalendarManagement: React.FC<CalendarManagementProps> = ({ language }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddSlot, setShowAddSlot] = useState(false);
  const [selectedView, setSelectedView] = useState<'day' | 'week' | 'month'>('day');

  const translations = {
    pt: {
      calendar: 'Calendário',
      dayView: 'Dia',
      weekView: 'Semana',
      monthView: 'Mês',
      addTimeSlot: 'Adicionar Horário',
      editSlot: 'Editar',
      deleteSlot: 'Eliminar',
      confirmed: 'Confirmado',
      pending: 'Pendente',
      available: 'Disponível',
      blocked: 'Bloqueado',
      client: 'Cliente',
      service: 'Serviço',
      duration: 'Duração',
      price: 'Preço',
      status: 'Estado',
      actions: 'Ações',
      startTime: 'Hora Início',
      endTime: 'Hora Fim',
      staff: 'Profissional',
      save: 'Guardar',
      cancel: 'Cancelar',
      blockTime: 'Bloquear Horário',
      unblockTime: 'Desbloquear',
      noAppointments: 'Nenhuma consulta agendada para este dia'
    },
    en: {
      calendar: 'Calendar',
      dayView: 'Day',
      weekView: 'Week',
      monthView: 'Month',
      addTimeSlot: 'Add Time Slot',
      editSlot: 'Edit',
      deleteSlot: 'Delete',
      confirmed: 'Confirmed',
      pending: 'Pending',
      available: 'Available',
      blocked: 'Blocked',
      client: 'Client',
      service: 'Service',
      duration: 'Duration',
      price: 'Price',
      status: 'Status',
      actions: 'Actions',
      startTime: 'Start Time',
      endTime: 'End Time',
      staff: 'Staff',
      save: 'Save',
      cancel: 'Cancel',
      blockTime: 'Block Time',
      unblockTime: 'Unblock',
      noAppointments: 'No appointments scheduled for this day'
    }
  };

  const t = translations[language];

  const mockAppointments = [
    {
      id: '1',
      time: '09:00',
      endTime: '10:00',
      client: 'Maria Silva',
      service: 'Corte e Coloração',
      staff: 'Sofia Mendes',
      duration: 60,
      price: 45,
      status: 'confirmed' as const
    },
    {
      id: '2',
      time: '10:30',
      endTime: '11:30',
      client: 'João Costa',
      service: 'Corte Masculino',
      staff: 'Ricardo Alves',
      duration: 60,
      price: 25,
      status: 'pending' as const
    },
    {
      id: '3',
      time: '14:00',
      endTime: '15:30',
      client: null,
      service: 'Bloqueado',
      staff: 'Sofia Mendes',
      duration: 90,
      price: 0,
      status: 'blocked' as const
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      default: return 'bg-stone-100 text-stone-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return CheckCircle;
      case 'pending': return Clock;
      case 'blocked': return XCircle;
      default: return Clock;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-stone-900 mb-4 md:mb-0">{t.calendar}</h2>
        
        <div className="flex items-center space-x-4">
          {/* View Toggle */}
          <div className="flex bg-stone-100 rounded-lg p-1">
            {(['day', 'week', 'month'] as const).map((view) => (
              <button
                key={view}
                onClick={() => setSelectedView(view)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 ${
                  selectedView === view
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t[`${view}View` as keyof typeof t]}
              </button>
            ))}
          </div>

          {/* Date Picker */}
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
          />

          {/* Add Button */}
          <button
            onClick={() => setShowAddSlot(true)}
            className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors duration-200 flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>{t.addTimeSlot}</span>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        {/* Time Slots */}
        <div className="divide-y divide-stone-200">
          {/* Header */}
          <div className="bg-stone-50 px-6 py-3">
            <div className="grid grid-cols-7 gap-4 text-sm font-medium text-stone-700">
              <div>{t.startTime}</div>
              <div>{t.client}</div>
              <div>{t.service}</div>
              <div>{t.staff}</div>
              <div>{t.duration}</div>
              <div>{t.status}</div>
              <div>{t.actions}</div>
            </div>
          </div>

          {/* Appointments */}
          {mockAppointments.length === 0 ? (
            <div className="px-6 py-12 text-center text-stone-500">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{t.noAppointments}</p>
            </div>
          ) : (
            mockAppointments.map((appointment) => {
              const StatusIcon = getStatusIcon(appointment.status);
              return (
                <div key={appointment.id} className="px-6 py-4 hover:bg-stone-50">
                  <div className="grid grid-cols-7 gap-4 items-center">
                    <div className="font-medium text-stone-900">
                      {appointment.time} - {appointment.endTime}
                    </div>
                    <div className="text-stone-700">
                      {appointment.client || '-'}
                    </div>
                    <div className="text-stone-700">
                      {appointment.service}
                    </div>
                    <div className="text-stone-700">
                      {appointment.staff}
                    </div>
                    <div className="text-stone-700">
                      {appointment.duration} min
                    </div>
                    <div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {t[appointment.status as keyof typeof t]}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Time Slot Modal */}
      {showAddSlot && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">{t.addTimeSlot}</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    {t.startTime}
                  </label>
                  <input
                    type="time"
                    className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    {t.endTime}
                  </label>
                  <input
                    type="time"
                    className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  {t.staff}
                </label>
                <select className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent">
                  <option>Sofia Mendes</option>
                  <option>Ricardo Alves</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="blockTime" className="rounded" />
                <label htmlFor="blockTime" className="text-sm text-stone-700">
                  {t.blockTime}
                </label>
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

export default CalendarManagement;