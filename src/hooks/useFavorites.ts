import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import type { Database } from '../lib/supabase';

type Favorite = Database['public']['Tables']['favorites']['Row'] & {
  salon: Database['public']['Tables']['salons']['Row'];
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  const fetchFavorites = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          salon:salons (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFavorites(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = async (salonId: string) => {
    if (!user) throw new Error('User not authenticated');

    const { error } = await supabase
      .from('favorites')
      .insert({
        user_id: user.id,
        salon_id: salonId,
      });

    if (error) throw error;
    await fetchFavorites();
  };

  const removeFromFavorites = async (salonId: string) => {
    if (!user) throw new Error('User not authenticated');

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('salon_id', salonId);

    if (error) throw error;
    await fetchFavorites();
  };

  const isFavorite = (salonId: string) => {
    return favorites.some(fav => fav.salon_id === salonId);
  };

  const toggleFavorite = async (salonId: string) => {
    if (isFavorite(salonId)) {
      await removeFromFavorites(salonId);
    } else {
      await addToFavorites(salonId);
    }
  };

  return {
    favorites,
    loading,
    error,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    refetch: fetchFavorites,
  };
};