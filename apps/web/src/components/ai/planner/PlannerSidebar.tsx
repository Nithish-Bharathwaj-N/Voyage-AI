'use client';

import React from 'react';
import Link from 'next/link';
import { Plus, Compass, Sparkles } from 'lucide-react';

interface PlannerSidebarProps {
  activeSessionId?: string;
}

export function PlannerSidebar({ activeSessionId }: PlannerSidebarProps) {
  const recentTemplates = [
    { id: 'ooty', name: 'Ooty & Nilgiri Toy Train', meta: 'Tamil Nadu • 3 Days' },
    { id: 'hampi', name: 'Hampi UNESCO Ruins', meta: 'Karnataka • 3 Days' },
    { id: 'spiti-valley', name: 'Spiti Valley Expedition', meta: 'Himachal • 6 Days' },
    { id: 'shillong-cherrapunji', name: 'Meghalaya Root Bridges', meta: 'Meghalaya • 4 Days' },
  ];

  return (
    <div className="w-64 border-r border-slate-200 bg-white hidden md:flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-slate-100">
        <Link
          href="/ai/planner"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Trip Plan</span>
        </Link>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-6">
        <div>
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
            Popular India Plans
          </h4>
          <div className="flex flex-col gap-1.5">
            {recentTemplates.map((trip) => (
              <Link
                key={trip.id}
                href={`/ai/planner?destination=${encodeURIComponent(trip.name.split(' ')[0])}`}
                className={`p-2.5 rounded-xl transition-colors text-sm flex flex-col gap-0.5 ${
                  activeSessionId === trip.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="font-bold text-xs truncate">{trip.name}</span>
                <span className="text-[11px] text-slate-400">{trip.meta}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>69+ Destinations Ready</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Every plan includes real timings, regional food, and budget estimates.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline"
          >
            <Compass className="w-3 h-3" />
            <span>Browse All 23 States</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
