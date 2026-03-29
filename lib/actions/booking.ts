'use server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
const bookingSchema = z.object({ name: z.string().min(2), email: z.string().email(), phone: z.string().min(6), event_date: z.string().min(1), package_id: z.string().optional(), message: z.string().optional(), quoted_price: z.coerce.number().optional() });
export async function createBooking(_: unknown, formData: FormData) {
  const payload = bookingSchema.parse({ name: formData.get('name'), email: formData.get('email'), phone: formData.get('phone'), event_date: formData.get('event_date'), package_id: formData.get('package_id') || undefined, message: formData.get('message') || undefined, quoted_price: formData.get('quoted_price') || undefined });
  try {
    const supabase = await createClient();
    const { error } = await supabase.from('bookings').insert({ ...payload, status: 'pending' });
    if (error) return { success: false, message: error.message };
    return { success: true, message: 'Booking submitted successfully.' };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : 'Failed to submit booking.' };
  }
}
