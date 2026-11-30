'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { useTrips } from '@/lib/trips/hooks/useTrips';

export function RecentTripsCard() {
  const { data: trips, isLoading } = useTrips();
  const recentTrips = (trips || []).slice(0, 4);

  return (
    <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/10 rounded-xl">
            <Icon name="Compass" size={24} className="text-indigo-500" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Recent Trips</h2>
            <p className="text-xs text-muted-foreground">Your planned &amp; upcoming journeys</p>
          </div>
        </div>
        <Link href="/trips" className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
          View All →
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-4 p-3 rounded-2xl bg-muted/40 border border-border/50 animate-pulse">
              <div className="w-20 h-20 rounded-xl bg-muted shrink-0" />
              <div className="flex flex-col justify-center gap-2 flex-1">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted/70 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : recentTrips.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-8 px-4 rounded-2xl bg-muted/30 border border-dashed border-border">
          <Icon name="Compass" size={32} className="text-muted-foreground mb-2" />
          <p className="text-sm font-medium text-foreground mb-1">No trips planned yet</p>
          <p className="text-xs text-muted-foreground mb-4">Use the AI Copilot to craft your first itinerary in seconds.</p>
          <Link
            href="/ai/planner"
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentTrips.map((trip: any) => (
            <Link
              key={trip.id}
              href={`/trips/${trip.id}`}
              className="group flex gap-4 p-3.5 rounded-2xl bg-muted/30 hover:bg-muted/60 border border-border/60 hover:border-primary/40 transition-all"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-500/20 via-sky-500/20 to-cyan-500/20 shrink-0 flex items-center justify-center">
                {trip.coverImage ? (
                  <img
                    src={trip.coverImage}
                    alt={trip.title || trip.destination}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <Icon name="MapPin" size={24} className="text-indigo-500" />
                )}
              </div>
              <div className="flex flex-col justify-center min-w-0 flex-1">
                <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                  {trip.title || trip.destination || 'Untitled Trip'}
                </h3>
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {trip.destination || 'Custom Destination'}
                  {trip.durationDays ? ` · ${trip.durationDays} days` : ''}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 capitalize">
                    {trip.status || 'planned'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
