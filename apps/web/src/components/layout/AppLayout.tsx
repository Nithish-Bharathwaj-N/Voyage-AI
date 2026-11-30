'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Compass, Sparkles, Bookmark, Users } from 'lucide-react';
import { TopNavbar } from '../navigation/TopNavbar';
import { Sidebar } from '../navigation/Sidebar';
import { useUiStore } from '@/store/useUiStore';

interface AppLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  navbar?: React.ReactNode;
  noPadding?: boolean;
}

const MOBILE_DOCK_ITEMS = [
  { label: 'Home', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Explore', href: '/explore', icon: Compass },
  { label: 'AI Plan', href: '/ai/planner', icon: Sparkles },
  { label: 'Trips', href: '/trips', icon: Bookmark },
  { label: 'Groups', href: '/groups', icon: Users },
];

export function AppLayout({ children, sidebar, navbar, noPadding = false }: AppLayoutProps) {
  const { sidebarOpen, setSidebarOpen } = useUiStore();
  const pathname = usePathname();

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#060E1F]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-20 md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      {sidebar !== undefined ? sidebar : <Sidebar />}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-[#F6F8FC] md:rounded-l-[2rem] md:border-y md:border-l md:border-white/10 md:shadow-2xl md:my-1.5 z-10">
        {navbar !== undefined ? navbar : <TopNavbar />}

        <main className={`flex flex-col flex-1 ${noPadding ? 'overflow-hidden' : 'overflow-y-auto overflow-x-hidden pb-20 md:pb-0'}`}>
          <div className={`mx-auto flex flex-col flex-1 ${noPadding ? 'w-full max-w-none' : 'w-full'}`}>
            {children}
          </div>
        </main>

        {/* Sleek Mobile Bottom Navigation Dock */}
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#060E1F]/95 backdrop-blur-xl border-t border-white/10 px-2 py-1.5 flex items-center justify-around"
        >
          {MOBILE_DOCK_ITEMS.map((item) => {
            const active = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-colors ${
                  active ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
