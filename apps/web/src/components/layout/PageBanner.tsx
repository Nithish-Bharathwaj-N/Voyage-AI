'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

export type BannerTheme = 'explore' | 'planner' | 'trips' | 'stats' | 'history' | 'collections' | 'reservations' | 'settings';

const BANNER_BACKDROPS: Record<BannerTheme, string> = {
  explore: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
  planner: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
  trips: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg',
  stats: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff4%2FMeenakshi_Amman_West_Tower.jpg%2F1920px-Meenakshi_Amman_West_Tower.jpg',
  history: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
  collections: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg',
  reservations: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
  settings: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg',
};

interface PageBannerProps {
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
  metrics?: { label: string; value: string | number; accent?: 'cyan' | 'amber' | 'emerald' }[];
  scene3d?: string;
  theme?: BannerTheme;
  backdropUrl?: string;
}

export function PageBanner({
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  action,
  metrics,
  theme = 'explore',
  backdropUrl,
}: PageBannerProps) {
  const bgUrl = backdropUrl || BANNER_BACKDROPS[theme] || BANNER_BACKDROPS.explore;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: APPLE_EASE }}
      className="relative rounded-[2rem] overflow-hidden bg-[#060E1F] border border-white/10 p-6 sm:p-9 text-white shadow-2xl shadow-[#0A1428]/20"
    >
      {/* Real Cinematic Travel Photography Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgUrl}
          alt={title}
          className="w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B16] via-[#071328]/90 to-[#0A1A36]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.16),transparent_55%)]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 text-cyan-300 text-[11px] font-bold uppercase tracking-widest">
            {eyebrowIcon}
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300/95 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
          {metrics && metrics.length > 0 && (
            <div className="flex items-center gap-3 flex-wrap">
              {metrics.map((m) => {
                const colorClass =
                  m.accent === 'amber'
                    ? 'text-amber-300'
                    : m.accent === 'emerald'
                      ? 'text-emerald-300'
                      : 'text-cyan-300';
                return (
                  <div
                    key={m.label}
                    className="px-4 py-3 rounded-2xl bg-[#050B16]/60 border border-white/15 backdrop-blur-xl shadow-lg"
                  >
                    <div className={`text-lg font-black leading-none ${colorClass}`}>{m.value}</div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">
                      {m.label}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {action}
        </div>
      </div>
    </motion.div>
  );
}
