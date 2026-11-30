'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Search, MapPin, Compass, Sparkles, Mountain,
  Landmark, Waves, Trees, Castle, Coffee, ArrowUpRight, X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

const CATEGORIES = [
  { id: 'all', label: 'All Destinations', icon: Compass, query: '' },
  { id: 'hills', label: 'Hill Stations', icon: Mountain, query: 'hills' },
  { id: 'heritage', label: 'UNESCO Temples', icon: Landmark, query: 'heritage' },
  { id: 'coastal', label: 'Coastal Shores', icon: Waves, query: 'coastal' },
  { id: 'wildlife', label: 'Wildlife & Sanctuaries', icon: Trees, query: 'wildlife' },
  { id: 'mansions', label: 'Chettinad Mansions', icon: Castle, query: 'palace' },
  { id: 'plantations', label: 'Tea & Coffee Trails', icon: Coffee, query: 'plantations' },
];

const QUICK_DESTINATIONS = [
  { name: 'Leh & Pangong Tso', slug: 'leh-ladakh', tag: 'Ladakh • Himalayas' },
  { name: 'Hampi', slug: 'hampi', tag: 'Karnataka • UNESCO Ruins' },
  { name: 'Munnar', slug: 'munnar', tag: 'Kerala • Tea Hills' },
  { name: 'Spiti Valley', slug: 'spiti-valley', tag: 'Himachal • Hidden Gem' },
  { name: 'Udaipur', slug: 'udaipur', tag: 'Rajasthan • City of Lakes' },
  { name: 'Shillong & Cherrapunji', slug: 'shillong-cherrapunji', tag: 'Meghalaya • Root Bridges' },
  { name: 'Ooty (Nilgiris)', slug: 'ooty', tag: 'Tamil Nadu • Toy Train' },
  { name: 'Varanasi (Kashi)', slug: 'varanasi', tag: 'Uttar Pradesh • Ghats' },
  { name: 'Havelock Island', slug: 'havelock-andaman', tag: 'Andaman • Coral Reefs' },
  { name: 'Goa', slug: 'goa', tag: 'Goa • Konkan Coast' },
];

const HERO_BACKDROPS = [
  {
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
    label: 'Mahabalipuram • Tamil Nadu',
    slug: 'mahabalipuram',
  },
  {
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
    label: 'Nilgiri Mountain Railway • Ooty',
    slug: 'ooty',
  },
  {
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg',
    label: 'Western Ghats • Misty Highlands',
    slug: 'ooty',
  },
];

