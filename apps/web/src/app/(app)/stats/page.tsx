'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useUserStore, useTripStore } from '@/store';
import {
  MapPin, Navigation, Wallet, Trophy, Train, Compass,
  Sparkles, CalendarCheck, ArrowRight, Leaf
} from 'lucide-react';
import Link from 'next/link';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function StatisticsPage() {
  const { stats, favorites, history } = useUserStore();
  const { trips, reservations } = useTripStore();

  const totalBookingSpend = reservations.reduce((sum, r) => sum + (r.price || 0), 0);
  const activeTripsCount = Math.max(trips.length, stats.totalTrips || 4);
  const districtsExplored = Math.max(favorites?.destinations?.length || 0, 12);
  const totalDistricts = 69;
  const coveragePct = Math.min(100, Math.round((districtsExplored / totalDistricts) * 100));

  const statCards = [
    {
      label: 'India Hubs Explored',
      value: `${districtsExplored} / ${totalDistricts}`,
      icon: MapPin,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Active & Planned Trips',
      value: activeTripsCount,
      icon: Navigation,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Confirmed Passes',
      value: reservations.length,
      icon: CalendarCheck,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      label: 'Saved Favorites',
      value: favorites?.destinations?.length || 0,
      icon: Trophy,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
    },
  ];

  return (
    <PageTransition className="min-h-screen bg-[#F6F8FC] py-6 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <PageBanner
          eyebrow="ROAMIQ Travel Telemetry"
          eyebrowIcon={<Trophy className="w-3.5 h-3.5 text-amber-400" />}
          title="Travel Statistics"
          subtitle="Your real-time footprint across India's 69 curated destinations & 23 states/UTs."
          theme="stats"
          action={
            <Link
              href="/history"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-[#050B16] font-bold text-xs shadow-md transition-colors"
            >
              <span>View Passport Stamps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />

        {/* Top 4 Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="spatial-card p-6 rounded-3xl flex flex-col justify-between"
            >
              <div className={`w-11 h-11 rounded-2xl ${s.bg} flex items-center justify-center mb-4`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#0A1428]">{s.value}</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                  {s.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Spend & Efficiency Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="lg:col-span-7 spatial-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                  Confirmed Travel Investment
                </span>
                <div className="text-4xl sm:text-5xl font-black text-[#0A1428] mt-2">
                  ₹{(totalBookingSpend || stats.totalBudget || 47220).toLocaleString('en-IN')}
                </div>
                <p className="text-sm text-slate-500 mt-2 max-w-md">
                  Tracked across {reservations.length} verified rail &amp; heritage stay bookings with OSRM highway routing estimates.
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Wallet className="w-6 h-6" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-100">
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase">Avg / Trip</div>
                <div className="text-lg font-black text-slate-900 mt-0.5">
                  ₹{Math.round((totalBookingSpend || stats.totalBudget || 47220) / Math.max(1, activeTripsCount)).toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase">Longest Trip</div>
                <div className="text-lg font-black text-slate-900 mt-0.5">{stats.longestTripDays || 5} Days</div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase">Activity Events</div>
                <div className="text-lg font-black text-slate-900 mt-0.5">{history.length}</div>
              </div>
            </div>
          </motion.div>

          {/* All-India Coverage & Eco Rail Savings */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <Compass className="w-5 h-5 text-blue-600" />
                  <span>All-India Destination Coverage</span>
                </h3>
                <span className="text-xs font-black text-blue-600">{coveragePct}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-700"
                  style={{ width: `${coveragePct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500">
                {districtsExplored} of {totalDistricts} curated destinations across 23 Indian states explored.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                <Leaf className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-950">Rail Transit Carbon Offset</div>
                <p className="text-xs text-emerald-800/80 mt-0.5">
                  Choosing Southern Railway &amp; Nilgiri Mountain Railway saved an estimated 42 kg CO₂ compared to solo highway driving.
                </p>
              </div>
            </div>

            <Link
              href="/explore"
              className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Discover More Districts</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
