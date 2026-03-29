import type { FilmItem, GalleryImage, PackageItem, PricingRule } from '@/types';
export const packages: PackageItem[] = [
  { id: 'pkg-budget', name: 'Essential Memories', category: 'budget', price: 18000, features: ['5-hour coverage', '1 photographer', 'Basic edits', 'Online gallery'] },
  { id: 'pkg-mid', name: 'Signature Story', category: 'mid-tier', price: 45000, features: ['8-hour coverage', 'Photo + film team', 'Premium edits', 'Highlight reel'] },
  { id: 'pkg-premium', name: 'Legacy Collection', category: 'premium', price: 85000, is_featured: true, features: ['10-hour coverage', 'Chief photographer', 'Cinematic film', 'Luxury album'] }
];
export const gallery: GalleryImage[] = [
  { id: 'g1', title: 'Golden Hour Nikah', category: 'Wedding', image_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g2', title: 'Timeless Bridal Portrait', category: 'Portrait', image_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g3', title: 'Story in Motion', category: 'Cinematic', image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80' }
];
export const films: FilmItem[] = [
  { id: 'f1', title: 'A Wedding Film in Dhaka', thumbnail_url: gallery[0].image_url, video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'f2', title: 'The Quietest Love Story', thumbnail_url: gallery[1].image_url, video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
];
export const pricingRules: PricingRule[] = [
  { event_type: 'single_day', duration_hours: 5, team_key: 'sp_sc', team_label: '1 Senior Photographer + 1 Senior Cinematographer', location: 'Dhaka', base_price: 30000, per_extra_day_charge: 20000 },
  { event_type: 'single_day', duration_hours: 8, team_key: 'cp_sc', team_label: '1 Chief Photographer + 1 Senior Cinematographer', location: 'Dhaka', base_price: 50000, per_extra_day_charge: 32000, is_highlighted: true },
  { event_type: 'single_day', duration_hours: 10, team_key: '2sp_2sc', team_label: '2 Senior Photographers + 2 Senior Cinematographers', location: 'Dhaka', base_price: 70000, per_extra_day_charge: 46000 },
  { event_type: 'multiple_days', duration_hours: 8, team_key: 'cp_sp_sc', team_label: '1 Chief + 1 Senior Photographer + 1 Senior Cinematographer', location: 'Dhaka', base_price: 62000, per_extra_day_charge: 40000 }
];
