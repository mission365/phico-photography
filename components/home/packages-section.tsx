import type { PackageItem } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
export function PackagesSection({ items }: { items: PackageItem[] }) {
  return <section id="packages" className="section-shell"><SectionTitle eyebrow="Packages" title="Structured options for intimate events, full wedding days, and premium coverage." /><div className="grid gap-6 lg:grid-cols-3">{items.map((item) => <article key={item.id} className={`rounded-[28px] p-8 shadow-soft ${item.is_featured ? 'bg-phico-charcoal text-white' : 'bg-white'}`}><p className="text-sm uppercase tracking-[0.2em] text-phico-taupe">{item.category}</p><h3 className="mt-3 text-2xl font-semibold">{item.name}</h3><p className="mt-4 text-4xl font-semibold">{formatCurrency(item.price)}</p><ul className="mt-6 space-y-3 text-sm">{item.features.map((feature) => <li key={feature}>• {feature}</li>)}</ul><div className="mt-8"><Button href="#book" className={item.is_featured ? 'bg-white text-phico-charcoal' : ''}>Book This Package</Button></div></article>)}</div></section>;
}
