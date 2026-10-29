'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Star, Clock, Calendar, X, ChevronRight,
  Mountain, Waves, Utensils, Camera, Trees, Globe, Compass,
  Users, Heart, Zap, TrendingUp, Filter, SlidersHorizontal,
  ArrowLeft, Navigation, Wallet, Sun, Snowflake, CloudRain,
  Plane, Train, Bus, Map, Hotel, UtensilsCrossed, Backpack,
  CheckCircle2, Info, Gift
} from 'lucide-react';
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
  altitude: number;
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
  luxuryScore: number;
  budgetScore: number;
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
  { id: 'All', label: 'All', icon: Globe, color: 'from-slate-600 to-slate-800' },
  { id: 'Adventure', label: 'Adventure', icon: Mountain, color: 'from-emerald-500 to-teal-700' },
  { id: 'Beach', label: 'Beach', icon: Waves, color: 'from-cyan-400 to-blue-600' },
  { id: 'Nature', label: 'Nature', icon: Trees, color: 'from-green-500 to-emerald-700' },
  { id: 'Culture', label: 'Culture', icon: Camera, color: 'from-violet-500 to-purple-700' },
  { id: 'Heritage', label: 'Heritage', icon: Info, color: 'from-rose-500 to-pink-700' },
  { id: 'Hill Station', label: 'Hill Station', icon: Mountain, color: 'from-teal-500 to-cyan-700' },
  { id: 'Pilgrimage', label: 'Pilgrimage', icon: Compass, color: 'from-amber-500 to-orange-700' },
  { id: 'Wildlife', label: 'Wildlife', icon: Zap, color: 'from-lime-500 to-green-700' },
  { id: 'City', label: 'City', icon: Navigation, color: 'from-blue-500 to-indigo-700' },
];

const BUDGET_COLORS: Record<string, string> = {
  Budget: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  'Mid-range': 'text-blue-600 bg-blue-50 border-blue-200',
  Luxury: 'text-amber-600 bg-amber-50 border-amber-200',
};

