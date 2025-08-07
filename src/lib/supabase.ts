import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          phone: string | null;
          avatar_url: string | null;
          role: 'client' | 'professional';
          preferences: any;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: 'client' | 'professional';
          preferences?: any;
        };
        Update: {
          email?: string;
          name?: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: 'client' | 'professional';
          preferences?: any;
        };
      };
      salons: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          description: string | null;
          images: string[];
          address: string;
          city: string;
          coordinates: any;
          phone: string;
          email: string | null;
          website: string | null;
          rating: number;
          review_count: number;
          price_range: string;
          categories: string[];
          amenities: string[];
          languages: string[];
          opening_hours: any;
          is_verified: boolean;
          is_premium: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      services: {
        Row: {
          id: string;
          salon_id: string;
          name: string;
          description: string | null;
          duration: number;
          price: number;
          category: string;
          is_popular: boolean;
          created_at: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          salon_id: string;
          staff_id: string | null;
          service_ids: string[];
          booking_date: string;
          start_time: string;
          end_time: string;
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
          total_price: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          user_id: string;
          salon_id: string;
          booking_id: string;
          rating: number;
          comment: string | null;
          images: string[];
          response_text: string | null;
          response_date: string | null;
          helpful_count: number;
          created_at: string;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          salon_id: string;
          created_at: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          message: string;
          data: any;
          read: boolean;
          created_at: string;
        };
      };
    };
  };
}