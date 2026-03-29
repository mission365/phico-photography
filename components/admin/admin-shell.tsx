import type { ReactNode } from 'react';
import { AdminSidebar } from '@/components/admin/sidebar';
export function AdminShell({ children }: { children: ReactNode }) { return <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]"><AdminSidebar /><div className="bg-[#f7f3ec] p-6 lg:p-10">{children}</div></div>; }
