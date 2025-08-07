export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: 'client' | 'professional';
  preferences?: {
    language: 'pt' | 'en';
    notifications: boolean;
    location?: string;
  };
  createdAt: Date;
}

export interface Salon {
  id: string;
  name: string;
  description: string;
  images: string[];
  videos?: string[];
  location: {
    address: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  rating: number;
  reviewCount: number;
  priceRange: '€' | '€€' | '€€€';
  categories: string[];
  services: Service[];
  staff: StaffMember[];
  openingHours: OpeningHours;
  amenities: string[];
  languages: string[];
  isVerified: boolean;
  isPremium: boolean;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  category: string;
  staffIds?: string[];
  isPopular?: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  avatar?: string;
  specialties: string[];
  experience: number;
  rating: number;
  bio?: string;
}

export interface OpeningHours {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
}

export interface DaySchedule {
  isOpen: boolean;
  openTime?: string;
  closeTime?: string;
  breaks?: { start: string; end: string }[];
}

export interface Booking {
  id: string;
  userId: string;
  salonId: string;
  serviceIds: string[];
  staffId?: string;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
  notes?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  salonId: string;
  bookingId: string;
  rating: number;
  comment: string;
  images?: string[];
  response?: {
    text: string;
    date: Date;
  };
  createdAt: Date;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'card' | 'mbway' | 'apple_pay';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  createdAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: {
    name: string;
    avatar?: string;
  };
  category: string;
  tags: string[];
  publishedAt: Date;
  language: 'pt' | 'en';
}