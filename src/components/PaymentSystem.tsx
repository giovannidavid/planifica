import React, { useState } from 'react';
import { CreditCard, Smartphone, Apple, Shield, Check, AlertCircle } from 'lucide-react';

interface PaymentSystemProps {
  amount: number;
  currency: string;
  language: 'pt' | 'en';
  onPaymentComplete: (paymentData: any) => void;
}

const PaymentSystem: React.FC<PaymentSystemProps> = ({ 
  amount, 
  currency, 
  language, 
  onPaymentComplete 
}) => {
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const translations = {
    pt: {
      paymentMethods: 'Métodos de Pagamento',
      creditCard: 'Cartão de Crédito/Débito',
      mbway: 'MB WAY',
      applePay: 'Apple Pay',
      cardNumber: 'Número do Cartão',
      expiryDate: 'Data de Validade',
      cvv: 'CVV',
      cardholderName: 'Nome do Titular',
      phoneNumber: 'Número de Telemóvel',
      total: 'Total',
      payNow: 'Pagar Agora',
      processing: 'A processar...',
      paymentSuccess: 'Pagamento realizado com sucesso!',
      paymentError: 'Erro no pagamento. Tente novamente.',
      securePayment: 'Pagamento seguro',
      encryptedData: 'Os seus dados são encriptados e seguros'
    },
    en: {
      paymentMethods: 'Payment Methods',
      creditCard: 'Credit/Debit Card',
      mbway: 'MB WAY',
      applePay: 'Apple Pay',
      cardNumber: 'Card Number',
      expiryDate: 'Expiry Date',
      cvv: 'CVV',
      cardholderName: 'Cardholder Name',
      phoneNumber: 'Phone Number',
      total: 'Total',
      payNow: 'Pay Now',
      processing: 'Processing...',
      paymentSuccess: 'Payment completed successfully!',
      paymentError: 'Payment error. Please try again.',
      securePayment: 'Secure Payment',
      encryptedData: 'Your data is encrypted and secure'
    }
  };

  const t = translations[language];

  const paymentMethods = [
    {
      id: 'card',
      name: t.creditCard,
      icon: CreditCard,
      description: 'Visa, Mastercard, American Express'
    },
    {
      id: 'mbway',
      name: t.mbway,
      icon: Smartphone,
      description: 'Pagamento via telemóvel'
    },
    {
      id: 'apple_pay',
      name: t.applePay,
      icon: Apple,
      description: 'Touch ID ou Face ID'
    }
  ];

  const handleCardInputChange = (field: string, value: string) => {
    setCardData(prev => ({ ...prev, [field]: value }));
  };

  const formatCardNumber = (value: string) => {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value: string) => {
    return value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
  };

  const processPayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setPaymentComplete(true);
    
    // Call parent callback
    onPaymentComplete({
      method: selectedMethod,
      amount,
      currency,
      status: 'completed'
    });
  };

  if (paymentComplete) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="h-8 w-8 text-emerald-600" />
        </div>
        <h3 className="text-lg font-semibold text-stone-900 mb-2">
          {t.paymentSuccess}
        </h3>
        <p className="text-stone-600">
          Receberá um email de confirmação em breve.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Payment Methods */}
      <div>
        <h3 className="text-lg font-semibold text-stone-900 mb-4">
          {t.paymentMethods}
        </h3>
        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <label
                key={method.id}
                className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                  selectedMethod === method.id
                    ? 'border-stone-900 bg-stone-50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selectedMethod === method.id}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="sr-only"
                />
                <IconComponent className="h-6 w-6 text-stone-700 mr-4" />
                <div className="flex-1">
                  <div className="font-medium text-stone-900">{method.name}</div>
                  <div className="text-sm text-stone-600">{method.description}</div>
                </div>
                {selectedMethod === method.id && (
                  <Check className="h-5 w-5 text-stone-900" />
                )}
              </label>
            );
          })}
        </div>
      </div>

      {/* Payment Form */}
      {selectedMethod === 'card' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              {t.cardNumber}
            </label>
            <input
              type="text"
              value={formatCardNumber(cardData.number)}
              onChange={(e) => handleCardInputChange('number', e.target.value.replace(/\s/g, ''))}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {t.expiryDate}
              </label>
              <input
                type="text"
                value={formatExpiry(cardData.expiry)}
                onChange={(e) => handleCardInputChange('expiry', e.target.value)}
                placeholder="MM/YY"
                maxLength={5}
                className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {t.cvv}
              </label>
              <input
                type="text"
                value={cardData.cvv}
                onChange={(e) => handleCardInputChange('cvv', e.target.value)}
                placeholder="123"
                maxLength={4}
                className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              {t.cardholderName}
            </label>
            <input
              type="text"
              value={cardData.name}
              onChange={(e) => handleCardInputChange('name', e.target.value)}
              placeholder="João Silva"
              className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {selectedMethod === 'mbway' && (
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            {t.phoneNumber}
          </label>
          <input
            type="tel"
            placeholder="+351 912 345 678"
            className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
          />
        </div>
      )}

      {selectedMethod === 'apple_pay' && (
        <div className="text-center py-8">
          <Apple className="h-16 w-16 mx-auto mb-4 text-stone-400" />
          <p className="text-stone-600">
            Use Touch ID ou Face ID para completar o pagamento
          </p>
        </div>
      )}

      {/* Security Info */}
      <div className="flex items-center space-x-2 p-3 bg-emerald-50 rounded-lg">
        <Shield className="h-5 w-5 text-emerald-600" />
        <div>
          <div className="text-sm font-medium text-emerald-800">{t.securePayment}</div>
          <div className="text-xs text-emerald-600">{t.encryptedData}</div>
        </div>
      </div>

      {/* Total and Pay Button */}
      <div className="border-t border-stone-200 pt-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold text-stone-900">{t.total}:</span>
          <span className="text-2xl font-bold text-stone-900">
            {currency}{amount.toFixed(2)}
          </span>
        </div>

        <button
          onClick={processPayment}
          disabled={isProcessing}
          className="w-full bg-stone-900 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-stone-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>{t.processing}</span>
            </div>
          ) : (
            t.payNow
          )}
        </button>
      </div>
    </div>
  );
};

export default PaymentSystem;