'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Plus, Search, CalendarCheck, Wallet, BookMarked, Map, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

export function FloatingAssistant() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');

  const actions = [
    { icon: Plus, label: 'New Trip', onClick: () => { setIsOpen(false); router.push('/trips/new'); } },
    { icon: Search, label: 'Explore India', onClick: () => { setIsOpen(false); router.push('/explore'); } },
    { icon: CalendarCheck, label: 'Bookings', onClick: () => { setIsOpen(false); router.push('/reservations'); } },
    { icon: Wallet, label: 'My Trips', onClick: () => { setIsOpen(false); router.push('/trips'); } },
    { icon: BookMarked, label: 'Collections', onClick: () => { setIsOpen(false); router.push('/collections'); } },
    { icon: Map, label: 'AI Planner', onClick: () => { setIsOpen(false); router.push('/ai/planner'); } },
  ];

  const aiSuggestions = [
    { label: '5-day Leh & Pangong Tso Himalayan expedition', dest: 'Leh & Ladakh' },
    { label: '3-day Hampi UNESCO ruins & boulder sunset trail', dest: 'Hampi' },
    { label: '4-day Meghalaya living root bridges & Dawki', dest: 'Shillong & Cherrapunji' },
    { label: '3-day Ooty & Nilgiri Toy Train heritage escape', dest: 'Ooty (Nilgiris)' },
  ];

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    const query = prompt.trim();
    setPrompt('');
    setIsOpen(false);
    router.push(`/ai/planner?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="mb-4 bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-2xl shadow-[#0A1428]/20 rounded-3xl w-[350px] overflow-hidden"
          >
            {/* Midnight Navy Header */}
            <div className="bg-gradient-to-br from-[#060E1F] via-[#0B1933] to-[#0D2142] p-5 text-white relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-28 h-28 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between mb-1.5 relative z-10">
                <div className="flex items-center gap-2 font-black text-base">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>ROAMIQ Copilot</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/15 p-1.5 rounded-full transition-colors cursor-pointer"
                  aria-label="Close assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-cyan-200/80 text-xs relative z-10">
                Instant India trip planning &amp; live AI chat
              </p>
            </div>

            {/* AI Suggestions */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/70">
              <div className="flex items-center justify-between mb-2.5">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Instant Trip Ideas
                </h5>
                <button
                  onClick={() => { setIsOpen(false); router.push('/ai/assistant'); }}
                  className="text-[11px] font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Full Chat</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                {aiSuggestions.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => {
                      setIsOpen(false);
                      router.push(`/ai/planner?destination=${encodeURIComponent(s.dest)}`);
                    }}
                    className="text-left text-xs font-semibold text-slate-700 bg-white border border-slate-200/80 py-2.5 px-3 rounded-xl hover:border-cyan-400/60 hover:text-[#0A1428] hover:bg-cyan-50/40 transition-all shadow-2xs cursor-pointer"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="p-4">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
                Quick Actions
              </h5>
              <div className="grid grid-cols-3 gap-2">
                {actions.map((action, i) => (
                  <button
                    key={i}
                    onClick={action.onClick}
                    className="flex flex-col items-center justify-center p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center mb-1.5 group-hover:bg-cyan-50 transition-colors">
                      <action.icon className="w-4 h-4 text-slate-600 group-hover:text-cyan-600 transition-colors" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 text-center leading-tight">
                      {action.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleAskSubmit} className="p-4 pt-0">
              <div className="relative">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ask ROAMIQ Copilot (e.g. Spiti Valley)..."
                  className="w-full bg-slate-100 border border-slate-200 py-2.5 pl-4 pr-11 rounded-2xl text-xs font-medium text-[#0A1428] focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-hidden"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 w-8 h-8 rounded-xl bg-[#0A1428] text-cyan-400 flex items-center justify-center shadow-sm hover:bg-[#11213E] transition-colors cursor-pointer"
                  aria-label="Send query"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#0A1428] hover:bg-[#11213E] text-cyan-400 border border-cyan-400/30 shadow-2xl shadow-[#0A1428]/35 flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Toggle ROAMIQ Copilot"
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <Sparkles className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}
