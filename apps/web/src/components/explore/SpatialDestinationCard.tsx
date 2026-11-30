'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Star, Heart, MapPin, ArrowUpRight } from 'lucide-react';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

export interface SpatialCardDestination {
  id?: string;
  slug: string;
  name: string;
  state?: string;
  tagline?: string;
  category?: string;
  rating?: number | string;
  reviewCount?: string | number;
  budget?: string;
  budgetRange?: string;
  idealDuration?: string;
  bestSeason?: string;
  hiddenGem?: boolean;
  heroImageUrl?: string;
  imageUrl?: string;
  coverImage?: string;
}

interface SpatialDestinationCardProps {
  dest: SpatialCardDestination;
  index?: number;
  isFavorite: boolean;
  onToggleFavorite: (slug: string) => void;
  onClick: () => void;
  fallbackImage?: string;
}

const DEFAULT_FALLBACK = '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg';

export function SpatialDestinationCard({
  dest,
  index = 0,
  isFavorite,
  onToggleFavorite,
  onClick,
  fallbackImage = DEFAULT_FALLBACK,
}: SpatialDestinationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const ratingVal = typeof dest.rating === 'number'
    ? dest.rating.toFixed(1)
    : Number(dest.rating || 4.7).toFixed(1);
  const reviewCount = dest.reviewCount || '1,200+';
  const imageSrc = dest.heroImageUrl || dest.imageUrl || dest.coverImage || fallbackImage;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05, ease: APPLE_EASE }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group cursor-pointer flex flex-col rounded-3xl p-2.5 spatial-card transition-shadow duration-300 will-change-transform"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 mb-3">
        <img
          src={imageSrc}
          alt={dest.name}
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.includes('Ooty_lake.jpg')) {
              target.src = fallbackImage;
            }
          }}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0A1428] text-[10px] font-bold shadow-xs">
            {dest.category || 'Destination'}
          </span>
          {dest.hiddenGem && (
            <span className="px-2 py-1 rounded-full bg-amber-400/95 text-[#050B16] text-[10px] font-black shadow-xs">
              Gem
            </span>
          )}
        </div>

        {/* Animated Save Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.08 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dest.slug);
          }}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-[#060E1F]/45 hover:bg-[#060E1F]/70 backdrop-blur-md text-white transition-colors cursor-pointer"
          title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        >
          <motion.div
            animate={isFavorite ? { scale: [1, 1.3, 1] } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'
              }`}
            />
          </motion.div>
        </motion.button>

        {/* Smooth Information Reveal Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050B16]/85 via-[#050B16]/35 to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-semibold">
          <span className="truncate">{dest.idealDuration || '2–3 days'}</span>
          <span className="inline-flex items-center gap-1 text-cyan-300 opacity-85 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
            <span>{dest.bestSeason ? dest.bestSeason.split(' ')[0] : 'Explore'}</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Typography Block */}
      <div className="px-1.5 pb-1 space-y-1 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-bold text-[#0A1428] text-sm sm:text-base group-hover:text-cyan-700 transition-colors truncate">
              {dest.name}
            </h4>
            <div className="flex items-center gap-1 text-xs font-bold text-[#0A1428] shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{ratingVal}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
            <MapPin className="w-3 h-3 text-cyan-600 shrink-0" />
            <span className="truncate">{dest.tagline || dest.state || 'India'}</span>
          </div>
        </div>

        <div className="pt-1.5 flex items-center justify-between text-xs font-medium border-t border-slate-100">
          <span className="text-[#0A1428] font-bold">
            {dest.budgetRange ? dest.budgetRange.split(' ')[0] : dest.budget || 'Mid-range'}
          </span>
          <span className="text-slate-400 text-[11px]">
            {reviewCount} reviews
          </span>
        </div>
      </div>
    </motion.div>
  );
}
