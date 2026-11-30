'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe2, Sparkles, MapPin, Star, ArrowRight,
  Compass, Layers, RotateCw, X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { GlobeDestination } from './GlobeCanvas';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

const GlobeCanvas = dynamic(() => import('./GlobeCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-cyan-300/80 gap-3">
      <div className="w-10 h-10 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
      <span className="text-xs font-semibold tracking-wider uppercase text-slate-400">
        Loading Satellite Earth...
      </span>
    </div>
  ),
});

const FALLBACK_CARD_IMG = '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg';

interface InteractiveGlobeSectionProps {
  destinations: GlobeDestination[];
}

export function InteractiveGlobeSection({ destinations }: InteractiveGlobeSectionProps) {
  const router = useRouter();
  const [selectedDest, setSelectedDest] = useState<GlobeDestination | null>(null);
  const [hoveredDest, setHoveredDest] = useState<GlobeDestination | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'gems'>('all');
  const [autoRotate, setAutoRotate] = useState(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        setViewMode('2d');
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setAutoRotate(false);
      }
    } catch {
      setWebglSupported(false);
      setViewMode('2d');
    }
  }, []);

  const mappableDestinations = useMemo(() => {
    const withCoords = destinations.filter((d) => d.coordinates?.lat && d.coordinates?.lng);
    if (filterMode === 'gems') return withCoords.filter((d) => d.hiddenGem);
    return withCoords;
  }, [destinations, filterMode]);

  useEffect(() => {
    if (!selectedDest && mappableDestinations.length > 0) {
      const hampi = mappableDestinations.find((d) => d.slug === 'hampi') || mappableDestinations[0];
      setSelectedDest(hampi);
    }
  }, [mappableDestinations, selectedDest]);

  if (!destinations.length) return null;

  return (
    <section className="mb-14">
      <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#030712] via-[#060E1F] to-[#0A162C] border border-white/10 shadow-2xl shadow-[#0A1428]/25">
        {/* Header Bar */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 text-[11px] font-bold uppercase tracking-widest mb-1">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Interactive 3D Earth Atlas</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Explore {mappableDestinations.length} Indian Hubs on 3D Earth
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
              Drag to orbit the globe, scroll to zoom into India, and click any glowing marker to preview.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-cyan-500 text-[#050B16]'
                  : 'bg-white/[0.07] text-slate-300 hover:bg-white/[0.14]'
              }`}
            >
              All Hubs ({destinations.filter((d) => d.coordinates).length})
            </button>
            <button
              onClick={() => setFilterMode('gems')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'gems'
                  ? 'bg-amber-400 text-[#050B16]'
                  : 'bg-white/[0.07] text-slate-300 hover:bg-white/[0.14]'
              }`}
            >
              Hidden Gems
            </button>

            {webglSupported && viewMode === '3d' && (
              <button
                onClick={() => setAutoRotate((r) => !r)}
                className={`p-2 rounded-full border transition-colors cursor-pointer ${
                  autoRotate
                    ? 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300'
                    : 'bg-white/[0.06] border-white/10 text-slate-400 hover:text-white'
                }`}
                title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            )}

            {webglSupported && (
              <button
                onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                <span>{viewMode === '3d' ? '2D Index' : '3D Globe'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Interactive Stage */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[460px] sm:min-h-[520px]">
          {/* 3D Canvas or 2D Graceful Fallback */}
          <div className="lg:col-span-8 relative h-[380px] sm:h-[480px] lg:h-[520px]">
            {viewMode === '3d' && webglSupported ? (
              <GlobeCanvas
                destinations={mappableDestinations}
                selectedDest={selectedDest}
                hoveredDest={hoveredDest}
                onSelect={(d) => setSelectedDest(d)}
                onHover={(d) => setHoveredDest(d)}
                autoRotate={autoRotate}
              />
            ) : (
              <div className="h-full overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 content-start">
                {mappableDestinations.slice(0, 24).map((d) => {
                  const active = selectedDest?.slug === d.slug;
                  return (
                    <button
                      key={d.slug}
                      onClick={() => setSelectedDest(d)}
                      className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-white'
                          : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold truncate">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${d.hiddenGem ? 'bg-amber-400' : 'bg-cyan-400'}`} />
                        <span className="truncate">{d.name}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">{d.state}</div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Pure React Hover Tooltip Overlay (safe with React 19, no drei <Html> portal) */}
            <AnimatePresence>
              {hoveredDest && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-4 left-4 sm:left-6 px-3.5 py-2 rounded-2xl glass-navy text-white shadow-xl pointer-events-none flex items-center gap-2.5"
                >
                  <span className={`w-2 h-2 rounded-full ${hoveredDest.hiddenGem ? 'bg-amber-400' : 'bg-cyan-400'}`} />
                  <div>
                    <div className="text-xs font-bold leading-tight">{hoveredDest.name}</div>
                    <div className="text-[10px] text-cyan-300">{hoveredDest.state} • Click to inspect</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Legend Pill */}
            <div className="absolute bottom-4 left-4 sm:left-6 flex items-center gap-4 px-3.5 py-1.5 rounded-full glass-navy text-[11px] font-medium text-slate-300 pointer-events-none">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400" /> Iconic Hub
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> Hidden Gem
              </span>
            </div>
          </div>

          {/* Floating Destination Preview Panel */}
          <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-white/[0.02]">
            <AnimatePresence mode="wait">
              {selectedDest ? (
                <motion.div
                  key={selectedDest.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="rounded-3xl bg-[#0D1B36]/90 border border-white/12 overflow-hidden shadow-xl"
                >
                  <div className="relative h-44 bg-[#071124]">
                    <img
                      src={selectedDest.coverImage || FALLBACK_CARD_IMG}
                      alt={selectedDest.name}
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.includes('Ooty_lake.jpg')) {
                          target.src = FALLBACK_CARD_IMG;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B36] via-transparent to-black/30" />
                    <button
                      onClick={() => setSelectedDest(null)}
                      className="lg:hidden absolute top-3 right-3 p-1.5 rounded-full bg-black/40 text-white"
                      aria-label="Close preview"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-cyan-300 text-[10px] font-bold uppercase tracking-wider border border-white/10">
                        {selectedDest.category || 'India'}
                      </span>
                      {selectedDest.hiddenGem && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-400/90 text-[#050B16] text-[10px] font-black uppercase">
                          Hidden Gem
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-lg font-black text-white leading-tight">
                          {selectedDest.name}
                        </h4>
                        <div className="flex items-center gap-1 text-xs font-bold text-amber-300 shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{Number(selectedDest.rating || 4.8).toFixed(1)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{selectedDest.state}, India</span>
                      </div>
                    </div>

                    {selectedDest.coordinates && (
                      <div className="grid grid-cols-2 gap-2 text-[11px] bg-white/[0.04] rounded-2xl p-3 border border-white/[0.06]">
                        <div>
                          <span className="text-slate-500 block uppercase font-bold text-[9px]">Coordinates</span>
                          <span className="text-slate-200 font-mono">
                            {selectedDest.coordinates.lat.toFixed(2)}°N, {selectedDest.coordinates.lng.toFixed(2)}°E
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase font-bold text-[9px]">Est. Budget</span>
                          <span className="text-cyan-300 font-bold">
                            {selectedDest.budget || 'Mid-range'}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        onClick={() => router.push(`/explore?dest=${selectedDest.slug}`)}
                        className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#050B16] font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>Explore Full Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => router.push(`/ai/planner?destination=${encodeURIComponent(selectedDest.name)}`)}
                        className="w-full py-2.5 px-4 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-white font-semibold text-xs flex items-center justify-center gap-2 border border-white/10 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Plan Itinerary with AI</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-12 px-4 text-slate-400 space-y-2">
                  <Globe2 className="w-8 h-8 text-cyan-400/60 mx-auto" />
                  <p className="text-sm font-semibold text-slate-200">Select a destination marker</p>
                  <p className="text-xs text-slate-400">
                    Click any glowing cyan or gold pin on the 3D globe to inspect coordinates and launch AI planning.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
