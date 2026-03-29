import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
interface Props { children: ReactNode; href?: string; className?: string; }
export function Button({ children, href, className }: Props) {
  const styles = cn('inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition bg-phico-charcoal text-white hover:opacity-90 shadow-soft', className);
  if (href) return <Link href={href} className={styles}>{children}</Link>;
  return <button className={styles}>{children}</button>;
}
