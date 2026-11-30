'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Compass, Bookmark, History, Settings, User,
  LayoutDashboard, Sparkles, Plus, Command, LogOut,
  BookMarked, CalendarCheck, PanelLeftClose, PanelLeftOpen, Trophy, Users
} from 'lucide-react';
import { useUiStore } from '@/store/useUiStore';
import { useSearch } from '@/components/search/SearchProvider';
import { createClient } from '@/utils/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/utils/cn';

const NAV_GROUPS = [
  {
    title: 'Core',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Explore', href: '/explore', icon: Compass },
      { label: 'AI Planner', href: '/ai/planner', icon: Sparkles },
    ]
  },
  {
    title: 'My Travel',
    items: [
      { label: 'My Trips', href: '/trips', icon: Bookmark },
      { label: 'My Groups', href: '/groups', icon: Users },
      { label: 'Collections', href: '/collections', icon: BookMarked },
      { label: 'Reservations', href: '/reservations', icon: CalendarCheck },
    ]
  },
  {
    title: 'Insights',
    items: [
      { label: 'Statistics', href: '/stats', icon: Trophy },
      { label: 'History', href: '/history', icon: History },
    ]
  },
  {
    title: 'Account',
    items: [
      { label: 'Profile', href: '/profile', icon: User },
    ]
  }
];

export function Sidebar({ user }: { user?: { name: string; email: string } }) {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen, setCommandPaletteOpen } = useUiStore();
  const { setIsOpen: setSearchOpen } = useSearch();
  const router = useRouter();

  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const displayName = user?.name || 'Traveler';
  const initials = user?.name ? user.name.slice(0, 2).toUpperCase() : 'AI';

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success('Signed out successfully');
    router.push('/');
  };

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      className={cn(
        'bg-[#060E1F] text-slate-200 border-r border-white/10 flex flex-col h-screen font-sans shrink-0 fixed md:relative z-30 transition-transform md:translate-x-0 select-none',
        !sidebarOpen && '-translate-x-full md:translate-x-0'
      )}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between shrink-0 border-b border-white/[0.06]">
        <Link href="/dashboard" className={cn('flex items-center space-x-3 group', isCollapsed && 'justify-center w-full')}>
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center text-[#060E1F] font-black text-sm shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1.5"
            >
              <span className="font-black text-white text-lg tracking-tight">ROAMIQ</span>
              <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-md bg-cyan-500/15 text-cyan-300 border border-cyan-400/20">
                3.0
              </span>
            </motion.div>
          )}
        </Link>

        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Collapse sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="mx-auto mt-3 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          title="Expand sidebar"
        >
          <PanelLeftOpen className="w-5 h-5" />
        </button>
      )}

      {/* Global Search Button */}
      <div className="px-3 mt-4 mb-2 shrink-0">
        <button
          onClick={() => {
            setSearchOpen(true);
            setCommandPaletteOpen(true);
          }}
          className={cn(
            'w-full flex items-center bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] hover:border-cyan-400/30 text-slate-300 rounded-xl transition-all group',
            isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5 space-x-3'
          )}
        >
          <Command className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" />
          {!isCollapsed && (
            <>
              <span className="text-sm font-medium flex-1 text-left text-slate-300 group-hover:text-white">Search</span>
              <kbd className="hidden md:flex items-center space-x-0.5 text-[10px] font-bold text-slate-400 bg-white/[0.07] px-1.5 py-0.5 rounded border border-white/10">
                <span>⌘</span><span>K</span>
              </kbd>
            </>
          )}
        </button>
      </div>

      {/* Smart Context Area */}
      {!isCollapsed && pathname !== '/ai/planner' && (
        <div className="px-3 py-2 shrink-0">
          <Link
            href="/ai/planner"
            className="flex flex-col p-3.5 bg-gradient-to-br from-[#0F2347] to-[#091731] border border-cyan-400/20 rounded-2xl text-white shadow-lg shadow-black/20 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all group relative overflow-hidden"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-cyan-400/15 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center space-x-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">AI Copilot</span>
            </div>
            <span className="text-sm font-bold text-white">Plan next journey</span>
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-300">
              <Plus className="w-4 h-4" />
            </div>
          </Link>
        </div>
      )}

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-2 scrollbar-none">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="mb-5">
            {!isCollapsed && (
              <h4 className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {group.title}
              </h4>
            )}
            <nav className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      'relative flex items-center rounded-xl text-sm font-medium transition-colors group',
                      isCollapsed ? 'justify-center p-3' : 'px-3 py-2.5 space-x-3',
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    )}
                    title={isCollapsed ? item.label : undefined}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-cyan-500/15 border border-cyan-400/25 rounded-xl"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}

                    <item.icon className={cn(
                      'w-4 h-4 shrink-0 relative z-10 transition-transform',
                      isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200 group-hover:scale-105'
                    )} />

                    {!isCollapsed && (
                      <span className="relative z-10 truncate">{item.label}</span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* User Profile / Bottom Actions */}
      <div className="p-3 mt-auto shrink-0 border-t border-white/[0.06] bg-[#040A17]">
        {!isCollapsed && (
          <Link
            href="/settings"
            className="flex items-center space-x-3 px-3 py-2 mb-2 rounded-xl text-sm font-medium text-slate-400 hover:bg-white/[0.06] hover:text-white transition-all group"
          >
            <Settings className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            <span>Settings</span>
          </Link>
        )}

        <div className={cn(
          'flex items-center rounded-xl bg-white/[0.04] border border-white/10 p-2',
          isCollapsed ? 'flex-col space-y-3' : 'space-x-3'
        )}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-xs font-black text-[#060E1F] shrink-0">
            {initials}
          </div>

          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{displayName}</p>
              <p className="text-[10px] font-medium text-cyan-400/80 truncate">Explorer Level</p>
            </div>
          )}

          <button
            onClick={handleSignOut}
            className={cn(
              'text-slate-400 hover:text-rose-400 transition-colors p-1.5 rounded-lg hover:bg-rose-500/10',
              isCollapsed && 'mt-1'
            )}
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
