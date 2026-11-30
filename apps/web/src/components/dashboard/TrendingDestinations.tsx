'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/useUserStore';
import { SpatialDestinationCard } from '@/components/explore/SpatialDestinationCard';

interface TrendingDestinationsProps {
  destinations: any[];
}

export function TrendingDestinations({ destinations }: TrendingDestinationsProps) {
  const router = useRouter();
  const { favorites, toggleFavoriteDestination } = useUserStore();

  const curatedSlugs = [
    'leh-ladakh', 'hampi', 'munnar', 'ooty',
    'udaipur', 'shillong-cherrapunji', 'spiti-valley', 'havelock-andaman',
    'varanasi', 'jaipur', 'goa', 'mahabalipuram'
  ];

  const trending = destinations
    .filter(d => curatedSlugs.includes(d.slug))
    .sort((a, b) => curatedSlugs.indexOf(a.slug) - curatedSlugs.indexOf(b.slug));

  if (!trending.length && destinations.length > 0) {
    trending.push(...destinations.slice(0, 8));
  }

  if (!trending.length) return null;

  return (
    <section className="mb-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-600">
            Curated Discovery
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-[#0A1428] tracking-tight mt-0.5">
            Trending Across India
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Top Himalayan valleys, UNESCO heritage cities, hill stations &amp; island shores
          </p>
        </div>
        <button
          onClick={() => router.push('/explore')}
          className="text-[#0A1428] font-bold text-xs sm:text-sm hover:text-cyan-700 flex items-center gap-1.5 group transition-colors cursor-pointer"
        >
          <span>Explore all {destinations.length}</span>
          <ArrowRight className="w-4 h-4 text-cyan-600 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {trending.map((dest, i) => (
          <SpatialDestinationCard
            key={dest.id || dest.slug}
            dest={dest}
            index={i}
            isFavorite={favorites?.destinations?.includes(dest.slug) || false}
            onToggleFavorite={toggleFavoriteDestination}
            onClick={() => router.push(`/explore?dest=${dest.slug}`)}
          />
        ))}
      </div>
    </section>
  );
}
