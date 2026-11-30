'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Plus, MessageSquare, Compass } from 'lucide-react';

export function AssistantLayout({ children, activeId }: { children: React.ReactNode; activeId?: string }) {
  const savedThreads = [
    { id: 'chat-1', title: 'Ladakh & Pangong Expedition', meta: 'Himalayas • 5 Days' },
    { id: 'chat-2', title: 'Spiti Valley Budget Optimization', meta: 'Himachal • 6 Days' },
    { id: 'chat-3', title: 'Hampi & Goa Heritage Trail', meta: 'Karnataka • 4 Days' },
  ];

  return (
    <div className="flex h-[calc(100vh-3.5rem)] bg-[#050B16] text-white overflow-hidden">
      {/* Sidebar - Conversation List */}
      <div className="w-64 border-r border-white/10 hidden md:flex flex-col bg-[#060E1F] shrink-0">
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ROAMIQ Copilot</span>
          </div>
          <Link
            href="/ai/assistant"
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-[#050B16] rounded-xl text-xs font-bold transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Copilot Chat</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Recent Threads
          </div>
          {savedThreads.map((t) => {
            const active = activeId === t.id;
            return (
              <Link
                key={t.id}
                href={`/ai/assistant/${t.id}`}
                className={`block p-2.5 rounded-xl text-xs transition-all border ${
                  active
                    ? 'bg-cyan-500/15 border-cyan-400/30 text-white'
                    : 'bg-transparent border-transparent text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold truncate">
                  <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span className="truncate">{t.title}</span>
                </div>
                <span className="text-[10px] text-slate-500 pl-5 block mt-0.5">{t.meta}</span>
              </Link>
            );
          })}
        </div>

        <div className="p-3 border-t border-white/10">
          <Link
            href="/ai/planner"
            className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Full Itinerary Builder</span>
            </span>
            <span className="text-cyan-400">→</span>
          </Link>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        <header className="h-14 border-b border-white/10 flex items-center px-6 justify-between bg-[#071124]/90 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <h1 className="text-sm font-bold text-white truncate">
              {activeId ? `Copilot Session` : 'New Copilot Session'}
            </h1>
            <span className="hidden sm:inline-flex text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-400 border border-white/10">
              {activeId}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <Link href="/explore" className="hover:text-cyan-300 transition-colors">
              69 India Hubs
            </Link>
            <Link href="/ai/planner" className="px-3 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white font-semibold transition-colors">
              Itinerary Mode
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-hidden relative">
          {children}
        </main>
      </div>
    </div>
  );
}
