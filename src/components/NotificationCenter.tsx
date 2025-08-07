import React, { useState } from 'react';
import { Bell, X, Check, Clock, Calendar, Star, MessageCircle } from 'lucide-react';

interface NotificationCenterProps {
  language: 'pt' | 'en';
  userRole: 'client' | 'professional';
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ language, userRole }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'booking_confirmed',
      title: 'Reserva Confirmada',
      message: 'Sua reserva no Beleza Natural Studio foi confirmada para 20/01 às 14:30',
      time: '2 min atrás',
      read: false,
      icon: Check
    },
    {
      id: '2',
      type: 'reminder',
      title: 'Lembrete de Consulta',
      message: 'Sua consulta é amanhã às 16:00 no Porto Hair Lounge',
      time: '1 hora atrás',
      read: false,
      icon: Clock
    },
    {
      id: '3',
      type: 'review_request',
      title: 'Avalie sua Experiência',
      message: 'Como foi sua visita ao Spa Serenity? Deixe sua avaliação',
      time: '1 dia atrás',
      read: true,
      icon: Star
    }
  ]);

  const translations = {
    pt: {
      notifications: 'Notificações',
      markAllRead: 'Marcar todas como lidas',
      noNotifications: 'Nenhuma notificação',
      viewAll: 'Ver todas'
    },
    en: {
      notifications: 'Notifications',
      markAllRead: 'Mark all as read',
      noNotifications: 'No notifications',
      viewAll: 'View all'
    }
  };

  const t = translations[language];

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-stone-600 hover:text-stone-900 transition-colors duration-200"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-stone-200 z-50">
          <div className="p-4 border-b border-stone-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-stone-900">{t.notifications}</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-stone-100 rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-stone-600 hover:text-stone-800 mt-1"
              >
                {t.markAllRead}
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-stone-500">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>{t.noNotifications}</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {notifications.map((notification) => {
                  const IconComponent = notification.icon;
                  return (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-stone-50 cursor-pointer ${
                        !notification.read ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-full ${
                          !notification.read ? 'bg-blue-100' : 'bg-stone-100'
                        }`}>
                          <IconComponent className={`h-4 w-4 ${
                            !notification.read ? 'text-blue-600' : 'text-stone-600'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            !notification.read ? 'text-stone-900' : 'text-stone-700'
                          }`}>
                            {notification.title}
                          </p>
                          <p className="text-sm text-stone-600 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-stone-500 mt-1">
                            {notification.time}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {notifications.length > 0 && (
            <div className="p-4 border-t border-stone-200">
              <button className="w-full text-center text-sm text-stone-600 hover:text-stone-800">
                {t.viewAll}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;