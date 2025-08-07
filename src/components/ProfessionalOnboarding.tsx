import React, { useState } from 'react';
import { Camera, MapPin, Clock, Euro, Plus, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface ProfessionalOnboardingProps {
  language: 'pt' | 'en';
  onComplete: () => void;
}

const ProfessionalOnboarding: React.FC<ProfessionalOnboardingProps> = ({ language, onComplete }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  
  const [salonData, setSalonData] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    website: '',
    categories: [] as string[],
    amenities: [] as string[],
    languages: ['Português'],
    priceRange: '€€',
    openingHours: {
      monday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      tuesday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      wednesday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      thursday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      friday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
      saturday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      sunday: { isOpen: false, openTime: '', closeTime: '' }
    }
  });

  const [services, setServices] = useState([
    { name: '', description: '', duration: 60, price: 25, category: 'Cabeleireiro' }
  ]);

  const translations = {
    pt: {
      title: 'Configure o Seu Salão',
      step1: 'Informações Básicas',
      step2: 'Serviços',
      step3: 'Horários',
      salonName: 'Nome do Salão',
      description: 'Descrição',
      address: 'Endereço',
      city: 'Cidade',
      phone: 'Telefone',
      email: 'Email',
      website: 'Website',
      categories: 'Categorias',
      amenities: 'Comodidades',
      languages: 'Idiomas',
      priceRange: 'Faixa de Preços',
      serviceName: 'Nome do Serviço',
      serviceDescription: 'Descrição do Serviço',
      duration: 'Duração (min)',
      price: 'Preço (€)',
      category: 'Categoria',
      addService: 'Adicionar Serviço',
      openingHours: 'Horários de Funcionamento',
      next: 'Próximo',
      back: 'Voltar',
      finish: 'Finalizar',
      monday: 'Segunda',
      tuesday: 'Terça',
      wednesday: 'Quarta',
      thursday: 'Quinta',
      friday: 'Sexta',
      saturday: 'Sábado',
      sunday: 'Domingo',
      closed: 'Fechado',
      open: 'Aberto',
      from: 'Das',
      to: 'às'
    },
    en: {
      title: 'Set Up Your Salon',
      step1: 'Basic Information',
      step2: 'Services',
      step3: 'Schedule',
      salonName: 'Salon Name',
      description: 'Description',
      address: 'Address',
      city: 'City',
      phone: 'Phone',
      email: 'Email',
      website: 'Website',
      categories: 'Categories',
      amenities: 'Amenities',
      languages: 'Languages',
      priceRange: 'Price Range',
      serviceName: 'Service Name',
      serviceDescription: 'Service Description',
      duration: 'Duration (min)',
      price: 'Price (€)',
      category: 'Category',
      addService: 'Add Service',
      openingHours: 'Opening Hours',
      next: 'Next',
      back: 'Back',
      finish: 'Finish',
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
      closed: 'Closed',
      open: 'Open',
      from: 'From',
      to: 'to'
    }
  };

  const t = translations[language];

  const categoryOptions = [
    'Cabeleireiro', 'Estética', 'Manicure', 'Massagem', 'Barbeiro', 'Sobrancelhas'
  ];

  const amenityOptions = [
    'Wi-Fi', 'Ar Condicionado', 'Estacionamento', 'Acessível', 'Cartão', 'MB WAY'
  ];

  const handleSubmit = async () => {
    if (!user) return;
    
    // Validate required fields
    if (!salonData.name.trim()) {
      alert(language === 'pt' ? 'Nome do salão é obrigatório' : 'Salon name is required');
      return;
    }
    
    if (!salonData.address.trim() || !salonData.city.trim()) {
      alert(language === 'pt' ? 'Endereço e cidade são obrigatórios' : 'Address and city are required');
      return;
    }
    
    if (!salonData.phone.trim()) {
      alert(language === 'pt' ? 'Telefone é obrigatório' : 'Phone is required');
      return;
    }
    
    if (services.some(s => !s.name.trim() || s.price <= 0)) {
      alert(language === 'pt' ? 'Todos os serviços devem ter nome e preço válidos' : 'All services must have valid name and price');
      return;
    }
    
    setLoading(true);
    try {
      // Create salon
      const { data: salon, error: salonError } = await supabase
        .from('salons')
        .insert({
          owner_id: user.id,
          name: salonData.name,
          description: salonData.description,
          address: salonData.address,
          city: salonData.city,
          phone: salonData.phone,
          email: salonData.email,
          website: salonData.website,
          categories: salonData.categories,
          amenities: salonData.amenities,
          languages: salonData.languages,
          price_range: salonData.priceRange,
          opening_hours: salonData.openingHours,
          images: []
        })
        .select()
        .single();

      if (salonError) throw salonError;

      // Create services
      const servicesData = services.map(service => ({
        salon_id: salon.id,
        name: service.name,
        description: service.description,
        duration: service.duration,
        price: service.price,
        category: service.category
      }));

      const { error: servicesError } = await supabase
        .from('services')
        .insert(servicesData);

      if (servicesError) throw servicesError;

      toast.success(language === 'pt' ? 'Salão criado com sucesso!' : 'Salon created successfully!');
      onComplete();
    } catch (error) {
      console.error('Error creating salon:', error);
      toast.error(language === 'pt' ? 'Erro ao criar salão. Tente novamente.' : 'Error creating salon. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const addService = () => {
    setServices([...services, { name: '', description: '', duration: 60, price: 25, category: 'Cabeleireiro' }]);
  };

  const removeService = (index: number) => {
    setServices(services.filter((_, i) => i !== index));
  };

  const updateService = (index: number, field: string, value: any) => {
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= stepNumber 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {stepNumber}
                  </div>
                  {stepNumber < 3 && (
                    <div className={`w-16 h-0.5 mx-2 ${
                      step > stepNumber ? 'bg-blue-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">{t.step1}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.salonName}
                  </label>
                  <input
                    type="text"
                    value={salonData.name}
                    onChange={(e) => setSalonData({...salonData, name: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.phone}
                  </label>
                  <input
                    type="tel"
                    value={salonData.phone}
                    onChange={(e) => setSalonData({...salonData, phone: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.address}
                  </label>
                  <input
                    type="text"
                    value={salonData.address}
                    onChange={(e) => setSalonData({...salonData, address: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.city}
                  </label>
                  <input
                    type="text"
                    value={salonData.city}
                    onChange={(e) => setSalonData({...salonData, city: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.description}
                </label>
                <textarea
                  value={salonData.description}
                  onChange={(e) => setSalonData({...salonData, description: e.target.value})}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.categories}
                  </label>
                  <div className="space-y-2">
                    {categoryOptions.map((category) => (
                      <label key={category} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={salonData.categories.includes(category)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSalonData({...salonData, categories: [...salonData.categories, category]});
                            } else {
                              setSalonData({...salonData, categories: salonData.categories.filter(c => c !== category)});
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.amenities}
                  </label>
                  <div className="space-y-2">
                    {amenityOptions.map((amenity) => (
                      <label key={amenity} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={salonData.amenities.includes(amenity)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSalonData({...salonData, amenities: [...salonData.amenities, amenity]});
                            } else {
                              setSalonData({...salonData, amenities: salonData.amenities.filter(a => a !== amenity)});
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Services */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">{t.step2}</h2>
                <button
                  onClick={addService}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.addService}</span>
                </button>
              </div>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-gray-900">Serviço {index + 1}</h3>
                      {services.length > 1 && (
                        <button
                          onClick={() => removeService(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.serviceName}
                        </label>
                        <input
                          type="text"
                          value={service.name}
                          onChange={(e) => updateService(index, 'name', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.category}
                        </label>
                        <select
                          value={service.category}
                          onChange={(e) => updateService(index, 'category', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          {categoryOptions.map((category) => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.duration}
                        </label>
                        <input
                          type="number"
                          value={service.duration}
                          onChange={(e) => updateService(index, 'duration', parseInt(e.target.value))}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          min="15"
                          step="15"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.price}
                        </label>
                        <input
                          type="number"
                          value={service.price}
                          onChange={(e) => updateService(index, 'price', parseFloat(e.target.value))}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          min="0"
                          step="0.5"
                          required
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.serviceDescription}
                      </label>
                      <textarea
                        value={service.description}
                        onChange={(e) => updateService(index, 'description', e.target.value)}
                        rows={2}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Opening Hours */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">{t.step3}</h2>
              
              <div className="space-y-4">
                {Object.entries(salonData.openingHours).map(([day, schedule]) => (
                  <div key={day} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-20">
                      <span className="font-medium text-gray-900">
                        {t[day as keyof typeof t] || day}
                      </span>
                    </div>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={schedule.isOpen}
                        onChange={(e) => {
                          setSalonData({
                            ...salonData,
                            openingHours: {
                              ...salonData.openingHours,
                              [day]: { ...schedule, isOpen: e.target.checked }
                            }
                          });
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        {schedule.isOpen ? t.open : t.closed}
                      </span>
                    </label>

                    {schedule.isOpen && (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{t.from}</span>
                        <input
                          type="time"
                          value={schedule.openTime}
                          onChange={(e) => {
                            setSalonData({
                              ...salonData,
                              openingHours: {
                                ...salonData.openingHours,
                                [day]: { ...schedule, openTime: e.target.value }
                              }
                            });
                          }}
                          className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <span className="text-sm text-gray-600">{t.to}</span>
                        <input
                          type="time"
                          value={schedule.closeTime}
                          onChange={(e) => {
                            setSalonData({
                              ...salonData,
                              openingHours: {
                                ...salonData.openingHours,
                                [day]: { ...schedule, closeTime: e.target.value }
                              }
                            });
                          }}
                          className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                {t.back}
              </button>
            )}
            
            <div className="ml-auto">
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {t.next}
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? (language === 'pt' ? 'A processar...' : 'Processing...') : t.finish}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalOnboarding;