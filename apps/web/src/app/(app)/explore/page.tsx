'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Star, Clock, Calendar, X, ChevronRight,
  Mountain, Waves, Utensils, Camera, Trees, Globe, Compass,
  Users, Heart, Zap, TrendingUp, Filter, SlidersHorizontal,
  ArrowLeft, Navigation, Wallet, Plane, Train, Bus, Map, Hotel,
  UtensilsCrossed, Backpack, CheckCircle2, Info, Gift, Sparkles,
  Share2, Bookmark, Check, ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { useUserStore } from '@/store';
import { useSearchParams } from 'next/navigation';

// ─── Types ───────────────────────────────────────────────────────────────────

interface TravelMode {
  priceMin: number | null;
  priceMax: number | null;
  duration: string;
  available: boolean;
}

interface CityTravelCost {
  distanceKm: number;
  flight: TravelMode;
  train: TravelMode;
  bus: TravelMode;
  cab: TravelMode;
}

interface DestinationIndex {
  id: string;
  slug: string;
  name: string;
  state: string;
  country: string;
  category: string;
  description: string;
  rating: number;
  reviewCount: number;
  idealDuration: string;
  bestSeason: string;
  budget: string;
  coverImage: string;
  tags: string[];
  familyFriendly: boolean;
  coupleFriendly: boolean;
  soloFriendly: boolean;
  adventureScore: number;
  hiddenGem: boolean;
  altitude?: number;
  coordinates: { lat: number; lng: number };
  travelFromMajorCities?: Record<string, CityTravelCost>;
}

interface FullDestination extends DestinationIndex {
  history: string;
  altitude: number;
  temperature: string;
  nearestAirport: string;
  nearestRailwayStation: string;
  nearestBusStand: string;
  galleryImages: string[];
  topAttractions: { name: string; description: string; location: string }[];
  activities: any[];
  localFood: string[];
  shopping: string[];
  culture: string;
  festivals: string[];
  hotels: any[];
  restaurants: any[];
  travelTips: string[];
  packingTips: string[];
  weather: string;
  transport: string;
  luxuryScore?: number;
  budgetScore?: number;
  travelFromMajorCities?: Record<string, CityTravelCost>;
  tripBudgetEstimates?: {
    '2day'?: { durationDays: number; accommodation: { min: number; max: number }; food: { min: number; max: number }; activities: { min: number; max: number }; totalPerPerson: { min: number; max: number } };
    '4day'?: { durationDays: number; accommodation: { min: number; max: number }; food: { min: number; max: number }; activities: { min: number; max: number }; totalPerPerson: { min: number; max: number } };
    '7day'?: { durationDays: number; accommodation: { min: number; max: number }; food: { min: number; max: number }; activities: { min: number; max: number }; totalPerPerson: { min: number; max: number } };
  };
  itineraries: {
    type: string;
    durationDays: number;
    estimatedCost: number;
    days: {
      day: number;
      activities: { time: string; activity: string; description: string; costEstimate: number }[];
    }[];
  }[];
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: 'All', label: 'All', icon: Globe },
  { id: 'Hill Station', label: 'Hill Stations', icon: Mountain },
  { id: 'Heritage', label: 'Heritage & Temples', icon: Info },
  { id: 'Culture', label: 'Culture & Palaces', icon: Camera },
  { id: 'Nature', label: 'Nature & Waterfalls', icon: Trees },
  { id: 'Coastal', label: 'Coastal & Beaches', icon: Waves },
  { id: 'Adventure', label: 'Adventure & Ghats', icon: Zap },
  { id: 'City', label: 'Metropolitan', icon: Navigation },
];

const BUDGET_COLORS: Record<string, string> = {
  Budget: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  'Mid-range': 'text-blue-700 bg-blue-50 border-blue-200',
  Luxury: 'text-amber-700 bg-amber-50 border-amber-200',
};

