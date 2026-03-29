import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle } from 'lucide-react';
import type { FilmItem } from '@/types';
import { SectionTitle } from '@/components/ui/section-title';
export function FilmsSection({ items }: { items: FilmItem[] }) {
  return <section id="films" className="section-shell"><SectionTitle eyebrow="Films" title="Short wedding films made to be felt, not just watched." /><div className="grid gap-6 lg:grid-cols-2">{items.map((item) => <article key={item.id} className="overflow-hidden rounded-[28px] bg-white shadow-soft"><div className="relative h-80"><Image src={item.thumbnail_url} alt={item.title} fill className="object-cover" /><div className="absolute inset-0 flex items-center justify-center bg-black/25"><Link href={item.video_url} className="rounded-full bg-white p-4 text-phico-charcoal"><PlayCircle className="size-10" /></Link></div></div><div className="p-6"><h3 className="text-xl font-semibold">{item.title}</h3></div></article>)}</div></section>;
}
