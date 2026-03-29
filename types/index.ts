export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export interface PackageItem { id: string; name: string; category: 'budget' | 'mid-tier' | 'premium' | 'single-service'; price: number; features: string[]; is_featured?: boolean; }
export interface GalleryImage { id: string; title: string; category: string; image_url: string; }
export interface FilmItem { id: string; title: string; thumbnail_url: string; video_url: string; }
export interface PricingRule { event_type: 'single_day' | 'multiple_days'; duration_hours: 5 | 8 | 10; team_key: string; team_label: string; location: string; base_price: number; per_extra_day_charge: number; is_highlighted?: boolean; }
export interface BookingInput { name: string; email: string; phone: string; event_date: string; package_id?: string; message?: string; quoted_price?: number; }