const CAT_GRADIENTS: Record<string, string> = {
  Adventure: 'from-emerald-500 to-teal-700',
  Coastal: 'from-cyan-400 to-blue-600',
  Beach: 'from-cyan-400 to-blue-600',
  Nature: 'from-green-500 to-emerald-700',
  Culture: 'from-violet-500 to-purple-700',
  Heritage: 'from-rose-500 to-pink-700',
  'Hill Station': 'from-teal-500 to-emerald-700',
  Pilgrimage: 'from-amber-500 to-orange-700',
  City: 'from-blue-500 to-indigo-700',
  default: 'from-slate-600 to-slate-800',
};

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useDestinationIndex() {
  const [destinations, setDestinations] = React.useState<DestinationIndex[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch('/data/destinations/destinations-index.json?v=' + Date.now())
      .then(r => r.json())
      .then(data => { setDestinations(data); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, []);

  return { destinations, loading, error };
}

function useFullDestination(slug: string | null) {
  const [destination, setDestination] = React.useState<FullDestination | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!slug) { setDestination(null); return; }
    setLoading(true);
    fetch('/data/destinations/destinations-index.json')
      .then(r => r.json())
      .then((index: DestinationIndex[]) => {
        const entry = index.find(d => d.slug === slug);
        if (!entry) { setLoading(false); return; }
        const countryDir = entry.country.replace(/[^a-zA-Z]/g, '');
        const stateDir = entry.state.replace(/[^a-zA-Z]/g, '');
        return fetch(`/data/destinations/${countryDir}/${stateDir}/${slug}.json?v=` + Date.now());
      })
      .then(r => r?.json())
      .then(data => { setDestination(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  return { destination, loading };
}

// ─── Destination Card ─────────────────────────────────────────────────────────

function DestinationCard({ dest, onClick }: { dest: DestinationIndex; onClick: () => void }) {
  const [imgError, setImgError] = React.useState(false);
  const { favorites, toggleFavoriteDestination } = useUserStore();
  const isFavorite = favorites.destinations.includes(dest.slug);
  const grad = CAT_GRADIENTS[dest.category] || CAT_GRADIENTS.default;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer border border-slate-100 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <img
            src={dest.coverImage}
            alt={dest.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${grad} flex items-center justify-center`}>
            <Globe className="w-12 h-12 text-white/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavoriteDestination(dest.slug);
          }}
          className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md transition-transform active:scale-90 ${
            isFavorite
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-black/30 text-white hover:bg-black/50'
          }`}
          aria-label="Save to favorites"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
        </button>

        {/* Category & Hidden Gem Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 items-center">
          <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${grad} text-white text-[11px] font-black uppercase tracking-wider shadow-sm`}>
            {dest.category}
          </span>
          {dest.hiddenGem && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-extrabold shadow-sm flex items-center gap-1">
              <span>💎</span> Hidden Gem
            </span>
          )}
        </div>

        {/* Floating Meta: Location & Rating */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white/90">
            <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>{dest.state}</span>
          </div>
          <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-black">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{typeof dest.rating === 'number' ? dest.rating.toFixed(1) : '4.8'}</span>
            <span className="text-white/60 text-[10px] font-normal">
              ({typeof dest.reviewCount === 'number' ? `${(dest.reviewCount / 1000).toFixed(0)}k` : '120k'})
            </span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-black text-slate-900 text-xl leading-tight group-hover:text-indigo-600 transition-colors">
            {dest.name}
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2 line-clamp-2">
            {dest.description}
          </p>

          {/* Highlights */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {Array.from(new Set(dest.tags || [])).slice(0, 3).map((tag, idx) => (
              <span key={`${tag}-${idx}`} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-500" />
              <span>{dest.idealDuration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              <span className="truncate max-w-[90px]">{dest.bestSeason}</span>
            </div>
          </div>
          <span className="text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
            Explore Guide <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Destination Detail View (Full Page Hub) ──────────────────────────────────

function DestinationDetailView({ slug, onBack }: { slug: string; onBack: () => void }) {
  const { destination: dest, loading } = useFullDestination(slug);
  const [activeTab, setActiveTab] = React.useState('overview');
  const [activeItinerary, setActiveItinerary] = React.useState(0);
  const [imgError, setImgError] = React.useState(false);
  const [realSpots, setRealSpots] = React.useState<any[]>([]);
  const [spotsLoading, setSpotsLoading] = React.useState(false);
  const { favorites, toggleFavoriteDestination } = useUserStore();
  const isFavorite = slug ? favorites.destinations.includes(slug) : false;

  // Fetch live OpenTripMap real spots
  React.useEffect(() => {
    if (!dest?.name) return;
    setSpotsLoading(true);
    fetch(`/api/v1/explore/places?destination=${encodeURIComponent(dest.name)}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setRealSpots(data);
        } else {
          setRealSpots([]);
        }
        setSpotsLoading(false);
      })
      .catch(() => {
        setRealSpots([]);
        setSpotsLoading(false);
      });
  }, [dest?.name]);

  // Scroll to top when view opens
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
        <p className="text-slate-600 font-bold text-base">Loading destination guide...</p>
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-5xl mb-4">🗺️</div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Destination not found</h2>
        <p className="text-slate-500 text-sm mb-6">We could not load details for &quot;{slug}&quot;.</p>
        <button
          onClick={onBack}
          className="px-6 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-md hover:bg-indigo-700 transition-colors"
        >
          ← Back to All Destinations
        </button>
      </div>
    );
  }

  const grad = CAT_GRADIENTS[dest.category] || CAT_GRADIENTS.default;

  const TABS = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'attractions', label: `Attractions (${dest.topAttractions?.length || 0})`, icon: MapPin },
    { id: 'itineraries', label: 'Curated Itineraries', icon: Calendar },
    { id: 'costs', label: 'Travel Costs & Transit', icon: Wallet },
    { id: 'food', label: 'Food & Culture', icon: UtensilsCrossed },
    { id: 'practical', label: 'Travel Guide & Tips', icon: Info },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* ─── STICKY TOP BREADCRUMB BAR ─── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="group flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-bold text-sm transition-colors"
          >
            <div className="p-1.5 rounded-xl bg-slate-100 group-hover:bg-indigo-50 text-slate-600 group-hover:text-indigo-600 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span>Back to Explore</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 font-medium">
            <span>Explore</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Tamil Nadu</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-slate-900">{dest.name}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => toggleFavoriteDestination(dest.slug)}
              className={`p-2.5 rounded-xl border transition-all ${
                isFavorite
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
            </button>

            <Link
              href={`/itinerary?destination=${encodeURIComponent(dest.name)}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Plan Trip with AI</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ─── CINEMATIC HERO BANNER ─── */}
      <section className="relative w-full h-[380px] sm:h-[480px] overflow-hidden bg-slate-900">
        {!imgError ? (
          <img
            src={dest.coverImage}
            alt={dest.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${grad}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 max-w-6xl mx-auto">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-3.5 py-1 rounded-full bg-gradient-to-r ${grad} text-white text-xs font-black uppercase tracking-wider shadow-sm`}>
              {dest.category}
            </span>
            {dest.hiddenGem && (
              <span className="px-3 py-1 rounded-full bg-amber-400 text-amber-950 text-xs font-extrabold shadow-sm flex items-center gap-1.5">
                <span>💎</span> Hidden Gem
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/20">
              📍 {dest.state}, India
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            {dest.name}
          </h1>

          {/* Lead description */}
          <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed mt-2.5 font-normal">
            {dest.description}
          </p>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 pt-4 border-t border-white/20 text-white/90 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-bold">{typeof dest.rating === 'number' ? dest.rating.toFixed(1) : '4.8'}</span>
              <span className="text-white/70">({typeof dest.reviewCount === 'number' ? dest.reviewCount.toLocaleString() : '120,000'} reviews)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-300" />
              <span className="font-semibold">{dest.idealDuration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-300" />
              <span className="font-semibold">{dest.bestSeason}</span>
            </div>
            {dest.altitude > 100 && (
              <div className="flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-cyan-300" />
                <span className="font-semibold">{dest.altitude}m elevation</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── STICKY TAB NAVIGATION BAR ─── */}
      <div className="sticky top-[57px] z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 flex items-center gap-2 px-5 py-4 text-sm font-bold transition-all border-b-2 ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── MAIN CONTENT CONTAINER ─── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10">

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-10">
            {/* Lead & Story */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
                    About {dest.name}
                  </h2>
                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
                    {dest.description}
                  </p>
                </div>

                {dest.history && (
                  <div className="p-6 bg-gradient-to-br from-indigo-50/60 to-purple-50/60 rounded-3xl border border-indigo-100">
                    <h3 className="font-black text-indigo-950 text-base mb-2 flex items-center gap-2">
                      <Compass className="w-5 h-5 text-indigo-600" />
                      <span>Historical & Cultural Origins</span>
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      {dest.history}
                    </p>
                  </div>
                )}
              </div>

              {/* Quick Trip Snapshot Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5 h-fit">
                <h3 className="font-black text-slate-900 text-base pb-3 border-b border-slate-100">
                  Quick Trip Snapshot
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase font-bold text-slate-400">Best Season</div>
                      <div className="text-sm font-bold text-slate-900">{dest.bestSeason}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase font-bold text-slate-400">Recommended Duration</div>
                      <div className="text-sm font-bold text-slate-900">{dest.idealDuration}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Wallet className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase font-bold text-slate-400">Budget Tier</div>
                      <div className="text-sm font-bold text-slate-900">{dest.budget}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mountain className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase font-bold text-slate-400">Elevation & Climate</div>
                      <div className="text-sm font-bold text-slate-900">
                        {dest.altitude > 500 ? `${dest.altitude} meters` : 'Coastal plains'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Best for personas */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                    Perfect For
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dest.familyFriendly && (
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                        👨‍👩‍👧 Families
                      </span>
                    )}
                    {dest.coupleFriendly && (
                      <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-100">
                        ❤️ Couples
                      </span>
                    )}
                    {dest.soloFriendly && (
                      <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-100">
                        🎒 Solo Explorers
                      </span>
                    )}
                    {dest.adventureScore >= 7 && (
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                        ⚡ Adventure Seekers
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights Chips */}
            <div>
              <h3 className="text-lg font-black text-slate-900 mb-3">Highlights & Signature Themes</h3>
              <div className="flex flex-wrap gap-2.5">
                {Array.from(new Set(dest.tags || [])).map((tag, idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="px-4 py-2 rounded-2xl bg-indigo-50/70 text-indigo-900 font-bold text-xs sm:text-sm border border-indigo-100/80 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Top Sights Preview Banner */}
            <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-xl font-black text-slate-900">
                    Top Sights & Hidden Gems Preview
                  </h3>
                  <p className="text-slate-500 text-sm mt-0.5">
                    Covering {dest.topAttractions?.length || 0} curated viewpoints, cascades, and landmarks
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('attractions')}
                  className="self-start sm:self-auto text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5"
                >
                  View All Spots ({dest.topAttractions?.length || 0}) <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(dest.topAttractions || []).slice(0, 3).map((a, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveTab('attractions')}
                    className="p-5 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-200 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center mb-3">
                        #{i + 1}
                      </div>
                      <h4 className="font-black text-slate-900 text-base">{a.name}</h4>
                      <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
                        {a.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-slate-200/60 text-xs text-indigo-600 font-semibold">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate">{a.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. ATTRACTIONS & HIDDEN GEMS TAB */}
        {activeTab === 'attractions' && (
          <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-3">
                  <span>Must-Visit Sights & Hidden Spots</span>
                  <span className="text-sm font-black px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
                    {dest.topAttractions?.length || 0} spots
                  </span>
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Comprehensive guide to scenic viewpoints, cascading waterfalls, architectural marvels, and serene nature reserves in {dest.name}.
                </p>
              </div>
              {realSpots.length > 0 && (
                <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Live Spot Photography Verified
                </span>
              )}
            </div>

            {/* Curated Spots Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {(dest.topAttractions || []).map((spot, i) => (
                <div
                  key={i}
                  className="group bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white font-black text-sm flex items-center justify-center shadow-sm">
                          #{i + 1}
                        </div>
                        <h3 className="font-black text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">
                          {spot.name}
                        </h3>
                      </div>
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 shrink-0">
                        Must-Visit
                      </span>
                    </div>

                    {spot.location && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-3.5 pl-12">
                        <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span>{spot.location}</span>
                      </div>
                    )}

                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed pl-12">
                      {spot.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 pl-12">
                    <span>Spot #{i + 1} of {dest.topAttractions.length}</span>
                    <span className="text-indigo-600 font-bold group-hover:underline">
                      View on Map →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Live OpenTripMap Sights & Photography Gallery */}
            {(spotsLoading || realSpots.length > 0) && (
              <div className="pt-10 border-t border-slate-200 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                      <span>📸 Live Spot Photography & Additional Sights</span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        OpenTripMap Live
                      </span>
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                      Real-time traveler photos, geographic coordinates, and encyclopedia records
                    </p>
                  </div>
                  <span className="text-xs font-bold text-slate-400">{realSpots.length} verified sights</span>
                </div>

                {spotsLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="h-48 rounded-2xl bg-slate-200 animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {realSpots.map((spot, i) => (
                      <div
                        key={spot.xid || `${spot.name}-${i}`}
                        className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-md transition-all flex flex-col"
                      >
                        {spot.image ? (
                          <div className="relative h-44 w-full bg-slate-200 overflow-hidden">
                            <img
                              src={spot.image}
                              alt={spot.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                              onError={(e) => {
                                const target = e.currentTarget as HTMLImageElement;
                                target.onerror = null;
                                target.src = 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=600';
                              }}
                            />
                            {spot.rate && (
                              <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-bold flex items-center gap-1">
                                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                {spot.rate}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="h-44 w-full bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center text-indigo-400 font-black text-lg">
                            {spot.name}
                          </div>
                        )}

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm truncate">{spot.name}</h4>
                            <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                              {spot.description}
                            </p>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[11px] text-slate-400 truncate max-w-[140px]">
                              {spot.address || dest.name}
                            </span>
                            {spot.wikipedia && (
                              <a
                                href={spot.wikipedia}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                              >
                                Wiki ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 3. ITINERARIES TAB */}
        {activeTab === 'itineraries' && (() => {
          const itinerariesList = (dest.itineraries && dest.itineraries.length > 0)
            ? dest.itineraries
            : [
                {
                  type: "2-Day Weekend Highlights",
                  durationDays: 2,
                  estimatedCost: 4800,
                  days: [
                    {
                      day: 1,
                      activities: (dest.topAttractions || []).slice(0, 3).map((a, idx) => ({
                        time: idx === 0 ? "08:30 AM" : idx === 1 ? "01:00 PM" : "05:00 PM",
                        activity: a.name,
                        description: a.description,
                        costEstimate: (idx + 1) * 60,
                      }))
                    },
                    {
                      day: 2,
                      activities: (dest.topAttractions || []).slice(3, 6).map((a, idx) => ({
                        time: idx === 0 ? "09:00 AM" : idx === 1 ? "01:30 PM" : "05:30 PM",
                        activity: a.name,
                        description: a.description,
                        costEstimate: (idx + 1) * 75,
                      }))
                    }
                  ]
                },
                {
                  type: "4-Day Explorer & Hidden Gems",
                  durationDays: 4,
                  estimatedCost: 11500,
                  days: [
                    {
                      day: 1,
                      activities: (dest.topAttractions || []).slice(0, 3).map((a, idx) => ({
                        time: idx === 0 ? "08:30 AM" : idx === 1 ? "01:00 PM" : "05:00 PM",
                        activity: a.name,
                        description: a.description,
                        costEstimate: 100,
                      }))
                    },
                    {
                      day: 2,
                      activities: (dest.topAttractions || []).slice(3, 6).map((a, idx) => ({
                        time: idx === 0 ? "09:00 AM" : idx === 1 ? "01:30 PM" : "05:30 PM",
                        activity: a.name,
                        description: a.description,
                        costEstimate: 150,
                      }))
                    },
                    {
                      day: 3,
                      activities: (dest.topAttractions || []).slice(6, 9).map((a, idx) => ({
                        time: idx === 0 ? "09:00 AM" : idx === 1 ? "02:00 PM" : "06:00 PM",
                        activity: a.name,
                        description: a.description,
                        costEstimate: 120,
                      }))
                    },
                    {
                      day: 4,
                      activities: (dest.topAttractions || []).slice(9, 12).map((a, idx) => ({
                        time: idx === 0 ? "09:30 AM" : idx === 1 ? "01:30 PM" : "05:00 PM",
                        activity: a.name,
                        description: a.description,
                        costEstimate: 200,
                      }))
                    }
                  ]
                }
              ];

          const activeItin = itinerariesList[activeItinerary] || itinerariesList[0];

          return (
            <div className="space-y-8">
              {/* Itinerary Selection */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Curated Travel Routes & Day Plans
                  </h2>
                  <p className="text-slate-600 text-sm mt-1">
                    Carefully sequenced schedules designed to minimize transit time and hit peak viewpoints at the ideal hours.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {itinerariesList.map((itin, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveItinerary(i)}
                      className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                        (activeItinerary === i || (!itinerariesList[activeItinerary] && i === 0))
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {itin.type} ({itin.durationDays}D)
                    </button>
                  ))}
                </div>
              </div>

              {/* Itinerary Banner Card */}
              {activeItin && (
                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-r from-indigo-900 to-indigo-950 rounded-3xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-2">
                        {activeItin.durationDays} Days Recommended Route
                      </div>
                      <h3 className="text-2xl font-black">{activeItin.type}</h3>
                      <p className="text-white/80 text-sm mt-1 max-w-xl">
                        Designed with morning scenic hikes, relaxing afternoon cultural pauses, and sunset viewpoints.
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
                      <div className="text-xs uppercase font-bold text-white/70">Estimated Cost</div>
                      <div className="text-2xl font-black text-white mt-0.5">
                        ₹{typeof activeItin.estimatedCost === 'number' ? activeItin.estimatedCost.toLocaleString() : '5,000'}
                      </div>
                      <div className="text-[11px] text-white/60">per person (excl. transport)</div>
                    </div>
                  </div>

                  {/* Day-by-Day Timeline */}
                  <div className="space-y-6">
                    {(activeItin.days || []).map((day) => (
                      <div key={day.day} className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white">
                          <h4 className="font-black text-base flex items-center gap-2.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                            Day {day.day}
                          </h4>
                          <span className="text-xs text-slate-300 font-medium">
                            {day.activities?.length || 0} scheduled experiences
                          </span>
                        </div>

                        <div className="divide-y divide-slate-100">
                          {(day.activities || []).map((act, j) => (
                            <div key={j} className="p-5 sm:p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-start gap-4">
                              <div className="shrink-0 w-28">
                                <span className="inline-block px-3 py-1 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black uppercase tracking-wide">
                                  {act.time}
                                </span>
                              </div>
                              <div className="flex-1">
                                <h5 className="font-bold text-slate-900 text-base">{act.activity}</h5>
                                <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">
                                  {act.description}
                                </p>
                              </div>
                              {typeof act.costEstimate === 'number' && act.costEstimate > 0 && (
                                <div className="shrink-0 sm:text-right">
                                  <span className="inline-block px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-100">
                                    ₹{act.costEstimate.toLocaleString()}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Plan Trip CTA */}
                  <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-black text-indigo-950 text-base">Want to customize this itinerary?</h4>
                      <p className="text-indigo-800 text-xs sm:text-sm mt-0.5">
                        Our AI Travel Planner can adapt this plan to your exact dates, budget, and travel preferences.
                      </p>
                    </div>
                    <Link
                      href={`/itinerary?destination=${encodeURIComponent(dest.name)}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/20 shrink-0"
                    >
                      <Sparkles className="w-4 h-4" />
                      Customize in AI Planner
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* 4. TRAVEL COSTS & TRANSIT TAB */}
        {activeTab === 'costs' && (() => {
          const budgetEstimates = dest.tripBudgetEstimates || {
            "2day": {
              durationDays: 2,
              accommodation: { min: 2000, max: 5500 },
              food: { min: 800, max: 2000 },
              activities: { min: 350, max: 1200 },
              totalPerPerson: { min: 3150, max: 8700 }
            },
            "4day": {
              durationDays: 4,
              accommodation: { min: 4200, max: 12000 },
              food: { min: 1600, max: 4200 },
              activities: { min: 700, max: 2500 },
              totalPerPerson: { min: 6500, max: 18700 }
            },
            "7day": {
              durationDays: 7,
              accommodation: { min: 7500, max: 22000 },
              food: { min: 2800, max: 7500 },
              activities: { min: 1400, max: 4500 },
              totalPerPerson: { min: 11700, max: 34000 }
            }
          };

          const cityTravel = dest.travelFromMajorCities || {
            "Chennai": {
              distanceKm: 420,
              flight: { available: true, priceMin: 2600, duration: "1h 15m" },
              train: { available: true, priceMin: 240, duration: "6h 30m" },
              bus: { available: true, priceMin: 550, duration: "8h" },
              cab: { available: true, priceMin: 6500, duration: "7h" }
            },
            "Bangalore": {
              distanceKm: 380,
              flight: { available: true, priceMin: 2800, duration: "1h 10m" },
              train: { available: true, priceMin: 260, duration: "7h" },
              bus: { available: true, priceMin: 650, duration: "7h 30m" },
              cab: { available: true, priceMin: 6000, duration: "6h 30m" }
            },
            "Coimbatore": {
              distanceKm: 180,
              flight: { available: false, priceMin: 0, duration: "N/A" },
              train: { available: true, priceMin: 110, duration: "3h 30m" },
              bus: { available: true, priceMin: 190, duration: "4h" },
              cab: { available: true, priceMin: 3200, duration: "3h 15m" }
            },
            "Madurai": {
              distanceKm: 160,
              flight: { available: false, priceMin: 0, duration: "N/A" },
              train: { available: true, priceMin: 95, duration: "2h 45m" },
              bus: { available: true, priceMin: 160, duration: "3h 15m" },
              cab: { available: true, priceMin: 2800, duration: "2h 45m" }
            }
          };

          return (
            <div className="space-y-10">
              {/* Trip Budgets */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 mb-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                      Estimated Trip Budgets
                    </h2>
                    <p className="text-slate-600 text-sm mt-0.5">
                      Realistic expense projections per person in Indian Rupees (₹).
                    </p>
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full w-fit">
                    Calculated for Tamil Nadu Travel
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(budgetEstimates).map(([key, b]) => b && (
                    <div
                      key={key}
                      className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-black text-xs uppercase tracking-wider mb-3">
                          {b.durationDays} Days Trip
                        </div>
                        <div className="text-2xl font-black text-slate-900">
                          ₹{(b.totalPerPerson?.min || 0).toLocaleString()} – ₹{(b.totalPerPerson?.max || 0).toLocaleString()}
                        </div>
                        <div className="text-xs text-indigo-600 font-semibold mb-6">Estimated Cost / Person</div>

                        <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">Accommodation</span>
                            <span className="font-bold text-slate-800">₹{(b.accommodation?.min || 0).toLocaleString()}–{(b.accommodation?.max || 0).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">Food & Dining</span>
                            <span className="font-bold text-slate-800">₹{(b.food?.min || 0).toLocaleString()}–{(b.food?.max || 0).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">Activities & Entry</span>
                            <span className="font-bold text-slate-800">₹{(b.activities?.min || 0).toLocaleString()}–{(b.activities?.max || 0).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transit Connectivity */}
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  Connectivity & Travel Options from Major Cities
                </h3>
                <p className="text-slate-600 text-sm mb-6">
                  Compare flight, train, government bus, and private taxi routes to {dest.name}.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(cityTravel).map(([city, info]) => (
                    <div key={city} className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-indigo-600" />
                          <h4 className="font-black text-slate-900 text-lg">From {city}</h4>
                        </div>
                        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                          {info.distanceKm} km away
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {info.flight?.available ? (
                          <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
                            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs mb-1">
                              <Plane className="w-4 h-4" /> Flight
                            </div>
                            <div className="font-black text-blue-950 text-base">
                              ₹{(info.flight.priceMin || 0).toLocaleString()}
                            </div>
                            <div className="text-xs text-blue-700 mt-0.5">{info.flight.duration}</div>
                          </div>
                        ) : (
                          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 opacity-60">
                            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs mb-1">
                              <Plane className="w-4 h-4" /> Flight
                            </div>
                            <div className="text-xs font-medium text-slate-500">Via nearby airport</div>
                          </div>
                        )}

                        {info.train?.available && (
                          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                            <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1">
                              <Train className="w-4 h-4" /> Train
                            </div>
                            <div className="font-black text-emerald-950 text-base">
                              ₹{(info.train.priceMin || 0).toLocaleString()}
                            </div>
                            <div className="text-xs text-emerald-700 mt-0.5">{info.train.duration}</div>
                          </div>
                        )}

                        {info.bus?.available && (
                          <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-100">
                            <div className="flex items-center gap-2 text-orange-600 font-bold text-xs mb-1">
                              <Bus className="w-4 h-4" /> State Bus
                            </div>
                            <div className="font-black text-orange-950 text-base">
                              ₹{(info.bus.priceMin || 0).toLocaleString()}
                            </div>
                            <div className="text-xs text-orange-700 mt-0.5">{info.bus.duration}</div>
                          </div>
                        )}

                        {info.cab?.available && (
                          <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-100">
                            <div className="flex items-center gap-2 text-purple-600 font-bold text-xs mb-1">
                              <Map className="w-4 h-4" /> Taxi / Cab
                            </div>
                            <div className="font-black text-purple-950 text-base">
                              ₹{(info.cab.priceMin || 0).toLocaleString()}
                            </div>
                            <div className="text-xs text-purple-700 mt-0.5">{info.cab.duration}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget Guidance Callout */}
              <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl border border-amber-200 flex items-start gap-4">
                <Info className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-black text-amber-950 text-base">Pro Budget Tip for Tamil Nadu</h4>
                  <p className="text-amber-900 text-sm mt-1 leading-relaxed">
                    Tamil Nadu State Transport Corporation (SETC & TNSTC) operates punctual, budget-friendly ultra-deluxe and AC sleeper buses connecting major railway hubs directly to high-altitude hill stations and coastal points. Book train berths 30–60 days in advance via IRCTC for guaranteed confirmed tickets.
                  </p>
                </div>
              </div>
            </div>
          );
        })()}

        {/* 5. FOOD & CULTURE TAB */}
        {activeTab === 'food' && (
          <div className="space-y-10">
            {/* Local Delicacies */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Authentic Regional Delicacies
                  </h2>
                  <p className="text-slate-600 text-sm mt-0.5">
                    Traditional flavors, breakfast staples, and iconic desserts unique to {dest.name}.
                  </p>
                </div>
                <span className="text-xs font-bold text-orange-800 bg-orange-100 px-3 py-1.5 rounded-full">
                  Must-Taste
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {((dest.localFood && dest.localFood.length > 0)
                  ? dest.localFood
                  : ['Authentic Madras Degree Filter Coffee', 'Steaming Ghee Roast Dosa & Chutneys', 'Chettinad Pepper Chicken', 'Crispy Medu Vada with Sambar', 'Traditional South Indian Thali']
                ).map((food, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
                      <UtensilsCrossed className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="text-sm sm:text-base font-bold text-slate-900">{food}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Places to Eat & Stay */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Restaurants */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
                <h3 className="font-black text-slate-900 text-lg mb-4 flex items-center gap-2.5">
                  <Utensils className="w-5 h-5 text-orange-600" />
                  <span>Iconic Eateries & Mess</span>
                </h3>
                <div className="space-y-3">
                  {((dest.restaurants && dest.restaurants.length > 0)
                    ? dest.restaurants
                    : [
                        { name: 'Authentic Local Mess', cuisine: 'Traditional South Indian' },
                        { name: 'Heritage Dining Room', cuisine: 'Regional Non-Veg & Veg' }
                      ]
                  ).map((r, i) => {
                    const name = typeof r === 'string' ? r : r.name;
                    const cuisine = typeof r === 'string' ? '' : r.cuisine;
                    return (
                      <div key={i} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
                        <span className="font-bold text-slate-900 text-sm truncate pr-2">{name}</span>
                        {cuisine && (
                          <span className="text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shrink-0">
                            {cuisine}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hotels */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
                <h3 className="font-black text-slate-900 text-lg mb-4 flex items-center gap-2.5">
                  <Hotel className="w-5 h-5 text-indigo-600" />
                  <span>Curated Accommodations</span>
                </h3>
                <div className="space-y-3">
                  {((dest.hotels && dest.hotels.length > 0)
                    ? dest.hotels
                    : [
                        { name: 'Heritage Luxury Resort', price: '₹7,500/night' },
                        { name: 'Hotel Tamil Nadu (TTDC)', price: '₹2,400/night' },
                        { name: 'Comfort Boutique Homestay', price: '₹1,800/night' }
                      ]
                  ).map((h, i) => {
                    const name = typeof h === 'string' ? h : h.name;
                    const price = typeof h === 'string' ? '' : h.price;
                    return (
                      <div key={i} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
                        <span className="font-bold text-slate-900 text-sm truncate pr-2">{name}</span>
                        {price && (
                          <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100 shrink-0">
                            {price}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Shopping & Crafts */}
            <div>
              <h3 className="text-lg font-black text-slate-900 mb-3">Authentic Crafts & Souvenirs</h3>
              <div className="flex flex-wrap gap-2.5">
                {((dest.shopping && dest.shopping.length > 0)
                  ? dest.shopping
                  : ['Handloom Silk & Cotton Textiles', 'Traditional Brass Statues & Lamps', 'Spices & Cold-Pressed Oils', 'Handmade Craft Souvenirs']
                ).map((s, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-2xl bg-pink-50 text-pink-800 text-xs sm:text-sm font-bold border border-pink-100 flex items-center gap-2"
                  >
                    <span>🛍️</span> {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Cultural Context */}
            {dest.culture && (
              <div className="p-6 bg-purple-50 rounded-3xl border border-purple-100">
                <h3 className="font-black text-purple-950 text-lg mb-2">Culture, Heritage & Folklore</h3>
                <p className="text-purple-900 text-sm sm:text-base leading-relaxed">
                  {dest.culture}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 6. PRACTICAL TRAVEL GUIDE TAB */}
        {activeTab === 'practical' && (
          <div className="space-y-10">
            {/* Connectivity Grid */}
            <div>
              <div className="pb-4 border-b border-slate-200 mb-6">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Getting There & Regional Transit
                </h2>
                <p className="text-slate-600 text-sm mt-0.5">
                  Nearest connectivity points for air, rail, and road travel.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: Plane, label: 'Nearest Airport', value: dest.nearestAirport || 'Coimbatore / Chennai / Madurai International', color: 'text-blue-600 bg-blue-50' },
                  { icon: Train, label: 'Railway Station', value: dest.nearestRailwayStation || 'Connected via Southern Railway', color: 'text-emerald-600 bg-emerald-50' },
                  { icon: Bus, label: 'Central Bus Stand', value: dest.nearestBusStand || 'Central State Bus Station (SETC / TNSTC)', color: 'text-orange-600 bg-orange-50' },
                ].map((t) => (
                  <div key={t.label} className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${t.color}`}>
                      <t.icon className="w-6 h-6" />
                    </div>
                    <div className="text-xs uppercase font-bold text-slate-400 mb-1">{t.label}</div>
                    <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{t.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Local Transit Guide */}
            <div className="p-6 bg-blue-50/80 rounded-3xl border border-blue-100 space-y-2">
              <h3 className="font-black text-blue-950 text-lg">Local Transit & Getting Around</h3>
              <p className="text-blue-900 text-sm sm:text-base leading-relaxed">
                {dest.transport || 'Local auto-rickshaws, state buses, and tourist taxis provide convenient transport across the destination.'}
              </p>
            </div>

            {/* Climate & Weather */}
            <div className="p-6 bg-amber-50/80 rounded-3xl border border-amber-200 space-y-2">
              <h3 className="font-black text-amber-950 text-lg">Climate & Best Time to Visit</h3>
              <p className="text-amber-900 text-sm sm:text-base leading-relaxed">
                {dest.weather || 'Pleasant weather during winter and post-monsoon months; ideal for sightseeing and outdoor exploration.'}
              </p>
            </div>

            {/* Essential Travel Tips */}
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-4">Essential Traveler Tips</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {((dest.travelTips && dest.travelTips.length > 0)
                  ? dest.travelTips
                  : [
                      'Carry valid government photo ID (Aadhaar or Passport) for temple permits and forest entry checkposts.',
                      'Dress conservatively covering shoulders and knees when visiting sacred temples.',
                      'Carry cash as network connectivity can be intermittent in high-altitude ghat points.'
                    ]
                ).map((tip, i) => (
                  <div key={i} className="flex gap-3.5 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
                    <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-relaxed">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Packing List */}
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Recommended Packing Checklist</h3>
              <div className="flex flex-wrap gap-2.5">
                {((dest.packingTips && dest.packingTips.length > 0)
                  ? dest.packingTips
                  : ['Comfortable walking shoes', 'Cotton clothing for daytime', 'Sunscreen & sunglasses', 'Water bottle', 'Power bank']
                ).map((item, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-semibold flex items-center gap-2 shadow-xs"
                  >
                    <Check className="w-4 h-4 text-emerald-600" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ─── BOTTOM FULL-WIDTH CTA ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 mt-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-purple-950 p-8 sm:p-12 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> AI Trip Planner
            </div>
            <h3 className="text-2xl sm:text-4xl font-black leading-tight">
              Ready to explore {dest.name}?
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Let Voyage AI generate a personalized day-by-day travel plan with real budget estimates, local food stops, and route maps.
            </p>
          </div>

          <Link
            href={`/itinerary?destination=${encodeURIComponent(dest.name)}`}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-indigo-950 hover:bg-indigo-50 font-black text-sm sm:text-base shadow-lg transition-all hover:scale-105 shrink-0"
          >
            <span>Plan My {dest.name} Trip</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

// ─── Main Explore Page ────────────────────────────────────────────────────────

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialDest = searchParams.get('dest') || null;

  const { destinations, loading, error } = useDestinationIndex();
  const [search, setSearch] = React.useState(initialQuery);
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [activeBudget, setActiveBudget] = React.useState('All');
  const [activePersona, setActivePersona] = React.useState('All');
  const [showFilters, setShowFilters] = React.useState(false);
  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(initialDest);
  const [sortBy, setSortBy] = React.useState<'rating' | 'name' | 'adventureScore'>('rating');

  React.useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null && q !== undefined) {
      setSearch(q);
    }
    const d = searchParams.get('dest');
    if (d) {
      setSelectedSlug(d);
    }
  }, [searchParams]);

  // Synchronize browser history and URL params
  const handleSelectDestination = (slug: string | null) => {
    setSelectedSlug(slug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (slug) {
        url.searchParams.set('dest', slug);
      } else {
        url.searchParams.delete('dest');
      }
      window.history.pushState({}, '', url.toString());
    }
  };

  // Listen to browser Back/Forward buttons
  React.useEffect(() => {
    const onPopState = () => {
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        setSelectedSlug(url.searchParams.get('dest'));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Filter logic
  const filtered = React.useMemo(() => {
    let result = [...destinations];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(d =>
        (d.name || '').toLowerCase().includes(q) ||
        (d.state || '').toLowerCase().includes(q) ||
        (d.tags || []).some(t => (t || '').toLowerCase().includes(q)) ||
        (d.category || '').toLowerCase().includes(q)
      );
    }

    if (activeCategory !== 'All') {
      result = result.filter(d => d.category === activeCategory || d.category?.startsWith(activeCategory));
    }

    if (activeBudget !== 'All') {
      result = result.filter(d => d.budget === activeBudget);
    }

    if (activePersona === 'Family') result = result.filter(d => d.familyFriendly);
    if (activePersona === 'Couples') result = result.filter(d => d.coupleFriendly);
    if (activePersona === 'Solo') result = result.filter(d => d.soloFriendly);
    if (activePersona === 'Adventure') result = result.filter(d => d.adventureScore >= 7);
    if (activePersona === 'Hidden Gems') result = result.filter(d => d.hiddenGem);

    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'adventureScore') return b.adventureScore - a.adventureScore;
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [destinations, search, activeCategory, activeBudget, activePersona, sortBy]);

  const stats = React.useMemo(() => ({
    total: destinations.length,
    states: new Set(destinations.map(d => d.state)).size,
    categories: new Set(destinations.map(d => d.category)).size,
  }), [destinations]);

  // If a destination is selected, render the immersive full-page destination hub
  if (selectedSlug) {
    return (
      <DestinationDetailView
        slug={selectedSlug}
        onBack={() => handleSelectDestination(null)}
      />
    );
  }

  // Otherwise, render the master catalog & search directory
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ─── Hero Section ─── */}
      <div className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-hidden">
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-bold uppercase tracking-widest mb-5 border border-white/10">
              <Compass className="w-3.5 h-3.5" />
              Tamil Nadu Curated Travel Guide
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 leading-tight">
              Explore<br />
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                Tamil Nadu
              </span>
            </h1>
            <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              From the misty pine peaks of the Nilgiris to ancient Chola granite sanctuaries and the sacred convergence of three oceans. Discover {stats.total} hand-curated destinations with verified photography and real local routes.
            </p>
          </motion.div>

          {/* Stats Bar */}
          <div className="flex justify-center gap-4 sm:gap-8 mb-10 flex-wrap">
            {[
              { label: 'Destinations', value: stats.total },
              { label: 'State', value: 'Tamil Nadu' },
              { label: 'Curated Spots', value: '140+' },
              { label: 'Signature Itineraries', value: '28+' },
            ].map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.08 * idx, type: 'spring' }}
                className="text-center bg-white/5 backdrop-blur-md px-5 sm:px-6 py-3.5 rounded-2xl border border-white/10"
              >
                <div className="text-2xl sm:text-3xl font-black text-white">{s.value}</div>
                <div className="text-white/60 text-[10px] sm:text-xs uppercase tracking-widest font-bold mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Search Input Box */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search hill stations, temples, waterfalls, heritage towns..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-12 pr-10 py-4 bg-white/10 backdrop-blur-md text-white placeholder-white/50 rounded-2xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white/20 transition-all text-sm font-medium"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Filters & Grid Area ─── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Category Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
          {CATEGORIES.map(cat => {
            const Icon = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-500'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            {/* Personas */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl">
              {['All', 'Family', 'Couples', 'Solo', 'Adventure', 'Hidden Gems'].map(p => (
                <button
                  key={p}
                  onClick={() => setActivePersona(p)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activePersona === p
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Budget Filter */}
            <select
              value={activeBudget}
              onChange={e => setActiveBudget(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl focus:outline-none cursor-pointer"
            >
              <option value="All">All Budgets</option>
              <option value="Budget">Budget</option>
              <option value="Mid-range">Mid-range</option>
              <option value="Luxury">Luxury</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl focus:outline-none cursor-pointer"
            >
              <option value="rating">Top Rated</option>
              <option value="adventureScore">Adventure Score</option>
              <option value="name">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Results Count Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-black text-slate-900 text-base flex items-center gap-2">
            <span>{filtered.length} Destination{filtered.length !== 1 ? 's' : ''} in Tamil Nadu</span>
            {activeCategory !== 'All' && (
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                {activeCategory}
              </span>
            )}
          </h2>

          {(search || activeCategory !== 'All' || activeBudget !== 'All' || activePersona !== 'All') && (
            <button
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
                setActiveBudget('All');
                setActivePersona('All');
              }}
              className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Clear all filters
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 rounded-3xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20 bg-white rounded-3xl border border-red-100 p-8">
            <div className="text-4xl mb-3">⚠️</div>
            <h3 className="font-black text-slate-900 text-lg mb-1">Could not load destinations</h3>
            <p className="text-slate-500 text-sm">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/80 p-8">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-black text-slate-900 text-xl mb-2">No matching destinations</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
              Try adjusting your search terms, changing the category, or clearing the active budget filters.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
                setActiveBudget('All');
                setActivePersona('All');
              }}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Destinations Grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((dest) => (
              <DestinationCard
                key={dest.slug}
                dest={dest}
                onClick={() => handleSelectDestination(dest.slug)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
