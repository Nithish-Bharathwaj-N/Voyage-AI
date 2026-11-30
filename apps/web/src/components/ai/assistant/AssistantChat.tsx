'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, User, Compass, Wallet, ShieldCheck } from 'lucide-react';
import type { AssistantMessage } from '@/lib/ai/assistant/types';
import type { WorkflowState } from '@/lib/ai/workflows/types';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

export function UserBubble({ message }: { message: AssistantMessage }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: APPLE_EASE }}
      className="flex w-full justify-end my-3"
    >
      <div className="flex items-end gap-2.5 max-w-[82%]">
        <div className="bg-cyan-500 text-[#050B16] px-4 py-3 rounded-2xl rounded-br-sm shadow-lg shadow-cyan-500/15">
          <p className="text-sm font-semibold leading-relaxed">{message.content}</p>
          <span className="text-[10px] text-[#050B16]/70 font-medium mt-1.5 block text-right">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mb-1">
          <User className="w-3.5 h-3.5 text-cyan-300" />
        </div>
      </div>
    </motion.div>
  );
}

export function AssistantBubble({
  message,
  onFollowUpClick,
}: {
  message: AssistantMessage;
  onFollowUpClick?: (text: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: APPLE_EASE }}
      className="flex w-full justify-start my-3"
    >
      <div className="flex items-start gap-2.5 max-w-[85%]">
        <div className="w-7 h-7 rounded-full bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0 mt-1">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        </div>
        <div className="bg-[#0D1A33] text-slate-100 p-4 rounded-2xl rounded-tl-sm shadow-xl border border-white/10">
          <p className="text-sm font-normal leading-relaxed whitespace-pre-wrap">{message.content}</p>

          {message.actions && message.actions.length > 0 && (
            <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2">
              {message.actions.map((act) => (
                <span
                  key={act.id}
                  className="text-[11px] font-semibold px-2.5 py-1 bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 rounded-lg"
                >
                  Action: {act.type}
                </span>
              ))}
            </div>
          )}

          {message.followUps && message.followUps.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {message.followUps.map((f, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onFollowUpClick?.(f)}
                  className="text-xs px-3 py-1.5 bg-white/[0.06] hover:bg-cyan-500/20 text-cyan-300 border border-white/10 hover:border-cyan-400/40 rounded-full transition-colors cursor-pointer"
                >
                  {f}
                </button>
              ))}
            </div>
          )}

          <span className="text-[10px] text-slate-500 mt-2 block">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function StreamingBubble({ content }: { content: string }) {
  return (
    <div className="flex w-full justify-start my-3">
      <div className="flex items-start gap-2.5 max-w-[85%]">
        <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0 mt-1">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        </div>
        <div className="bg-[#0D1A33] text-slate-100 p-4 rounded-2xl rounded-tl-sm shadow-xl border border-cyan-400/30">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {content}
            <span className="inline-block w-1.5 h-4 ml-1 bg-cyan-400 animate-pulse align-middle rounded-xs" />
          </p>
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator({ status }: { status?: WorkflowState }) {
  const label =
    status === 'VALIDATING'
      ? 'Analyzing travel context & feasibility...'
      : status === 'EXECUTING_AI'
        ? 'Synthesizing routes, budgets & recommendations...'
        : 'ROAMIQ Copilot is thinking...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex w-full justify-start my-3"
    >
      <div className="flex items-center gap-3 bg-[#0D1A33]/90 px-4 py-3 rounded-2xl rounded-tl-sm border border-cyan-400/25 shadow-lg">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <span className="text-xs font-medium text-cyan-200/90">{label}</span>
      </div>
    </motion.div>
  );
}

export function CopilotIntelligenceCard({
  matchedDestinations,
  onSelectPrompt,
  onOpenPlanner,
}: {
  matchedDestinations: any[];
  onSelectPrompt: (prompt: string) => void;
  onOpenPlanner: (destName: string) => void;
}) {
  if (!matchedDestinations.length) return null;
  const primary = matchedDestinations[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: APPLE_EASE }}
      className="my-4 rounded-2xl bg-gradient-to-br from-[#0B172E] to-[#071124] border border-cyan-400/20 p-4 space-y-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-cyan-400">
          <Compass className="w-3.5 h-3.5" />
          <span>Live Destination Intelligence</span>
        </div>
        <button
          type="button"
          onClick={() => onOpenPlanner(primary.name)}
          className="text-xs font-bold text-cyan-300 hover:text-cyan-200 cursor-pointer"
        >
          Build Itinerary →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.07]">
          <span className="text-slate-400 text-[10px] uppercase font-bold block">Recommended Hub</span>
          <span className="text-white font-bold mt-0.5 block">{primary.name}</span>
          <span className="text-cyan-300/80 text-[11px]">{primary.state}</span>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.07]">
          <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
            <Wallet className="w-3 h-3 text-cyan-400" /> Budget Tier
          </span>
          <span className="text-white font-bold mt-0.5 block">{primary.budget || 'Mid-range'}</span>
          <span className="text-slate-400 text-[11px]">~₹3,500–₹6,000 / day</span>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.07]">
          <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" /> Feasibility
          </span>
          <span className="text-emerald-300 font-bold mt-0.5 block">Verified Route</span>
          <span className="text-slate-400 text-[11px]">{primary.category || 'All Season'}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1">
        <button
          type="button"
          onClick={() => onSelectPrompt(`Break down a 3-day budget for ${primary.name} in INR`)}
          className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-cyan-500/20 text-slate-200 border border-white/10 transition-colors cursor-pointer"
        >
          Budget breakdown for {primary.name}
        </button>
        <button
          type="button"
          onClick={() => onSelectPrompt(`Check travel feasibility, permits, and best season for ${primary.name}`)}
          className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-cyan-500/20 text-slate-200 border border-white/10 transition-colors cursor-pointer"
        >
          Permits &amp; feasibility
        </button>
      </div>
    </motion.div>
  );
}
