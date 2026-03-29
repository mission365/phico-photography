import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Phico-Photography', description: 'Luxury cinematic photography business platform.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
