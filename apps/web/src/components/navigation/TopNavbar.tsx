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
    <header className="h-14 shrink-0 flex items-center justify-between px-4 lg:px-8 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden shrink-0"
          onClick={() => toggleSidebar()}
          title="Toggle Navigation Menu"
        >
          <Icon name="Menu" />
        </Button>
        <button 
          onClick={() => router.push('/dashboard')}
          className="font-semibold tracking-tight text-sm text-foreground hidden sm:inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          ROAMIQ
        </button>
      </div>

      <div className="flex items-center gap-3">
        <Button 
          size="sm" 
          className="hidden md:flex gap-1.5 h-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm cursor-pointer"
          onClick={() => router.push('/trips/new')}
        >
          <Icon name="Plus" size={14} /> Create
        </Button>

        <div 
          className="relative hidden md:flex items-center cursor-pointer group"
          onClick={() => setSearchOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') setSearchOpen(true); }}
        >
          <Icon name="Search" size={16} className="absolute left-2.5 text-muted-foreground group-hover:text-foreground transition-colors" />
          <div className="h-8 w-56 rounded-md border border-input bg-muted/30 px-8 py-1.5 text-xs text-muted-foreground group-hover:bg-muted/50 transition-colors flex items-center justify-between">
            Search trips, places...
            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="shrink-0 rounded-full text-muted-foreground hover:text-foreground relative"
          onClick={() => router.push('/history')}
          title="Notifications & History"
        >
          <Icon name="Bell" size={18} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary ring-2 ring-background"></span>
        </Button>
        
        <div 
          onClick={() => router.push('/profile')}
          title={`Profile (${userName})`}
          className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0 shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
