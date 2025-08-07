import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import type { Database } from '../lib/supabase';

type Booking = Database['public']['Tables']['bookings']['Row'] & {
  salon?: Database['public']['Tables']['salons']['Row'];
  services?: Database['public']['Tables']['services']['Row'][];
  user?: Database['public']['Tables']['users']['Row'];
};

export const useBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, profile } = useAuth();

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    if (!user) return;

    try {
      setLoading(true);
      let query = supabase
        .from('bookings')
        .select(`
          *,
          salon:salons (*),
          user:users (*)
        `);

      // Filter based on user role
      if (profile?.role === 'client') {
        query = query.eq('user_id', user.id);
      } else if (profile?.role === 'professional') {
        // Get bookings for salons owned by this professional
        query = query.in('salon_id', 
          supabase
            .from('salons')
            .select('id')
            .eq('owner_id', user.id)
        );
      }

      query = query.order('booking_date', { ascending: false });

      const { data, error } = await query;

      if (error) throw error;

      // Fetch services for each booking
      const bookingsWithServices = await Promise.all(
        (data || []).map(async (booking) => {
          const { data: services } = await supabase
            .from('services')
            .select('*')
            .in('id', booking.service_ids);

          return {
            ...booking,
            services: services || [],
          };
        })
      );

      setBookings(bookingsWithServices);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData: {
    salon_id: string;
    service_ids: string[];
    staff_id?: string;
    booking_date: string;
    start_time: string;
    end_time: string;
    total_price: number;
    notes?: string;
  }) => {
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('bookings')
      .insert({
        user_id: user.id,
        ...bookingData,
      })
      .select()
      .single();

    if (error) throw error;

    // Create notification for salon owner
    const { data: salon } = await supabase
      .from('salons')
      .select('owner_id, name')
      .eq('id', bookingData.salon_id)
      .single();

    if (salon) {
      await supabase
        .from('notifications')
        .insert({
          user_id: salon.owner_id,
          type: 'new_booking',
          title: 'Nova Reserva',
          message: `Nova reserva recebida para ${salon.name}`,
          data: { booking_id: data.id },
        });
    }

    await fetchBookings();
    return data;
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', bookingId);

    if (error) throw error;

    // Create notification for client
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      await supabase
        .from('notifications')
        .insert({
          user_id: booking.user_id,
          type: 'booking_status_changed',
          title: 'Estado da Reserva Alterado',
          message: `Sua reserva foi ${status === 'confirmed' ? 'confirmada' : status === 'cancelled' ? 'cancelada' : 'atualizada'}`,
          data: { booking_id: bookingId },
        });
    }

    await fetchBookings();
  };

  const cancelBooking = async (bookingId: string) => {
    await updateBookingStatus(bookingId, 'cancelled');
  };

  const confirmBooking = async (bookingId: string) => {
    await updateBookingStatus(bookingId, 'confirmed');
  };

  return {
    bookings,
    loading,
    error,
    createBooking,
    updateBookingStatus,
    cancelBooking,
    confirmBooking,
    refetch: fetchBookings,
  };
};