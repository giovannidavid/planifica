import React, { useState } from 'react';
import { X, Calendar, Clock, User, CreditCard, MapPin } from 'lucide-react';
import { Salon, Service, StaffMember } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  salon: Salon;
  language: 'pt' | 'en';
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, salon, language }) => {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [notes, setNotes] = useState('');

  const translations = {
    pt: {
      booking: 'Reservar Serviços',
      step1: 'Escolher Serviços',
      step2: 'Selecionar Data e Hora',
      step3: 'Confirmar e Pagar',
      services: 'Serviços',
      staff: 'Profissional',
      date: 'Data',
      time: 'Hora',
      payment: 'Pagamento',
      notes: 'Notas (opcional)',
      total: 'Total',
      duration: 'Duração',
      minutes: 'min',
      next: 'Próximo',
      back: 'Voltar',
      confirm: 'Confirmar Reserva',
      anyStaff: 'Qualquer profissional',
      selectServices: 'Selecione os serviços desejados',
      selectDateTime: 'Escolha a data e hora',
      confirmBooking: 'Confirme os detalhes da sua reserva',
      paymentMethods: {
        card: 'Cartão de Crédito/Débito',
        mbway: 'MB WAY',
        apple_pay: 'Apple Pay'
      },
      availableTimes: 'Horários Disponíveis',
      bookingNotes: 'Notas para o salão'
    },
    en: {
      booking: 'Book Services',
      step1: 'Choose Services',
      step2: 'Select Date & Time',
      step3: 'Confirm & Pay',
      services: 'Services',
      staff: 'Professional',
      date: 'Date',
      time: 'Time',
      payment: 'Payment',
      notes: 'Notes (optional)',
      total: 'Total',
      duration: 'Duration',
      minutes: 'min',
      next: 'Next',
      back: 'Back',
      confirm: 'Confirm Booking',
      anyStaff: 'Any professional',
      selectServices: 'Select desired services',
      selectDateTime: 'Choose date and time',
      confirmBooking: 'Confirm your booking details',
      paymentMethods: {
        card: 'Credit/Debit Card',
        mbway: 'MB WAY',
        apple_pay: 'Apple Pay'
      },
      availableTimes: 'Available Times',
      bookingNotes: 'Notes for the salon'
    }
  };

  const t = translations[language];

  if (!isOpen) return null;

  const totalPrice = selectedServices.reduce((sum, service) => sum + service.price, 0);
  const totalDuration = selectedServices.reduce((sum, service) => sum + service.duration, 0);

  const availableTimes = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  const handleServiceToggle = (service: Service) => {
    setSelectedServices(prev => 
      prev.find(s => s.id === service.id)
        ? prev.filter(s => s.id !== service.id)
        : [...prev, service]
    );
  };

  const handleConfirmBooking = () => {
    if (!selectedServices.length) {
      alert(language === 'pt' ? 'Selecione pelo menos um serviço' : 'Please select at least one service');
      return;
    }
    
    if (!selectedDate || !selectedTime) {
      alert(language === 'pt' ? 'Selecione data e hora' : 'Please select date and time');
      return;
    }
    
    // Simulate booking creation
    const bookingData = {
      salon: salon.id,
      services: selectedServices,
      staff: selectedStaff,
      date: selectedDate,
      time: selectedTime,
      paymentMethod,
      notes,
      total: totalPrice
    };
    
    console.log('Booking confirmed:', bookingData);
    
    // Show success message
    alert(language === 'pt' ? 'Reserva confirmada com sucesso!' : 'Booking confirmed successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">{t.booking}</h2>
              <p className="text-stone-600">{salon.name}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-stone-100 rounded-full transition-colors duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center mb-8">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNumber 
                    ? 'bg-amber-500 text-white' 
                    : 'bg-stone-200 text-stone-600'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-16 h-0.5 mx-2 ${
                    step > stepNumber ? 'bg-amber-500' : 'bg-stone-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Services */}
          {step === 1 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">{t.selectServices}</h3>
              <div className="space-y-3 mb-6">
                {salon.services.map((service) => (
                  <div
                    key={service.id}
                    className={`p-4 border rounded-xl cursor-pointer transition-all duration-200 ${
                      selectedServices.find(s => s.id === service.id)
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-stone-200 hover:border-amber-300'
                    }`}
                    onClick={() => handleServiceToggle(service)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-stone-900">{service.name}</h4>
                        <p className="text-sm text-stone-600">{service.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-stone-500">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {service.duration} {t.minutes}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-stone-900">€{service.price}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">{t.selectDateTime}</h3>
              
              {/* Staff Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-stone-700 mb-2">{t.staff}</label>
                <select
                  value={selectedStaff?.id || ''}
                  onChange={(e) => setSelectedStaff(salon.staff.find(s => s.id === e.target.value) || null)}
                  className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">{t.anyStaff}</option>
                  {salon.staff.map((staff) => (
                    <option key={staff.id} value={staff.id}>{staff.name}</option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-stone-700 mb-2">{t.date}</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              {/* Time Selection */}
              {selectedDate && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-stone-700 mb-2">{t.availableTimes}</label>
                  <div className="grid grid-cols-4 gap-2">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 text-sm rounded-lg border transition-colors duration-200 ${
                          selectedTime === time
                            ? 'border-amber-500 bg-amber-50 text-amber-700'
                            : 'border-stone-300 hover:border-amber-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">{t.confirmBooking}</h3>
              
              {/* Booking Summary */}
              <div className="bg-stone-50 rounded-xl p-4 mb-6">
                <div className="flex items-start space-x-3 mb-4">
                  <MapPin className="h-5 w-5 text-stone-400 mt-0.5" />
                  <div>
                    <div className="font-medium">{salon.name}</div>
                    <div className="text-sm text-stone-600">{salon.location.address}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 mb-4">
                  <Calendar className="h-5 w-5 text-stone-400" />
                  <span>{selectedDate} às {selectedTime}</span>
                </div>

                {selectedStaff && (
                  <div className="flex items-center space-x-3 mb-4">
                    <User className="h-5 w-5 text-stone-400" />
                    <span>{selectedStaff.name}</span>
                  </div>
                )}

                <div className="border-t border-stone-200 pt-4">
                  <h4 className="font-medium mb-2">{t.services}:</h4>
                  {selectedServices.map((service) => (
                    <div key={service.id} className="flex justify-between text-sm mb-1">
                      <span>{service.name}</span>
                      <span>€{service.price}</span>
                    </div>
                  ))}
                  <div className="flex justify-between font-semibold text-lg mt-2 pt-2 border-t border-stone-200">
                    <span>{t.total}:</span>
                    <span>€{totalPrice}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-stone-700 mb-2">{t.payment}</label>
                <div className="space-y-2">
                  {Object.entries(t.paymentMethods).map(([key, label]) => (
                    <label key={key} className="flex items-center p-3 border rounded-xl cursor-pointer hover:bg-stone-50">
                      <input
                        type="radio"
                        name="payment"
                        value={key}
                        checked={paymentMethod === key}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <CreditCard className="h-5 w-5 mr-2 text-stone-400" />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-stone-700 mb-2">{t.bookingNotes}</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder={t.notes}
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-stone-300 text-stone-700 rounded-xl hover:bg-stone-50 transition-colors duration-200"
              >
                {t.back}
              </button>
            )}
            
            <div className="ml-auto">
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={
                    (step === 1 && selectedServices.length === 0) ||
                    (step === 2 && (!selectedDate || !selectedTime))
                  }
                  className="px-6 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                  {t.next}
                </button>
              ) : (
                <button
                  onClick={handleConfirmBooking}
                  className="px-6 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                >
                  {t.confirm}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;