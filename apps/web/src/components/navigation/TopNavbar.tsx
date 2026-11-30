"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/icons/Icon';
import { Button } from '../ui/Button';
import { useAuth } from '@/providers/AuthProvider';
import { useSearch } from '@/components/search/SearchProvider';
import { useUiStore } from '@/store/useUiStore';

interface TopNavbarProps {
  user?: { name: string; email: string; avatarUrl?: string };
}

export function TopNavbar({ user: propUser }: TopNavbarProps) {
  const router = useRouter();
  const { user: authUser } = useAuth();
  const { setIsOpen: setSearchOpen } = useSearch();
  const { toggleSidebar } = useUiStore();

  const userName = authUser?.user_metadata?.full_name || authUser?.user_metadata?.name || propUser?.name || authUser?.email?.split('@')[0] || 'Traveler';
  const initials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().substring(0, 2);

  return (
    <header className="h-14 shrink-0 flex items-center justify-between px-4 lg:px-8 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden shrink-0 text-slate-700"
          onClick={() => toggleSidebar()}
          title="Toggle Navigation Menu"
        >
          <Icon name="Menu" />
        </Button>
        <button
          onClick={() => router.push('/dashboard')}
          className="font-black tracking-tight text-base text-[#0A1428] hidden sm:inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span>ROAMIQ</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <Button
          size="sm"
          className="hidden md:flex gap-1.5 h-9 px-4 bg-[#0A1428] hover:bg-[#11213E] text-white rounded-xl shadow-sm cursor-pointer font-semibold text-xs transition-all"
          onClick={() => router.push('/trips/new')}
        >
          <Icon name="Plus" size={14} className="text-cyan-400" /> Create Trip
        </Button>

        <div
          className="relative hidden md:flex items-center cursor-pointer group"
          onClick={() => setSearchOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') setSearchOpen(true); }}
        >
          <Icon name="Search" size={15} className="absolute left-3 text-slate-400 group-hover:text-cyan-600 transition-colors" />
          <div className="h-9 w-64 rounded-xl border border-slate-200 bg-slate-50/80 px-9 py-1.5 text-xs text-slate-500 group-hover:bg-white group-hover:border-cyan-500/40 transition-all flex items-center justify-between">
            <span>Search destinations...</span>
            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-slate-200 bg-white px-1.5 font-mono text-[10px] font-medium text-slate-400">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full text-slate-500 hover:text-[#0A1428] hover:bg-slate-100 relative"
          onClick={() => router.push('/history')}
          title="Notifications & History"
        >
          <Icon name="Bell" size={18} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-cyan-500 ring-2 ring-white" />
        </Button>

        <div
          onClick={() => router.push('/profile')}
          title={`Profile (${userName})`}
          className="h-8 w-8 rounded-full bg-[#0A1428] border border-cyan-500/30 flex items-center justify-center text-cyan-300 text-xs font-bold shrink-0 shadow-xs cursor-pointer hover:scale-105 transition-transform"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
