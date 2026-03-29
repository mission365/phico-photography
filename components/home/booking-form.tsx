'use client';
import { useActionState } from 'react';
import { createBooking } from '@/lib/actions/booking';
import { SectionTitle } from '@/components/ui/section-title';
import type { PackageItem } from '@/types';
const initialState = { success: false, message: '' };
export function BookingForm({ packages }: { packages: PackageItem[] }) {
  const [state, formAction, pending] = useActionState(createBooking, initialState);
  return <section id="book" className="section-shell"><div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"><div><SectionTitle eyebrow="Book Your Day" title="Tell us about your event." description="Share your date, preferred package, and vision. We will get back with a curated response." /></div><form action={formAction} className="rounded-[28px] bg-white p-8 shadow-soft"><div className="grid gap-5 md:grid-cols-2"><input name="name" required placeholder="Full name" className="rounded-2xl border border-black/10 px-4 py-3" /><input name="email" required type="email" placeholder="Email address" className="rounded-2xl border border-black/10 px-4 py-3" /><input name="phone" required placeholder="Phone number" className="rounded-2xl border border-black/10 px-4 py-3" /><input name="event_date" required type="date" className="rounded-2xl border border-black/10 px-4 py-3" /><select name="package_id" className="rounded-2xl border border-black/10 px-4 py-3 md:col-span-2"><option value="">Select package</option>{packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><textarea name="message" placeholder="Tell us about your day" rows={5} className="rounded-2xl border border-black/10 px-4 py-3 md:col-span-2" /></div><button disabled={pending} className="mt-6 rounded-full bg-phico-charcoal px-6 py-3 text-sm font-medium text-white">{pending ? 'Sending...' : 'Submit Booking'}</button>{state.message ? <p className="mt-4 text-sm text-black/70">{state.message}</p> : null}</form></div></section>;
}
