'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
const links = [['About', '#about'], ['Budget Calculator', '#budget-calculator'], ['Photos', '#photos'], ['Films', '#films'], ['Packages', '#packages'], ['Book Your Day', '#book']];
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 20); onScroll(); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <header className={cn('fixed inset-x-0 top-0 z-50 transition', scrolled ? 'bg-white/90 shadow-soft backdrop-blur-xl' : 'bg-transparent')}><nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"><Link href="/" className="text-lg font-semibold tracking-[0.18em]">PHICO</Link><div className="hidden gap-6 text-sm text-black/80 md:flex">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><a href="#book" className="rounded-full border border-black/10 bg-phico-charcoal px-4 py-2 text-sm text-white">Book Now</a></nav></header>;
}