const CAT_GRADIENTS: Record<string, string> = {
  Adventure: 'from-emerald-500 to-teal-700',
  Beach: 'from-cyan-400 to-blue-600',
  Nature: 'from-green-500 to-emerald-700',
  Culture: 'from-violet-500 to-purple-700',
  Pilgrimage: 'from-amber-500 to-orange-700',
  Wildlife: 'from-lime-500 to-green-700',
  default: 'from-slate-500 to-slate-700',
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
        // Support both India and international destinations
        const countryDir = entry.country.replace(/[^a-zA-Z]/g, '');
        const stateDir = entry.state.replace(/[^a-zA-Z]/g, '').replace('and', 'and');
        return fetch(`/data/destinations/${countryDir}/${stateDir}/${slug}.json`);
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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer border border-slate-100 transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {!imgError ? (
          <img
            src={dest.coverImage}
            alt={dest.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${grad} flex items-center justify-center`}>
            <Globe className="w-12 h-12 text-white/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r ${grad} text-white text-[10px] font-black uppercase tracking-wider shadow-md`}>
            {dest.category}
          </span>
        </div>

        {/* Favorite Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleFavoriteDestination(dest.slug); }}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/20 backdrop-blur-md hover:bg-black/40 transition-colors z-10"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
        </button>

        {/* Hidden Gem badge */}
        {dest.hiddenGem && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-bold">
              💎 Hidden Gem
            </span>
          </div>
        )}

        {/* Rating overlaid at bottom */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-white text-xs font-bold">{typeof dest.rating === 'number' ? dest.rating.toFixed(1) : Number(dest.rating || 4.5).toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-black text-slate-900 text-base leading-tight group-hover:text-indigo-600 transition-colors">{dest.name}</h3>
        </div>
        <div className="flex items-center gap-1 text-slate-500 text-xs mb-2">
          <MapPin className="w-3 h-3" />
          <span>{dest.state}</span>
        </div>
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 mb-3">{dest.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {Array.from(new Set(dest.tags || [])).slice(0, 3).map((tag, idx) => (
            <span key={`${tag}-${idx}`} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">{tag}</span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <Clock className="w-3 h-3" />
              <span>{dest.idealDuration}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <Calendar className="w-3 h-3" />
              <span className="truncate max-w-[80px]">{(dest.bestSeason || 'Anytime').split(' ')[0]}...</span>
            </div>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${BUDGET_COLORS[dest.budget] || BUDGET_COLORS['Mid-range']}`}>
            {dest.budget}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Destination Detail Modal ─────────────────────────────────────────────────

function DestinationModal({ slug, onClose }: { slug: string; onClose: () => void }) {
  const { destination: dest, loading } = useFullDestination(slug);
  const [activeTab, setActiveTab] = React.useState('overview');
  const [activeItinerary, setActiveItinerary] = React.useState(0);
  const [imgError, setImgError] = React.useState(false);
  const [realSpots, setRealSpots] = React.useState<any[]>([]);
  const [spotsLoading, setSpotsLoading] = React.useState(false);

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

  // Close on Escape
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'attractions', label: 'Attractions' },
    { id: 'itineraries', label: 'Itineraries' },
    { id: 'costs', label: '✈ Travel Costs' },
    { id: 'food', label: 'Food & Culture' },
    { id: 'practical', label: 'Travel Info' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full sm:max-w-4xl bg-white sm:rounded-3xl overflow-hidden max-h-[95vh] flex flex-col shadow-2xl"
        >
          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
              <p className="text-slate-500 text-sm">Loading destination...</p>
            </div>
          )}

          {!loading && dest && (
            <>
              {/* Hero Image */}
              <div className="relative h-64 sm:h-80 shrink-0 overflow-hidden">
                {!imgError ? (
                  <img
                    src={dest.coverImage}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${CAT_GRADIENTS[dest.category] || CAT_GRADIENTS.default}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Hero content */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${CAT_GRADIENTS[dest.category] || CAT_GRADIENTS.default} text-white text-xs font-black uppercase tracking-wider`}>
                      {dest.category}
                    </span>
                    {dest.hiddenGem && <span className="px-2 py-0.5 rounded-full bg-amber-400 text-white text-xs font-bold">💎 Hidden Gem</span>}
                  </div>
                  <h2 className="text-3xl font-black text-white mb-1">{dest.name}</h2>
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{dest.state}</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />{typeof dest.rating === 'number' ? dest.rating.toFixed(1) : Number(dest.rating || 4.5).toFixed(1)} ({typeof dest.reviewCount === 'number' ? dest.reviewCount.toLocaleString() : Number(dest.reviewCount || 120).toLocaleString()} reviews)</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{dest.idealDuration}</span>
                  </div>
                </div>
              </div>

              {/* Tab Bar */}
              <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-100 shrink-0 px-5">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 px-4 py-3 text-sm font-bold transition-colors border-b-2 ${
                      activeTab === tab.id
                        ? 'border-indigo-600 text-indigo-600'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">

                {/* OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-black text-slate-900 mb-2">About {dest.name}</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">{dest.description}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-700 mb-1.5 text-sm">History</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{dest.history}</p>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { icon: Calendar, label: 'Best Season', value: dest.bestSeason },
                        { icon: Clock, label: 'Duration', value: dest.idealDuration },
                        { icon: Wallet, label: 'Budget', value: dest.budget },
                        { icon: Mountain, label: 'Altitude', value: dest.altitude > 500 ? dest.altitude + 'm' : 'Lowland' },
                      ].map(s => (
                        <div key={s.label} className="bg-slate-50 rounded-xl p-3">
                          <s.icon className="w-4 h-4 text-indigo-500 mb-1" />
                          <div className="text-[10px] text-slate-400 uppercase tracking-wide font-bold">{s.label}</div>
                          <div className="text-sm font-black text-slate-900 mt-0.5">{s.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Who is it for? */}
                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Perfect For</h4>
                      <div className="flex flex-wrap gap-2">
                        {dest.familyFriendly && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                            <Users className="w-3 h-3" /> Families
                          </span>
                        )}
                        {dest.coupleFriendly && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-100">
                            <Heart className="w-3 h-3" /> Couples
                          </span>
                        )}
                        {dest.soloFriendly && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-100">
                            <Backpack className="w-3 h-3" /> Solo Travelers
                          </span>
                        )}
                        {dest.adventureScore > 7 && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                            <Zap className="w-3 h-3" /> Adventure Seekers
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Live Spot Sights Preview */}
                    {(realSpots.length > 0 || spotsLoading) && (
                      <div className="pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                            <span>🏛 Top Sights & Spot Photography</span>
                            {realSpots.length > 0 && (
                              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                OpenTripMap Live
                              </span>
                            )}
                          </h4>
                          <button
                            onClick={() => setActiveTab('attractions')}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                          >
                            View all ({realSpots.length}) →
                          </button>
                        </div>

                        {spotsLoading ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {[1, 2, 3].map((n) => (
                              <div key={n} className="h-32 rounded-xl bg-slate-100 animate-pulse" />
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {realSpots.slice(0, 3).map((spot, idx) => (
                              <div
                                key={spot.xid || `${spot.name}-${idx}`}
                                onClick={() => setActiveTab('attractions')}
                                className="group/spot cursor-pointer bg-slate-50 rounded-xl overflow-hidden border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all flex flex-col"
                              >
                                {spot.image ? (
                                  <div className="relative h-28 w-full overflow-hidden bg-slate-200">
                                    <img
                                      src={spot.image}
                                      alt={spot.name}
                                      className="w-full h-full object-cover group-hover/spot:scale-105 transition-transform duration-300"
                                      onError={(e) => {
                                        const target = e.currentTarget as HTMLImageElement;
                                        target.onerror = null;
                                        target.src = 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=600';
                                      }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    <span className="absolute bottom-1.5 left-2 text-[10px] font-black text-white truncate max-w-[90%]">
                                      {spot.name}
                                    </span>
                                  </div>
                                ) : (
                                  <div className="h-28 w-full bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-2 text-center">
                                    <span className="text-xs font-bold text-indigo-700 line-clamp-2">{spot.name}</span>
                                  </div>
                                )}
                                <div className="p-2 text-[11px] text-slate-500 flex items-center justify-between">
                                  <span className="truncate max-w-[120px]">{spot.address || dest.name}</span>
                                  {spot.rate && (
                                    <span className="font-bold text-amber-600 shrink-0">★ {spot.rate}</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Tags */}
                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Highlights</h4>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(new Set(dest.tags || [])).map((tag, idx) => (
                          <span key={`${tag}-${idx}`} className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">{tag}</span>
                        ))}
                      </div>
                    </div>

                    {/* Activities */}
                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Things To Do</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(dest.activities || []).map((a, i) => {
                          const text = typeof a === 'string' ? a : `${a.name} (${a.price || ''})`;
                          return (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                              <span>{text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ATTRACTIONS TAB */}
                {activeTab === 'attractions' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-black text-slate-900 text-base">Top Spot Attractions</h3>
                        <p className="text-slate-500 text-xs">Authentic local sights, photography & visitor info</p>
                      </div>
                      {realSpots.length > 0 && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Live Spot Sights
                        </span>
                      )}
                    </div>

                    {spotsLoading && (
                      <div className="space-y-3">
                        {[1, 2, 3].map((n) => (
                          <div key={n} className="flex gap-4 p-4 bg-slate-50 rounded-2xl animate-pulse">
                            <div className="w-36 h-28 bg-slate-200 rounded-xl shrink-0" />
                            <div className="flex-1 space-y-2">
                              <div className="h-4 bg-slate-200 rounded w-1/3" />
                              <div className="h-3 bg-slate-200 rounded w-1/2" />
                              <div className="h-10 bg-slate-100 rounded w-full" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {!spotsLoading && realSpots.length > 0 && (
                      <div className="space-y-4">
                        {realSpots.map((spot, i) => (
                          <div
                            key={spot.xid || `${spot.name}-${i}`}
                            className="flex flex-col sm:flex-row gap-4 p-4 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-md transition-all shadow-sm"
                          >
                            {spot.image ? (
                              <div className="relative w-full sm:w-48 h-40 shrink-0 rounded-xl overflow-hidden bg-slate-100 group">
                                <img
                                  src={spot.image}
                                  alt={spot.name}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement;
                                    target.onerror = null;
                                    target.src = 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=600';
                                  }}
                                />
                                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold">
                                  #{i + 1}
                                </div>
                              </div>
                            ) : (
                              <div className="w-full sm:w-48 h-40 shrink-0 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center text-indigo-400 font-black text-2xl">
                                #{i + 1}
                              </div>
                            )}

                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-black text-slate-900 text-base">{spot.name}</h4>
                                  {spot.rate && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold shrink-0 border border-amber-200">
                                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                      {spot.rate}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5 mt-1 text-slate-500 text-xs font-medium">
                                  <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                  <span className="line-clamp-1">{spot.address || dest.name}</span>
                                </div>
                                <p className="text-slate-600 text-xs leading-relaxed mt-2.5 line-clamp-3">
                                  {spot.description}
                                </p>
                              </div>

                              <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                                <div className="flex flex-wrap gap-1.5">
                                  {(spot.kinds || []).slice(0, 3).map((k: string, idx: number) => (
                                    <span key={`${k}-${idx}`} className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">
                                      {k.replace(/_/g, ' ')}
                                    </span>
                                  ))}
                                </div>
                                {spot.wikipedia && (
                                  <a
                                    href={spot.wikipedia}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                                  >
                                    Wikipedia ↗
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {!spotsLoading && realSpots.length === 0 && (
                      <div className="space-y-3">
                        {(dest.topAttractions || []).map((a, i) => (
                          <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 font-black text-indigo-700 text-sm">
                              {i + 1}
                            </div>
                            <div>
                              <h4 className="font-black text-slate-900 text-sm">{a.name}</h4>
                              <p className="text-slate-500 text-xs mt-0.5">{a.description}</p>
                              <div className="flex items-center gap-1 mt-1 text-indigo-500 text-xs font-semibold">
                                <Navigation className="w-3 h-3" />
                                <span>{a.location}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Festivals */}
                    {dest.festivals && dest.festivals.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-bold text-slate-700 mb-3 text-sm">Festivals & Events</h4>
                        <div className="space-y-2">
                          {(dest.festivals || []).map((f, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                              <Gift className="w-4 h-4 text-amber-500 shrink-0" />
                              <span>{typeof f === 'string' ? f : (f as any).name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Culture */}
                    {dest.culture && (
                      <div className="mt-4 p-4 bg-purple-50 rounded-2xl border border-purple-100">
                        <h4 className="font-bold text-purple-800 mb-2 text-sm">Culture & Heritage</h4>
                        <p className="text-purple-700 text-sm leading-relaxed">{dest.culture}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* ITINERARIES TAB */}
                {activeTab === 'itineraries' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {(dest.itineraries || []).map((itin, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveItinerary(i)}
                          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                            activeItinerary === i
                              ? 'bg-indigo-600 text-white shadow-md'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {itin.type}
                          <span className="ml-1.5 text-xs opacity-70">{itin.durationDays}D</span>
                        </button>
                      ))}
                    </div>

                    {dest.itineraries[activeItinerary] && (
                      <div>
                        <div className="flex items-center justify-between mb-4 p-3 bg-indigo-50 rounded-xl">
                          <div>
                            <h4 className="font-black text-indigo-900">{dest.itineraries[activeItinerary].type} Itinerary</h4>
                            <p className="text-indigo-600 text-xs">{dest.itineraries[activeItinerary].durationDays} days</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-indigo-600 font-semibold">Est. Budget</div>
                            <div className="font-black text-indigo-900">₹{typeof dest.itineraries[activeItinerary]?.estimatedCost === 'number' ? dest.itineraries[activeItinerary].estimatedCost.toLocaleString() : '0'}</div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {((dest.itineraries || [])[activeItinerary]?.days || []).map(day => (
                            <div key={day.day} className="border border-slate-100 rounded-2xl overflow-hidden">
                              <div className="bg-slate-900 px-4 py-2.5">
                                <h5 className="font-black text-white text-sm">Day {day.day}</h5>
                              </div>
                              <div className="divide-y divide-slate-50">
                                {(day.activities || []).map((act, j) => (
                                  <div key={j} className="flex gap-3 p-3 hover:bg-slate-50 transition-colors">
                                    <div className="shrink-0 w-20 text-[10px] font-black text-indigo-600 uppercase tracking-wide pt-0.5">{act.time}</div>
                                    <div className="flex-1">
                                      <div className="font-bold text-slate-900 text-sm">{act.activity}</div>
                                      <div className="text-slate-500 text-xs mt-0.5">{act.description}</div>
                                    </div>
                                    <div className="shrink-0 text-right">
                                      <div className="text-xs font-bold text-emerald-600">₹{typeof act.costEstimate === 'number' ? act.costEstimate.toLocaleString() : '0'}</div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* TRAVEL COSTS TAB */}
                {activeTab === 'costs' && (
                  <div className="space-y-5">
                    {/* Trip Budget Estimates */}
                    {dest.tripBudgetEstimates && (
                      <div>
                        <h3 className="font-black text-slate-900 mb-3">Trip Budget Estimates</h3>
                        <div className="grid grid-cols-3 gap-3">
                          {Object.entries(dest.tripBudgetEstimates).map(([key, b]) => b && (
                            <div key={key} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 p-3 text-center">
                              <div className="font-black text-indigo-900 text-lg">{b.durationDays}D</div>
                              <div className="text-xs text-indigo-600 font-semibold mb-1">/person</div>
                              <div className="text-sm font-black text-indigo-800">
                                ₹{(b.totalPerPerson?.min || 0).toLocaleString()}
                              </div>
                              <div className="text-xs text-indigo-500">to ₹{(b.totalPerPerson?.max || 0).toLocaleString()}</div>
                              <div className="mt-2 space-y-1 text-xs text-left">
                                <div className="flex justify-between"><span className="text-slate-500">Hotel</span><span className="font-semibold">₹{(b.accommodation?.min || 0).toLocaleString()}</span></div>
                                <div className="flex justify-between"><span className="text-slate-500">Food</span><span className="font-semibold">₹{(b.food?.min || 0).toLocaleString()}</span></div>
                                <div className="flex justify-between"><span className="text-slate-500">Activities</span><span className="font-semibold">₹{(b.activities?.min || 0).toLocaleString()}</span></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Travel From Major Cities */}
                    {dest.travelFromMajorCities && Object.keys(dest.travelFromMajorCities).length > 0 && (
                      <div>
                        <h3 className="font-black text-slate-900 mb-3">Travel from Major Cities</h3>
                        <div className="space-y-3">
                          {Object.entries(dest.travelFromMajorCities).slice(0, 6).map(([city, info]) => (
                            <div key={city} className="bg-slate-50 rounded-xl border border-slate-100 p-3">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-slate-900">{city}</span>
                                <span className="text-xs text-slate-500">{info.distanceKm} km</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {info.flight?.available && (
                                  <div className="flex items-center gap-1.5 bg-blue-50 rounded-lg p-2">
                                    <Plane className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                    <div>
                                      <div className="text-xs font-bold text-blue-800">
                                        {info.flight.priceMin ? `₹${(info.flight.priceMin).toLocaleString()}` : 'N/A'}
                                      </div>
                                      <div className="text-[10px] text-blue-500">{info.flight.duration}</div>
                                    </div>
                                  </div>
                                )}
                                {info.train?.available && (
                                  <div className="flex items-center gap-1.5 bg-emerald-50 rounded-lg p-2">
                                    <Train className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                    <div>
                                      <div className="text-xs font-bold text-emerald-800">
                                        ₹{(info.train.priceMin || 0).toLocaleString()}
                                      </div>
                                      <div className="text-[10px] text-emerald-500">{info.train.duration}</div>
                                    </div>
                                  </div>
                                )}
                                {info.bus?.available && (
                                  <div className="flex items-center gap-1.5 bg-orange-50 rounded-lg p-2">
                                    <Bus className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                                    <div>
                                      <div className="text-xs font-bold text-orange-800">
                                        ₹{(info.bus.priceMin || 0).toLocaleString()}
                                      </div>
                                      <div className="text-[10px] text-orange-500">{info.bus.duration}</div>
                                    </div>
                                  </div>
                                )}
                                {info.cab?.available && (
                                  <div className="flex items-center gap-1.5 bg-violet-50 rounded-lg p-2">
                                    <Map className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                                    <div>
                                      <div className="text-xs font-bold text-violet-800">
                                        ₹{(info.cab.priceMin || 0).toLocaleString()}
                                      </div>
                                      <div className="text-[10px] text-violet-500">{info.cab.duration}</div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* FOOD & CULTURE TAB */}
                {activeTab === 'food' && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-black text-slate-900 mb-3">Local Food</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {(dest.localFood || []).map((food, i) => (
                          <div key={i} className="flex items-center gap-2.5 p-3 bg-orange-50 rounded-xl border border-orange-100">
                            <UtensilsCrossed className="w-4 h-4 text-orange-500 shrink-0" />
                            <span className="text-sm font-semibold text-orange-900">{food}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Where to Stay</h4>
                      <div className="space-y-2">
                        {(dest.hotels || []).map((h, i) => {
                          const text = typeof h === 'string' ? h : `${h.name} (${h.price || ''})`;
                          return (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                              <Hotel className="w-4 h-4 text-indigo-400 shrink-0" />
                              <span>{text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Where to Eat</h4>
                      <div className="space-y-2">
                        {(dest.restaurants || []).map((r, i) => {
                          const text = typeof r === 'string' ? r : `${r.name} (${r.cuisine || ''})`;
                          return (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                              <Utensils className="w-4 h-4 text-orange-400 shrink-0" />
                              <span>{text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Shopping</h4>
                      <div className="flex flex-wrap gap-2">
                        {(dest.shopping || []).map((s, i) => (
                          <span key={i} className="px-3 py-1 rounded-full bg-pink-50 text-pink-700 text-xs font-semibold border border-pink-100">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* PRACTICAL TAB */}
                {activeTab === 'practical' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { icon: Plane, label: 'Nearest Airport', value: dest.nearestAirport },
                        { icon: Train, label: 'Railway Station', value: dest.nearestRailwayStation },
                        { icon: Bus, label: 'Bus Stand', value: dest.nearestBusStand },
                      ].map(t => (
                        <div key={t.label} className="p-4 bg-slate-50 rounded-xl">
                          <t.icon className="w-5 h-5 text-indigo-500 mb-2" />
                          <div className="text-[10px] text-slate-400 uppercase tracking-wide font-bold">{t.label}</div>
                          <div className="text-sm font-bold text-slate-900 mt-1">{t.value}</div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                      <h4 className="font-bold text-blue-800 mb-2 text-sm">Getting There & Around</h4>
                      <p className="text-blue-700 text-sm leading-relaxed">{dest.transport}</p>
                    </div>

                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                      <h4 className="font-bold text-amber-800 mb-2 text-sm">Weather</h4>
                      <p className="text-amber-700 text-sm leading-relaxed">{dest.weather}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">Travel Tips</h4>
                      <div className="space-y-2">
                        {(dest.travelTips || []).map((tip, i) => (
                          <div key={i} className="flex gap-2 text-sm text-slate-600">
                            <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-700 mb-3 text-sm">What to Pack</h4>
                      <div className="flex flex-wrap gap-2">
                        {(dest.packingTips || []).map((item, i) => (
                          <span key={i} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Explore Page ────────────────────────────────────────────────────────

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const { destinations, loading, error } = useDestinationIndex();
  const [search, setSearch] = React.useState(initialQuery);
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [activeBudget, setActiveBudget] = React.useState('All');
  const [activePersona, setActivePersona] = React.useState('All');
  const [showFilters, setShowFilters] = React.useState(false);
  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(null);
  const [sortBy, setSortBy] = React.useState<'rating' | 'name' | 'adventureScore'>('rating');

  React.useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null && q !== undefined) {
      setSearch(q);
    }
  }, [searchParams]);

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
      result = result.filter(d => d.category === activeCategory);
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

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-bold uppercase tracking-widest mb-5 border border-white/10">
              <Compass className="w-3.5 h-3.5" />
              India Travel Knowledge Base
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 leading-tight">
              Explore<br/>
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Incredible India</span>
            </h1>
            <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Discover {stats.total} curated destinations across {stats.states} states. Real data, real itineraries, real experiences.
            </p>
          </motion.div>

          {/* Stats row */}
          <div className="flex justify-center gap-8 mb-10">
            <AnimatePresence mode="popLayout">
              {[
                { label: 'Destinations', value: stats.total },
                { label: 'States', value: stats.states },
                { label: 'Categories', value: stats.categories },
                { label: 'Itineraries', value: stats.total * 3 + '+' },
              ].map((s, idx) => (
                <motion.div 
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx, type: 'spring' }}
                  className="text-center bg-white/5 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <motion.div 
                    key={s.value} // Animate when value changes
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl sm:text-4xl font-black text-white"
                  >
                    {s.value}
                  </motion.div>
                  <div className="text-white/60 text-xs uppercase tracking-widest font-bold mt-1">{s.label}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search destination, state, activity, tag..."
                className="w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-xl rounded-2xl text-white placeholder-white/60 text-base border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all shadow-2xl"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white bg-white/10 p-1 rounded-full transition-colors">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Filter Bar */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Categories */}
          <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap border ${
                    active ? `bg-gradient-to-r ${cat.color} text-white border-transparent shadow-xl ring-2 ring-indigo-500/20 scale-105`
                           : 'bg-white/60 backdrop-blur-md text-slate-600 border-slate-200/50 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Filters Row */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Budget Filter */}
            <div className="flex gap-1.5">
              {['All', 'Budget', 'Mid-range', 'Luxury'].map(b => (
                <button
                  key={b}
                  onClick={() => setActiveBudget(b)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    activeBudget === b
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            <div className="h-5 border-l border-slate-200 hidden sm:block" />

            {/* Persona Filter */}
            <div className="flex gap-1.5 flex-wrap">
              {['All', 'Family', 'Couples', 'Solo', 'Adventure', 'Hidden Gems'].map(p => (
                <button
                  key={p}
                  onClick={() => setActivePersona(p)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    activePersona === p
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'rating' | 'name' | 'adventureScore')}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="rating">Sort: Top Rated</option>
              <option value="adventureScore">Sort: Adventure</option>
              <option value="name">Sort: A to Z</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-black text-slate-900 text-sm">
            {loading ? 'Loading...' : `${filtered.length} destination${filtered.length !== 1 ? 's' : ''} found`}
            {activeCategory !== 'All' && <span className="text-indigo-600 ml-1">in {activeCategory}</span>}
          </h2>
          {(search || activeCategory !== 'All' || activeBudget !== 'All' || activePersona !== 'All') && (
            <button
              onClick={() => { setSearch(''); setActiveCategory('All'); setActiveBudget('All'); setActivePersona('All'); }}
              className="text-xs text-indigo-600 font-bold hover:underline flex items-center gap-1"
            >
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 animate-pulse">
                <div className="h-48 bg-slate-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-2/3" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                  <div className="h-8 bg-slate-100 rounded" />
                  <div className="h-3 bg-slate-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">🗺️</div>
            <h3 className="font-black text-slate-900 mb-1">Couldn&apos;t load destinations</h3>
            <p className="text-slate-500 text-sm">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-black text-slate-900 mb-2">No destinations found</h3>
            <p className="text-slate-500 text-sm">Try different filters or search terms</p>
          </div>
        )}

        {/* Destinations Grid */}
        {!loading && !error && filtered.length > 0 && (
          <motion.div 
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((dest, i) => (
                <motion.div 
                  key={`${dest.slug}-${i}`} 
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: (i % 10) * 0.05 }}
                  className="break-inside-avoid"
                >
                  <DestinationCard dest={dest} onClick={() => setSelectedSlug(dest.slug)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Destination Detail Modal */}
      <AnimatePresence>
        {selectedSlug && (
          <DestinationModal
            key={selectedSlug}
            slug={selectedSlug}
            onClose={() => setSelectedSlug(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
