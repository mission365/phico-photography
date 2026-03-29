import Image from 'next/image';
import type { GalleryImage } from '@/types';
import { SectionTitle } from '@/components/ui/section-title';
export function PhotosSection({ items }: { items: GalleryImage[] }) {
  return <section id="photos" className="section-shell"><SectionTitle eyebrow="Photos" title="Selected frames from love stories, portraits, and celebrations." /><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{items.map((item) => <article key={item.id} className="overflow-hidden rounded-[28px] bg-white shadow-soft"><div className="relative h-80"><Image src={item.image_url} alt={item.title} fill className="object-cover" /></div><div className="p-6"><p className="text-sm uppercase tracking-[0.2em] text-phico-taupe">{item.category}</p><h3 className="mt-2 text-xl font-semibold">{item.title}</h3><button className="mt-4 text-sm font-medium underline underline-offset-4">View</button></div></article>)}</div></section>;
}