export function DashboardHero() {
  const router = useRouter();
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [backdropIndex, setBackdropIndex] = useState(0);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Subtle pointer parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const imgX = useTransform(smoothX, [-0.5, 0.5], ['-1.2%', '1.2%']);
  const imgY = useTransform(smoothY, [-0.5, 0.5], ['-1.2%', '1.2%']);

  const displayName = user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Traveler';

  useEffect(() => {
    const timer = setInterval(() => {
      setBackdropIndex((prev) => (prev + 1) % HERO_BACKDROPS.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setShowSuggestions(false);
    if (query.trim()) {
      router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/explore');
    }
  };

  const handleSelectDestination = (slug: string) => {
    setShowSuggestions(false);
    router.push(`/explore?dest=${slug}`);
  };

  const activeBackdrop = HERO_BACKDROPS[backdropIndex];

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full rounded-[2rem] overflow-visible shadow-2xl shadow-[#0A1428]/15 mb-12 bg-[#060E1F]"
    >
      {/* Clipped Background Layer */}
      <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeBackdrop.url}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.72, scale: 1.04 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: APPLE_EASE }}
            style={{ x: imgX, y: imgY }}
            className="absolute inset-[-2%] w-[104%] h-[104%]"
          >
            <img
              src={activeBackdrop.url}
              alt={activeBackdrop.label}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Midnight Navy Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-[#071124]/65 to-[#050B16]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(6,182,212,0.12),transparent_55%)]" />
      </div>

      {/* Live Backdrop Location Pill */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: APPLE_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-navy text-white text-[11px] font-bold tracking-wider uppercase"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>All-India Travel Command Center</span>
        </motion.div>

        <button
          onClick={() => router.push(`/explore?dest=${activeBackdrop.slug}`)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-navy text-[11px] font-medium text-slate-200 hover:text-cyan-300 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>{activeBackdrop.label}</span>
          <ArrowUpRight className="w-3 h-3 opacity-70" />
        </button>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 sm:px-10 pt-8 pb-14 sm:pt-12 sm:pb-16 text-center flex flex-col items-center">
        {/* Staggered Headline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: APPLE_EASE }}
          className="text-cyan-200/90 text-sm sm:text-base font-medium mb-3"
        >
          {getGreeting()}, <span className="text-white font-bold">{displayName}</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: APPLE_EASE }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] max-w-4xl"
        >
          Where in India would you like to travel next?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: APPLE_EASE }}
          className="text-slate-300/90 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed mt-4 mb-9"
        >
          Curated across 20+ Indian states &amp; UTs — from Ladakh &amp; Spiti to Meghalaya root bridges, Hampi, Munnar &amp; Tamil Nadu.
        </motion.p>

        {/* Floating Spatial Glassmorphic Search Bar */}
        <motion.div
          ref={searchContainerRef}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.26, ease: APPLE_EASE }}
          className="w-full max-w-3xl relative z-30"
        >
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white/95 backdrop-blur-xl rounded-full p-2 shadow-2xl shadow-black/30 border border-white/60 flex items-center justify-between gap-2"
          >
            <div className="flex-1 flex items-center pl-4 sm:pl-6 relative">
              <MapPin className="w-5 h-5 text-cyan-600 mr-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Where to? (e.g. Spiti, Hampi, Ooty, Meghalaya...)"
                className="w-full bg-transparent text-[#0A1428] font-semibold text-sm sm:text-base placeholder:text-slate-400 focus:outline-hidden"
              />
            </div>

            <div className="hidden md:flex items-center border-l border-slate-200 px-4 text-xs font-semibold text-slate-500 shrink-0">
              <span>69 Verified Hubs</span>
            </div>

            <button
              type="submit"
              className="bg-[#0A1428] hover:bg-[#11213E] text-white px-5 sm:px-7 py-3 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all hover:scale-[1.02] active:scale-95 shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          {/* Search Autocomplete Dropdown */}
          <AnimatePresence>
            {showSuggestions && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.2, ease: APPLE_EASE }}
                className="absolute top-full mt-2.5 inset-x-0 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-200/90 p-4 z-50 text-left max-h-80 overflow-y-auto"
              >
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <span>Top India Destinations</span>
                  <button
                    type="button"
                    onClick={() => setShowSuggestions(false)}
                    className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors"
                    aria-label="Close suggestions"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {QUICK_DESTINATIONS
                    .filter(d => !query || d.name.toLowerCase().includes(query.toLowerCase()) || d.tag.toLowerCase().includes(query.toLowerCase()))
                    .map((dest) => (
                      <button
                        key={dest.slug}
                        type="button"
                        onClick={() => handleSelectDestination(dest.slug)}
                        className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-cyan-50/70 text-left transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-cyan-100/80 flex items-center justify-center transition-colors">
                            <MapPin className="w-4 h-4 text-cyan-600" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#0A1428] group-hover:text-cyan-700 transition-colors">
                              {dest.name}
                            </div>
                            <div className="text-[11px] text-slate-400">{dest.tag}</div>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          Explore →
                        </span>
                      </button>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Horizontal Category Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: APPLE_EASE }}
          className="mt-8 flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap max-w-4xl"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  if (cat.query) {
                    router.push(`/explore?category=${encodeURIComponent(cat.label)}`);
                  } else {
                    router.push('/explore');
                  }
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all backdrop-blur-md border cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#0A1428] border-white shadow-lg'
                    : 'bg-white/10 hover:bg-white/20 text-white/90 border-white/15'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-600' : 'text-cyan-300'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
