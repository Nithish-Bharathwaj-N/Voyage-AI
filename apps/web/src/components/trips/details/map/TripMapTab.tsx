'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { cn } from '@/utils/cn';

interface TripMapTabProps {
  trip: any;
}

export function TripMapTab({ trip }: TripMapTabProps) {
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);
  const [travelMode, setTravelMode] = useState<'driving' | 'transit' | 'walking'>('driving');

  const dayPlans = trip.dayPlans || [];
  const activeDay = dayPlans[selectedDayIdx] || dayPlans[0];
  const activities = activeDay?.activities || [];

  const travelModeSpeeds = {
    walking: { speedKmh: 4.5, icon: 'Navigation', label: 'Walking' },
    transit: { speedKmh: 25, icon: 'Navigation', label: 'Transit' },
    driving: { speedKmh: 40, icon: 'Navigation', label: 'Driving' },
  };

  return (
    <div className="space-y-6">
      {/* Map Control Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Active Day:</span>
          {dayPlans.map((dp: any, idx: number) => (
            <button
              key={dp.id || idx}
              onClick={() => setSelectedDayIdx(idx)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                selectedDayIdx === idx
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              )}
            >
              Day {idx + 1}
            </button>
          ))}
        </div>

        {/* Travel Mode Selector */}
        <div className="flex items-center gap-1 bg-black/30 p-1 rounded-xl border border-white/10">
          {(['driving', 'transit', 'walking'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setTravelMode(mode)}
              className={cn(
                "px-3 py-1 text-xs rounded-lg font-medium capitalize transition-colors flex items-center gap-1.5",
                travelMode === mode
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon name={travelModeSpeeds[mode].icon as any} size={12} />
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Map Visualizer Canvas & Route Stop Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map Visualizer Container */}
        <div className="lg:col-span-2 relative h-[520px] rounded-2xl border border-white/10 overflow-hidden bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
          {/* Simulated Geographic Grid with Route Polylines */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]" />
          
          {/* Polyline Route Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <polyline
              points="150,120 280,240 460,180 580,340 720,290"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="3"
              strokeDasharray="6 6"
              className="animate-pulse"
            />
          </svg>

          {/* Sequential Waypoint Pins */}
          <div className="absolute top-28 left-36 flex flex-col items-center group cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-xs shadow-lg shadow-primary/40 border-2 border-white">
              1
            </div>
            <span className="text-[11px] font-medium bg-black/80 px-2 py-0.5 rounded text-white mt-1">Start / Check-in</span>
          </div>

          <div className="absolute top-56 left-64 flex flex-col items-center group cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-xs shadow-lg shadow-primary/40 border-2 border-white">
              2
            </div>
            <span className="text-[11px] font-medium bg-black/80 px-2 py-0.5 rounded text-white mt-1">Dining & Lunch</span>
          </div>

          <div className="absolute top-40 left-[440px] flex flex-col items-center group cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-xs shadow-lg shadow-primary/40 border-2 border-white">
              3
            </div>
            <span className="text-[11px] font-medium bg-black/80 px-2 py-0.5 rounded text-white mt-1">Historic Landmark</span>
          </div>

          <div className="absolute bottom-28 right-44 flex flex-col items-center group cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-xs shadow-lg shadow-primary/40 border-2 border-white">
              4
            </div>
            <span className="text-[11px] font-medium bg-black/80 px-2 py-0.5 rounded text-white mt-1">Sunset Overlook</span>
          </div>

          {/* Floating Map HUD */}
          <div className="absolute top-4 left-4 z-10 bg-black/75 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 text-left">
            <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Icon name="Navigation" size={12} className="text-primary" />
              Day {selectedDayIdx + 1} Route Path
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">
              {activities.length} Waypoints • Mode: {travelMode.toUpperCase()}
            </div>
          </div>

          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trip.destinationId || trip.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-black/80 hover:bg-black text-white text-xs font-medium rounded-lg border border-white/20 flex items-center gap-1.5 transition-colors"
            >
              <Icon name="ExternalLink" size={12} />
              Open in Google Maps
            </a>
          </div>
        </div>

        {/* Side Sequence & Transit Leg Breakdown */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="font-semibold text-foreground text-sm">Sequence & Transit Legs</h3>
            <span className="text-xs text-primary font-mono font-medium">{activities.length} stops</span>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[440px] pr-1">
            {activities.length === 0 ? (
              <p className="text-xs text-muted-foreground py-6 text-center">No stops scheduled for this day.</p>
            ) : (
              activities.map((act: any, idx: number) => (
                <div key={act.id || idx} className="space-y-2">
                  {idx > 0 && (
                    <div className="flex items-center gap-2 pl-3 py-1 text-xs text-muted-foreground font-mono">
                      <div className="w-0.5 h-3 bg-primary/40 ml-2" />
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-semibold border border-primary/20">
                        {travelMode === 'walking' ? '🚶 18 min walk (1.2 km)' : travelMode === 'transit' ? '🚇 10 min metro (2.8 km)' : '🚗 8 min drive (3.1 km)'}
                      </span>
                    </div>
                  )}

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="w-6 h-6 rounded-md bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-mono text-muted-foreground">{act.startTime || '10:00 AM'}</div>
                      <h4 className="text-sm font-medium text-foreground truncate">{act.title}</h4>
                      <p className="text-xs text-muted-foreground truncate">{act.location || 'Local Landmark'}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
