'use client';

import React, { useEffect, useState } from 'react';
import { DashboardHero } from '@/components/dashboard/DashboardHero';
import { CommandHub } from '@/components/dashboard/CommandHub';
import { ContinueJourney } from '@/components/dashboard/ContinueJourney';
import { InteractiveGlobeSection } from '@/components/dashboard/globe/InteractiveGlobeSection';
import { TrendingDestinations } from '@/components/dashboard/TrendingDestinations';
import { UpcomingFestivals } from '@/components/dashboard/UpcomingFestivals';
import { SmartInsights } from '@/components/dashboard/SmartInsights';
import { DashboardCollections } from '@/components/dashboard/DashboardCollections';
import { LiveWeather } from '@/components/dashboard/LiveWeather';
import { FloatingAssistant } from '@/components/dashboard/FloatingAssistant';
import { PageTransition, SpatialReveal } from '@/components/motion/MotionPrimitives';
import { useDashboardData } from '@/hooks/useDashboardData';

export default function DashboardPage() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const { data: dashboardData } = useDashboardData();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/data/destinations/destinations-index.json?v=` + Date.now())
      .then(res => res.json())
      .then(data => {
        setDestinations(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  return (
    <PageTransition className="w-full flex-1 overflow-y-auto bg-[#F8FAFC] font-sans selection:bg-cyan-500/20 selection:text-[#0A1428] pb-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 1. CINEMATIC HERO SEARCH & CATEGORY STRIP */}
        <DashboardHero />

        {/* 2. UNIFIED COMMAND HUB (4 INSTANT MODULES) */}
        <SpatialReveal>
          <CommandHub />
        </SpatialReveal>

        {/* 3. INTERACTIVE 3D SPATIAL GLOBE */}
        {!loading && destinations.length > 0 && (
          <SpatialReveal delay={0.05}>
            <InteractiveGlobeSection destinations={destinations} />
          </SpatialReveal>
        )}

        {/* 4. ACTIVE & UPCOMING JOURNEYS */}
        <SpatialReveal>
          <ContinueJourney trips={dashboardData?.upcomingTrips || []} />
        </SpatialReveal>

        {/* 5. TRENDING ACROSS INDIA (3D TILT SPATIAL CARDS) */}
        {!loading && (
          <SpatialReveal>
            <TrendingDestinations destinations={destinations} />
          </SpatialReveal>
        )}

        {/* 6. LIVE TELEMETRY & SMART INSIGHTS */}
        <SpatialReveal>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-start">
            <div className="lg:col-span-5">
              <LiveWeather />
            </div>
            <div className="lg:col-span-7">
              <SmartInsights />
            </div>
          </section>
        </SpatialReveal>

        {/* 7. UPCOMING CULTURAL FESTIVALS (2026–2027) */}
        <SpatialReveal>
          <UpcomingFestivals />
        </SpatialReveal>

        {/* 8. CURATED THEMATIC COLLECTIONS */}
        <SpatialReveal>
          <DashboardCollections collections={dashboardData?.collections} />
        </SpatialReveal>
      </main>

      {/* PERSISTENT AI COPILOT */}
      <FloatingAssistant />
    </PageTransition>
  );
}
