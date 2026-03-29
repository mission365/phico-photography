interface Props { eyebrow: string; title: string; description?: string; }
export function SectionTitle({ eyebrow, title, description }: Props) {
  return <div className="mb-10 max-w-3xl"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-phico-taupe">{eyebrow}</p><h2 className="text-3xl font-semibold tracking-tight text-phico-charcoal sm:text-5xl">{title}</h2>{description ? <p className="mt-4 text-base leading-7 text-black/70 sm:text-lg">{description}</p> : null}</div>;
}
