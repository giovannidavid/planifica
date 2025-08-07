import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';

type Salon = Database['public']['Tables']['salons']['Row'] & {
  services?: Database['public']['Tables']['services']['Row'][];
  staff?: any[];
};

export const useSalons = (filters?: any) => {
  const [salons, setSalons] = useState<Salon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSalons();
  }, [filters]);

  const fetchSalons = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from('salons')
        .select(`
          *,
          services (*),
          staff:staff (*)
        `);

      // Apply filters
      if (filters?.city) {
        query = query.ilike('city', `%${filters.city}%`);
      }

      if (filters?.category) {
        query = query.contains('categories', [filters.category]);
      }

      if (filters?.priceRange) {
        query = query.eq('price_range', filters.priceRange);
      }

      if (filters?.rating) {
        const minRating = parseFloat(filters.rating);
        query = query.gte('rating', minRating);
      }

      // Sort
      if (filters?.sortBy) {
        switch (filters.sortBy) {
          case 'rating':
            query = query.order('rating', { ascending: false });
            break;
          case 'price':
            query = query.order('price_range', { ascending: true });
            break;
          case 'popularity':
            query = query.order('review_count', { ascending: false });
            break;
          default:
            query = query.order('created_at', { ascending: false });
        }
      } else {
        query = query.order('rating', { ascending: false });
      }

      const { data, error } = await query;

      if (error) throw error;
      setSalons(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getSalonById = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('salons')
        .select(`
          *,
          services (*),
          staff:staff (*),
          reviews:reviews (
            *,
            user:users (name, avatar_url)
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to fetch salon');
    }
  };

  return {
    salons,
    loading,
    error,
    refetch: fetchSalons,
    getSalonById,
  };
};