'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Star, Clock, Calendar, X, ChevronRight, ChevronDown,
  Mountain, Waves, Utensils, Camera, Trees, Globe, Compass,
  Users, Heart, Zap, Filter, SlidersHorizontal, ArrowLeft,
  Navigation, Wallet, Plane, Train, Bus, Map as MapIcon, Hotel,
  UtensilsCrossed, CheckCircle2, Info, Sparkles, Share2,
  Check, ArrowRight, Maximize2, Plus, Eye, Home, Layers,
  ExternalLink, ThumbsUp, MessageSquare, ShieldCheck, Grid
} from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUserStore } from '@/store';
import { toast } from 'sonner';

import defaultMahabalipuram from '../../../../public/data/destinations/India/TamilNadu/mahabalipuram.json';
import defaultDestinationsIndex from '../../../../public/data/destinations/destinations-index.json';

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

interface AttractionItem {
  id?: string;
  name: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  description: string;
  duration?: string;
  entryFee?: string;
  image?: string;
  coordinates?: { lat: number; lng: number };
  location?: string;
}

interface SuggestedItinerary {
  id: string;
  title: string;
  subtitle: string;
  placesCount: number;
  durationDays: number;
  image: string;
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
  topAttractions: AttractionItem[];
  suggestedItineraries?: SuggestedItinerary[];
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
  { id: 'Heritage', label: 'Heritage & Temples', icon: Info },
  { id: 'Hill Station', label: 'Hill Stations', icon: Mountain },
  { id: 'Culture', label: 'Culture & Palaces', icon: Camera },
  { id: 'Nature', label: 'Nature & Waterfalls', icon: Trees },
  { id: 'Coastal', label: 'Coastal & Beaches', icon: Waves },
  { id: 'Adventure', label: 'Adventure & Ghats', icon: Zap },
  { id: 'City', label: 'Metropolitan', icon: Navigation },
];

// ─── Client Cache for All Destinations ────────────────────────────────────────

const DEST_CACHE: Record<string, FullDestination> = {
  mahabalipuram: defaultMahabalipuram as any,
};

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useDestinationIndex() {
  const [destinations, setDestinations] = React.useState<DestinationIndex[]>(defaultDestinationsIndex as any);
  const [loading, setLoading] = React.useState(false);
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
  const [destination, setDestination] = React.useState<FullDestination | null>(
    slug ? (DEST_CACHE[slug] || (slug === 'mahabalipuram' ? (defaultMahabalipuram as any) : null)) : null
  );
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!slug) { setDestination(null); return; }

    // Instant return if in cache
    if (DEST_CACHE[slug]) {
      setDestination(DEST_CACHE[slug]);
      return;
    }

    setLoading(true);
    fetch(`/data/destinations/India/TamilNadu/${slug}.json?v=` + Date.now())
      .then(r => r.json())
      .then(data => {
        DEST_CACHE[slug] = data;
        setDestination(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [slug]);

  return { destination, loading };
}

// ─── Interactive Map Component ────────────────────────────────────────────────

interface MapWidgetProps {
  destination: FullDestination;
  spots: AttractionItem[];
  onSelectSpot: (spot: AttractionItem) => void;
  onExpandMap: () => void;
}

function InteractiveMapWidget({ destination, spots, onSelectSpot, onExpandMap }: MapWidgetProps) {
  const [viewMode, setViewMode] = React.useState<'map' | 'list'>('map');
  const [zoomLevel, setZoomLevel] = React.useState(14);
  const [hoveredSpot, setHoveredSpot] = React.useState<AttractionItem | null>(null);

  const PIN_COLORS = [
    { bg: 'bg-purple-600', text: 'text-purple-600' },
    { bg: 'bg-blue-600', text: 'text-blue-600' },
    { bg: 'bg-emerald-600', text: 'text-emerald-600' },
    { bg: 'bg-amber-600', text: 'text-amber-600' },
    { bg: 'bg-rose-600', text: 'text-rose-600' },
  ];

  const mapSpots = spots.slice(0, 5);

  const isCoastal = destination.category === 'Coastal' ||
    (destination.tags || []).some(t => t.toLowerCase().includes('beach') || t.toLowerCase().includes('coast')) ||
    ['mahabalipuram', 'chennai', 'kanyakumari', 'rameshwaram'].includes(destination.slug);

  const isHillStation = destination.category === 'Hill Station' ||
    destination.category === 'Adventure' ||
    (destination.altitude && destination.altitude > 800) ||
    ['ooty', 'kodaikanal', 'yercaud', 'valparai', 'kolli-hills'].includes(destination.slug);

  // Custom pin relative coordinates inside widget
  const pinPositions = [
    { top: '30%', left: '60%' },
    { top: '45%', left: '38%' },
    { top: '65%', left: '55%' },
    { top: '75%', left: '30%' },
    { top: '48%', left: '76%' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col">
      {/* Top Toggle Bar */}
      <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
        <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'map'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Map View</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>List View</span>
          </button>
        </div>

        <button
          onClick={onExpandMap}
          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-lg transition-colors"
          title="Fullscreen Map"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Map or List View Area */}
      {viewMode === 'map' ? (
        <div className="relative h-64 sm:h-72 w-full bg-[#e8ecef] overflow-hidden select-none">
          {/* Cartographic Background based on geography */}
          <div className={`absolute inset-0 ${isHillStation ? 'bg-[#d8ebd8]' : 'bg-[#e5ece5]'}`}>
            {/* Coastal Waters for coastal destinations */}
            {isCoastal && (
              <div className="absolute inset-y-0 right-0 w-[42%] bg-[#cbe3fb] border-l-2 border-[#a7d0fa] flex items-center justify-center pointer-events-none">
                <span className="text-[#3a7bbb] font-extrabold text-[12px] tracking-widest uppercase opacity-75 rotate-90 select-none">
                  {destination.slug === 'kanyakumari' ? 'Indian Ocean' : 'Bay of Bengal'}
                </span>
              </div>
            )}

            {/* Hill Station Mountain Contours */}
            {isHillStation && (
              <div className="absolute inset-0 opacity-25 pointer-events-none">
                <svg className="w-full h-full stroke-emerald-800 fill-none" strokeWidth="1.5">
                  <path d="M 0 50 Q 80 20 160 60 T 320 40 T 480 70" />
                  <path d="M 0 120 Q 90 90 180 130 T 360 110 T 500 140" />
                  <path d="M 0 200 Q 100 170 200 210 T 400 190 T 520 220" />
                </svg>
              </div>
            )}

            {/* Stylized Road Network */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-white" strokeWidth="3" fill="none">
              <path d="M 120 0 L 125 100 L 135 180 L 140 300" stroke="#fefefe" strokeWidth="4" />
              <path d="M 50 80 L 125 100 L 220 115" stroke="#fff" strokeWidth="3" />
              <path d="M 30 160 L 135 180 L 230 195" stroke="#fff" strokeWidth="3" />
            </svg>
          </div>

          {/* Interactive Spot Markers */}
          {mapSpots.map((spot, i) => {
            const pin = PIN_COLORS[i % PIN_COLORS.length];
            const coords = pinPositions[i] || { top: `${30 + i * 14}%`, left: `${40 + (i % 2) * 20}%` };
            const isHovered = hoveredSpot?.name === spot.name;

            return (
              <div
                key={spot.name || i}
                style={{ top: coords.top, left: coords.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group"
                onMouseEnter={() => setHoveredSpot(spot)}
                onMouseLeave={() => setHoveredSpot(null)}
                onClick={() => onSelectSpot(spot)}
              >
                {/* Pin Head */}
                <div className="relative flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full ${pin.bg} text-white flex items-center justify-center shadow-md border-2 border-white transition-transform group-hover:scale-125`}
                  >
                    <Camera className="w-3 h-3" />
                  </div>

                  {/* Pin Pill Label */}
                  <div
                    className="ml-1.5 px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-xs text-[11px] font-bold text-slate-800 whitespace-nowrap transition-all group-hover:border-blue-500 group-hover:text-blue-600 max-w-[130px] truncate"
                  >
                    {spot.name.split('(')[0].trim()}
                  </div>
                </div>

                {/* Hover Tooltip Card */}
                {isHovered && (
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 p-2.5 rounded-xl bg-slate-900 text-white shadow-xl z-30 text-xs pointer-events-none animate-in fade-in zoom-in-95 duration-150">
                    <div className="font-bold">{spot.name}</div>
                    <div className="text-[10px] text-amber-300 mt-0.5 flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-amber-300" />
                      <span>{spot.rating || 4.8} ({spot.reviewCount || 862} reviews)</span>
                    </div>
                    <div className="text-[10px] text-slate-300 mt-1 line-clamp-2">{spot.description}</div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Map Zoom Controls */}
          <div className="absolute right-3 top-3 flex flex-col gap-1.5 z-20">
            <button
              onClick={() => setZoomLevel(z => Math.min(18, z + 1))}
              className="w-7 h-7 bg-white rounded-lg shadow-sm border border-slate-200/80 font-bold text-slate-700 flex items-center justify-center hover:bg-slate-50 active:scale-95 text-sm"
              title="Zoom In"
            >
              +
            </button>
            <button
              onClick={() => setZoomLevel(z => Math.max(10, z - 1))}
              className="w-7 h-7 bg-white rounded-lg shadow-sm border border-slate-200/80 font-bold text-slate-700 flex items-center justify-center hover:bg-slate-50 active:scale-95 text-sm"
              title="Zoom Out"
            >
              −
            </button>
          </div>

          {/* Floating Action Button at Bottom Right */}
          <div className="absolute bottom-3 right-3 z-20">
            <button
              onClick={onExpandMap}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>View Full Map</span>
            </button>
          </div>
        </div>
      ) : (
        /* List View of Sights */
        <div className="p-3 space-y-2 max-h-72 overflow-y-auto">
          {spots.map((spot, i) => (
            <div
              key={spot.name || i}
              onClick={() => onSelectSpot(spot)}
              className="p-2.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-colors cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                  {i + 1}
                </div>
                <div className="truncate">
                  <div className="font-bold text-slate-800 text-xs truncate">{spot.name}</div>
                  <div className="text-[11px] text-slate-400 truncate">{spot.category || 'Historic Monument'}</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-blue-600 shrink-0">Details →</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Destination Detail View (Full Page Hub) ──────────────────────────────────

function DestinationDetailView({
  slug,
  allDestinations,
  onSelectDestination,
  onBackToDirectory
}: {
  slug: string;
  allDestinations: DestinationIndex[];
  onSelectDestination: (s: string) => void;
  onBackToDirectory: () => void;
}) {
  const router = useRouter();
  const { destination: dest, loading } = useFullDestination(slug);

  // Active section tab
  const [activeTab, setActiveTab] = React.useState('overview');

  // Interactive controls
  const [activeCategoryFilter, setActiveCategoryFilter] = React.useState('All');
  const [attractionSort, setAttractionSort] = React.useState('popularity');
  const [aboutExpanded, setAboutExpanded] = React.useState(false);
  const [selectedSpotModal, setSelectedSpotModal] = React.useState<AttractionItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [showFullMapModal, setShowFullMapModal] = React.useState(false);

  // AI Planner Widget Form State
  const [plannerDuration, setPlannerDuration] = React.useState('2 Days');
  const [plannerStyle, setPlannerStyle] = React.useState('Balanced');
  const [plannerInterests, setPlannerInterests] = React.useState<string[]>(['Temples', 'Beaches', 'History']);
  const [customInterestInput, setCustomInterestInput] = React.useState('');
  const [showAddInterest, setShowAddInterest] = React.useState(false);

  // Active Itinerary Selection for Itineraries Tab
  const [activeItineraryTab, setActiveItineraryTab] = React.useState(0);

  // Favorites
  const { favorites, toggleFavoriteDestination } = useUserStore();
  const isFavorite = slug ? favorites.destinations.includes(slug) : false;

  // Scroll to top on slug change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveTab('overview');
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
        <p className="text-slate-600 font-bold text-base">Loading {slug} travel guide...</p>
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-5xl mb-4">🗺️</div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Destination not found</h2>
        <p className="text-slate-500 text-sm mb-6">Could not load details for &quot;{slug}&quot;.</p>
        <button
          onClick={onBackToDirectory}
          className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-md hover:bg-blue-700 transition-colors"
        >
          ← Browse All Destinations
        </button>
      </div>
    );
  }

  // Top attractions
  const allAttractions: AttractionItem[] = dest.topAttractions || [];

  // Compose 4-photo collage from verified spot images or gallery images
  const collageImages = [
    dest.topAttractions?.[0]?.image || dest.galleryImages?.[0] || dest.coverImage,
    dest.topAttractions?.[1]?.image || dest.galleryImages?.[1] || dest.coverImage,
    dest.topAttractions?.[2]?.image || dest.galleryImages?.[2] || dest.coverImage,
    dest.topAttractions?.[3]?.image || dest.galleryImages?.[3] || dest.coverImage,
  ];

  // All gallery preview images
  const fullGallery = [
    dest.coverImage,
    ...collageImages,
    ...(dest.galleryImages || [])
  ];

  // Filtered attractions based on category pill
  const filteredAttractions = allAttractions.filter(attr => {
    if (activeCategoryFilter === 'All') return true;
    const cat = (attr.category || '').toLowerCase();
    const filter = activeCategoryFilter.toLowerCase();
    return cat.includes(filter) || filter.includes(cat);
  });

  // Suggested Itineraries
  const suggestedItineraries: SuggestedItinerary[] = dest.suggestedItineraries && dest.suggestedItineraries.length > 0
    ? dest.suggestedItineraries
    : [
        {
          id: '1-day-highlights',
          title: '1 Day Highlights',
          subtitle: 'Cover the top attractions',
          placesCount: Math.min(8, allAttractions.length || 5),
          durationDays: 1,
          image: dest.coverImage
        },
        {
          id: '2-days-cultural-escape',
          title: '2 Days Signature Trail',
          subtitle: 'Heritage, scenery and local cuisine',
          placesCount: allAttractions.length || 10,
          durationDays: 2,
          image: collageImages[1] || dest.coverImage
        }
      ];

  // Extract unique category pills from actual attractions
  const distinctCats = Array.from(new Set(allAttractions.map(a => a.category).filter(Boolean))) as string[];
  const categoryPills = [
    { id: 'All', label: `All (${allAttractions.length})` },
    ...distinctCats.map(cat => ({
      id: cat,
      label: `${cat} (${allAttractions.filter(a => a.category === cat).length})`
    }))
  ];

  // Section tabs
  const SECTION_TABS = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'attractions', label: `Attractions (${allAttractions.length})`, icon: MapPin },
    { id: 'itineraries', label: 'Itineraries', icon: Calendar },
    { id: 'food', label: 'Food & Culture', icon: Utensils },
    { id: 'costs', label: 'Travel Costs', icon: Wallet },
    { id: 'info', label: 'Travel Info', icon: Info },
    { id: 'reviews', label: 'Reviews', icon: Star },
  ];

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Destination link copied to clipboard!');
    }
  };

  const handleToggleInterest = (interest: string) => {
    setPlannerInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleAddCustomInterest = () => {
    if (customInterestInput.trim()) {
      if (!plannerInterests.includes(customInterestInput.trim())) {
        setPlannerInterests(prev => [...prev, customInterestInput.trim()]);
      }
      setCustomInterestInput('');
      setShowAddInterest(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 pb-20">

      {/* ─── 0. PROMINENT TOP DESTINATION SELECTOR BAR (ALL 14 PLACES) ─── */}
      <section className="pt-2 mb-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-xl bg-blue-50 text-blue-600 font-bold">
                <Compass className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-black text-slate-900">Tamil Nadu Destinations:</span>
                <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                  {allDestinations.length} Places Available
                </span>
              </div>
            </div>

            <button
              onClick={onBackToDirectory}
              className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-all"
            >
              <Grid className="w-3.5 h-3.5 text-blue-600" />
              <span>Browse All in Grid View</span>
            </button>
          </div>

          {/* Horizontal Scrollable Destination Strip */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
            {allDestinations.map(d => {
              const isSelected = d.slug === slug;
              return (
                <button
                  key={d.slug}
                  onClick={() => onSelectDestination(d.slug)}
                  className={`flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border text-left shrink-0 transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/80 shadow-xs ring-2 ring-blue-500/20'
                      : 'border-slate-200/90 bg-white hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <img
                    src={d.coverImage}
                    alt={d.name}
                    className="w-9 h-9 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className={`text-xs font-bold leading-tight truncate max-w-[120px] ${isSelected ? 'text-blue-900 font-black' : 'text-slate-800'}`}>
                      {d.name.split('(')[0].trim()}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                      <span className="truncate max-w-[70px]">{d.category}</span>
                      <span>•</span>
                      <span className="text-amber-500 font-bold">★ {d.rating}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 1. CINEMATIC HERO GALLERY SECTION ─── */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">

          {/* Left Wide Panoramic Hero Banner (~68% width) */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden min-h-[440px] sm:min-h-[500px] flex flex-col justify-between p-6 sm:p-9 shadow-sm bg-slate-900">
            {/* Background Image with Dark Sunset Vignette */}
            <img
              src={dest.coverImage}
              alt={dest.name}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/25" />

            {/* Top Row: Breadcrumb */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/80 font-medium">
                <button
                  onClick={onBackToDirectory}
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Explore</span>
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                <span>India</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                <button onClick={onBackToDirectory} className="hover:text-white transition-colors">
                  Tamil Nadu
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                <span className="font-bold text-white">{dest.name.split('(')[0].trim()}</span>
              </nav>
            </div>

            {/* Bottom Content Area */}
            <div className="relative z-10 space-y-3.5 mt-auto">
              {/* Category Pill */}
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-[11px] font-black tracking-widest uppercase">
                  {dest.category.toUpperCase()} SITE
                </span>
              </div>

              {/* Destination Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                {dest.name}
              </h1>

              {/* Meta Row & Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/90">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-white" />
                    <span>Tamil Nadu, India</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-bold">{typeof dest.rating === 'number' ? dest.rating.toFixed(1) : '4.8'}</span>
                    <span className="text-white/70">
                      ({typeof dest.reviewCount === 'number' ? dest.reviewCount.toLocaleString() : '1,245'} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-300" />
                    <span>Curated Tourist Destination</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-white/80" />
                    <span>{dest.idealDuration || '2–3 days'}</span>
                  </div>
                </div>

                {/* Hero Action Buttons */}
                <div className="flex items-center gap-2">
                  {/* Save Button */}
                  <button
                    onClick={() => {
                      toggleFavoriteDestination(dest.slug);
                      toast.success(isFavorite ? 'Removed from saved places' : 'Saved to your places!');
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                      isFavorite
                        ? 'bg-rose-500 text-white hover:bg-rose-600'
                        : 'bg-white text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : 'text-slate-700'}`} />
                    <span>{isFavorite ? 'Saved' : 'Save'}</span>
                  </button>

                  {/* Share Button */}
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-800 hover:bg-slate-100 text-xs font-bold transition-all shadow-sm"
                  >
                    <Share2 className="w-3.5 h-3.5 text-slate-700" />
                    <span>Share</span>
                  </button>

                  {/* Plan a Trip Button */}
                  <Link
                    href={`/itinerary?destination=${encodeURIComponent(dest.name)}`}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md hover:shadow-blue-500/25 active:scale-95"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Plan a Trip</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right 2x2 Photo Gallery Collage (~32% width) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 min-h-[440px] sm:min-h-[500px]">
            {/* Photo 1: Top-Left */}
            <div
              onClick={() => setLightboxIndex(0)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group bg-slate-200"
            >
              <img
                src={collageImages[0]}
                alt={dest.topAttractions?.[0]?.name || dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>

            {/* Photo 2: Top-Right */}
            <div
              onClick={() => setLightboxIndex(1)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group bg-slate-200"
            >
              <img
                src={collageImages[1]}
                alt={dest.topAttractions?.[1]?.name || dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>

            {/* Photo 3: Bottom-Left */}
            <div
              onClick={() => setLightboxIndex(2)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group bg-slate-200"
            >
              <img
                src={collageImages[2]}
                alt={dest.topAttractions?.[2]?.name || dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>

            {/* Photo 4: Bottom-Right with +25 Photos Overlay */}
            <div
              onClick={() => setLightboxIndex(3)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group bg-slate-800"
            >
              <img
                src={collageImages[3]}
                alt={dest.topAttractions?.[3]?.name || dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75"
              />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex flex-col items-center justify-center text-white transition-all group-hover:bg-black/60">
                <Camera className="w-5 h-5 mb-1 text-white" />
                <span className="font-extrabold text-lg leading-tight">+{allAttractions.length + 15}</span>
                <span className="text-[11px] font-bold text-white/90">Photos</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 2. HORIZONTAL SECTION NAVIGATION TAB BAR ─── */}
      <section className="my-6">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs px-2 py-1 flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-hide">
          {SECTION_TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
                  isActive
                    ? 'text-blue-600 font-black'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-600 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── 3. TAB CONTENT: OVERVIEW (2-COLUMN GRID) ─── */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* ─── LEFT COLUMN (~68% width) ─── */}
          <div className="lg:col-span-8 space-y-8">

            {/* A. "About Destination" Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                {/* Left Inner: Thumbnail + Narrative + Tags */}
                <div className="md:col-span-7 space-y-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={dest.coverImage}
                      alt={dest.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0 shadow-xs"
                    />
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        About {dest.name.split('(')[0].trim()}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5">
                        {dest.description}
                      </p>
                    </div>
                  </div>

                  {/* Expanded Narrative */}
                  {aboutExpanded && dest.history && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-xs sm:text-sm text-slate-600 pt-2 border-t border-slate-100 leading-relaxed"
                    >
                      <p className="font-semibold text-slate-800 mb-1">Historical Heritage & Culture:</p>
                      {dest.history}
                    </motion.div>
                  )}

                  {/* Tag Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {Array.from(new Set(dest.tags || [])).slice(0, 7).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read More Toggle */}
                  <button
                    onClick={() => setAboutExpanded(!aboutExpanded)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                  >
                    <span>{aboutExpanded ? 'Read less ∧' : 'Read more ⌵'}</span>
                  </button>
                </div>

                {/* Right Inner: 5 Key Metrics Mini-Grid */}
                <div className="md:col-span-5 md:border-l md:border-slate-100 md:pl-6 space-y-3.5">
                  {/* Metric 1: Best Time to Visit */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <span className="text-sm">☀️</span>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 font-medium">Best Time to Visit</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800">{dest.bestSeason || 'Oct – Mar'}</div>
                    </div>
                  </div>

                  {/* Metric 2: Ideal Duration */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 font-medium">Ideal Duration</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800">{dest.idealDuration || '2 – 3 Days'}</div>
                    </div>
                  </div>

                  {/* Metric 3: Budget Range */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <span className="font-bold text-xs">₹</span>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 font-medium">Budget Range</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800">
                        {dest.budget === 'Luxury' ? '₹8,000 – ₹18,000' : dest.budget === 'Budget' ? '₹2,000 – ₹5,000' : '₹3,500 – ₹8,000'} <span className="text-[10px] text-slate-400 font-normal">(per person)</span>
                      </div>
                    </div>
                  </div>

                  {/* Metric 4: Nearest Airport */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Plane className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400 font-medium">Nearest Airport</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                        {dest.nearestAirport ? dest.nearestAirport.split('—')[0].trim() : 'Regional Airport'}
                      </div>
                    </div>
                  </div>

                  {/* Metric 5: Nearest Railway Station */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Train className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400 font-medium">Nearest Railway Station</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                        {dest.nearestRailwayStation ? dest.nearestRailwayStation.split('/')[0].trim() : 'Connected via Southern Railway'}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* B. "Top Attractions" Section */}
            <div className="space-y-4">
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Top Attractions</h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Explore the most popular places in {dest.name.split('(')[0].trim()}
                  </p>
                </div>

                {/* Sort By Dropdown */}
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-xs text-slate-400 font-medium">Sort by:</span>
                  <select
                    value={attractionSort}
                    onChange={e => setAttractionSort(e.target.value)}
                    className="bg-white border border-slate-200 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="popularity">Popularity</option>
                    <option value="rating">Top Rated</option>
                    <option value="name">Alphabetical</option>
                  </select>
                </div>
              </div>

              {/* Category Filter Pills Bar */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
                {categoryPills.map(pill => {
                  const active = activeCategoryFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      onClick={() => setActiveCategoryFilter(pill.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                        active
                          ? 'bg-blue-600 text-white shadow-xs font-bold'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              {/* 4-Card Attractions Grid (2x2 on desktop) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(filteredAttractions.length > 0 ? filteredAttractions.slice(0, 4) : allAttractions.slice(0, 4)).map((spot, idx) => (
                  <div
                    key={spot.name || idx}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group"
                  >
                    {/* Spot Photo */}
                    <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={spot.image || dest.coverImage}
                        alt={spot.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Heart Save Icon Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toast.success(`Saved "${spot.name}" to favorites!`);
                        }}
                        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 flex items-center justify-center transition-all"
                      >
                        <Heart className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Spot Details Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title */}
                        <h4 className="font-bold text-slate-900 text-base leading-tight">
                          {spot.name}
                        </h4>

                        {/* Rating & Category Row */}
                        <div className="flex items-center gap-2 mt-1.5 text-xs">
                          <div className="flex items-center gap-1 text-amber-500 font-bold">
                            <Star className="w-3 h-3 fill-amber-400" />
                            <span>{spot.rating || 4.8}</span>
                            <span className="text-slate-400 font-normal">({spot.reviewCount || 862} reviews)</span>
                          </div>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500 font-medium flex items-center gap-1">
                            🏛 {spot.category || 'Sight'}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-slate-600 text-xs mt-2 line-clamp-2 leading-relaxed">
                          {spot.description}
                        </p>

                        {/* Duration & Fee Chips */}
                        <div className="flex items-center gap-2 mt-3 text-[11px] text-slate-600">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {spot.duration || '1–2 hours'}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100">
                            {spot.entryFee || 'Free'}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons Row */}
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => setSelectedSpotModal(spot)}
                          className="py-1.5 px-3 rounded-lg border border-blue-600 text-blue-600 font-bold text-xs hover:bg-blue-50 text-center transition-colors"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => {
                            toast.success(`Added "${spot.name}" to trip itinerary!`);
                          }}
                          className="py-1.5 px-3 rounded-lg bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 text-center transition-colors shadow-xs"
                        >
                          Add to Trip
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All Attractions Link */}
              <div className="pt-2 text-center">
                <button
                  onClick={() => setActiveTab('attractions')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <span>View all {allAttractions.length} attractions in {dest.name.split('(')[0].trim()}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* ─── RIGHT COLUMN SIDEBAR (~32% width) ─── */}
          <div className="lg:col-span-4 space-y-6">

            {/* 1. Interactive Map Widget */}
            <InteractiveMapWidget
              destination={dest}
              spots={allAttractions}
              onSelectSpot={(s) => setSelectedSpotModal(s)}
              onExpandMap={() => setShowFullMapModal(true)}
            />

            {/* 2. AI Travel Planner Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <h3 className="font-bold text-slate-900 text-base">AI Travel Planner</h3>
              </div>
              <p className="text-xs text-slate-500 -mt-2">
                Create a personalized itinerary for {dest.name.split('(')[0].trim()}
              </p>

              {/* Form Controls */}
              <div className="space-y-3 pt-1">
                {/* 2-Column Selects: Duration & Style */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Trip Duration</label>
                    <select
                      value={plannerDuration}
                      onChange={e => setPlannerDuration(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold px-2.5 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="1 Day">1 Day</option>
                      <option value="2 Days">2 Days</option>
                      <option value="3 Days">3 Days</option>
                      <option value="4 Days">4 Days</option>
                      <option value="5 Days">5 Days</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Travel Style</label>
                    <select
                      value={plannerStyle}
                      onChange={e => setPlannerStyle(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold px-2.5 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="Balanced">Balanced</option>
                      <option value="Relaxed">Relaxed</option>
                      <option value="Fast-Paced">Fast-Paced</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Adventure">Adventure</option>
                    </select>
                  </div>
                </div>

                {/* Interests Chips */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1.5">Interests (optional)</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['Temples', 'Beaches', 'History', 'Food'].map(item => {
                      const selected = plannerInterests.includes(item);
                      return (
                        <button
                          key={item}
                          onClick={() => handleToggleInterest(item)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                            selected
                              ? 'bg-blue-600 text-white font-bold shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}

                    {/* Extra selected interests */}
                    {plannerInterests.filter(i => !['Temples', 'Beaches', 'History', 'Food'].includes(i)).map(item => (
                      <button
                        key={item}
                        onClick={() => handleToggleInterest(item)}
                        className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-xs"
                      >
                        {item}
                      </button>
                    ))}

                    {/* Add Button */}
                    {!showAddInterest ? (
                      <button
                        onClick={() => setShowAddInterest(true)}
                        className="px-2.5 py-1 rounded-full text-xs font-medium border border-dashed border-slate-300 text-slate-500 hover:border-slate-400 hover:text-slate-800 transition-colors"
                      >
                        + Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 w-full mt-1">
                        <input
                          type="text"
                          placeholder="e.g. Surfing, Photography"
                          value={customInterestInput}
                          onChange={e => setCustomInterestInput(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && handleAddCustomInterest()}
                          className="flex-1 bg-slate-50 border border-slate-200 text-xs px-2.5 py-1 rounded-lg focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={handleAddCustomInterest}
                          className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold"
                        >
                          Add
                        </button>
                        <button
                          onClick={() => setShowAddInterest(false)}
                          className="p-1 text-slate-400 hover:text-slate-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Generate Button */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      const params = new URLSearchParams({
                        destination: dest.name,
                        duration: plannerDuration,
                        style: plannerStyle,
                        interests: plannerInterests.join(','),
                      });
                      router.push(`/itinerary?${params.toString()}`);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Generate My Itinerary</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Suggested Itineraries Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-base">Suggested Itineraries</h3>
                <button
                  onClick={() => setActiveTab('itineraries')}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-0.5"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Itinerary List Items */}
              <div className="space-y-2.5">
                {suggestedItineraries.map((itin) => (
                  <div
                    key={itin.id}
                    onClick={() => setActiveTab('itineraries')}
                    className="p-2.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all cursor-pointer flex items-center gap-3 group"
                  >
                    <img
                      src={itin.image}
                      alt={itin.title}
                      className="w-14 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-blue-600 transition-colors truncate">
                        {itin.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {itin.subtitle}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400 font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-blue-500" />
                          {itin.placesCount} places
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 text-blue-500" />
                          {itin.durationDays} day{itin.durationDays > 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ─── 4. TAB CONTENT: ATTRACTIONS ─── */}
      {activeTab === 'attractions' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                All Attractions in {dest.name.split('(')[0].trim()}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Showing {allAttractions.length} verified historic sites, viewpoints, and natural spots.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                {allAttractions.length} Curated Sights
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allAttractions.map((spot, idx) => (
              <div
                key={spot.name || idx}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={spot.image || dest.coverImage}
                    alt={spot.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] font-bold">
                    #{idx + 1}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                      {spot.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{spot.rating || 4.8}</span>
                      </div>
                      <span>•</span>
                      <span>{spot.category || 'Sight'}</span>
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2.5 leading-relaxed">
                      {spot.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium">
                      {spot.duration || '1–2 hours'} • {spot.entryFee || 'Free'}
                    </span>
                    <button
                      onClick={() => setSelectedSpotModal(spot)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── 5. TAB CONTENT: ITINERARIES ─── */}
      {activeTab === 'itineraries' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Curated Travel Routes & Day Schedules
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Optimized sequences designed to visit top viewpoints during ideal hours and avoid rush.
              </p>
            </div>
          </div>

          {/* Itinerary Selectors */}
          <div className="flex flex-wrap gap-2">
            {(dest.itineraries || []).map((itin, idx) => (
              <button
                key={idx}
                onClick={() => setActiveItineraryTab(idx)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeItineraryTab === idx
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {itin.type} ({itin.durationDays}D)
              </button>
            ))}
          </div>

          {/* Active Itinerary Days Timeline */}
          {dest.itineraries?.[activeItineraryTab] && (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-950 rounded-2xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-2">
                    {dest.itineraries[activeItineraryTab].durationDays} Days Recommended Sequence
                  </span>
                  <h3 className="text-2xl font-black">{dest.itineraries[activeItineraryTab].type}</h3>
                  <p className="text-white/80 text-xs sm:text-sm mt-1 max-w-xl">
                    Covers top highlights, scenic trails, cultural viewpoints, and local culinary stops.
                  </p>
                </div>
                <div className="sm:text-right bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl border border-white/10 shrink-0">
                  <div className="text-[11px] uppercase font-bold text-white/70">Estimated Cost</div>
                  <div className="text-2xl font-black text-white">
                    ₹{dest.itineraries[activeItineraryTab].estimatedCost?.toLocaleString() || '5,500'}
                  </div>
                  <div className="text-[10px] text-white/60">per person (activities & food)</div>
                </div>
              </div>

              {/* Days List */}
              <div className="space-y-4">
                {(dest.itineraries[activeItineraryTab].days || []).map(day => (
                  <div key={day.day} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="bg-slate-900 px-6 py-3.5 text-white flex items-center justify-between">
                      <h4 className="font-bold text-sm flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400" />
                        Day {day.day} Schedule
                      </h4>
                      <span className="text-xs text-slate-400">{day.activities?.length || 0} stops</span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {(day.activities || []).map((act, j) => (
                        <div key={j} className="p-5 flex flex-col sm:flex-row sm:items-start gap-4 hover:bg-slate-50/60 transition-colors">
                          <div className="shrink-0 w-24">
                            <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold">
                              {act.time}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h5 className="font-bold text-slate-900 text-sm">{act.activity}</h5>
                            <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                              {act.description}
                            </p>
                          </div>
                          {typeof act.costEstimate === 'number' && act.costEstimate > 0 && (
                            <span className="shrink-0 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                              ₹{act.costEstimate}
                            </span>
                          )}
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

      {/* ─── 6. TAB CONTENT: FOOD & CULTURE ─── */}
      {activeTab === 'food' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Regional Flavors & Local Cuisine</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Famous regional specialties, street food highlights, and authentic dining experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(dest.localFood || [
              'Authentic Tamil Nadu Filter Coffee',
              'Crispy Ghee Roast Dosa with Chutneys',
              'Traditional South Indian Thali on Banana Leaf',
              'Chettinad Spiced Curry & Flaky Parotta',
              'Fresh Coconut Water & Local Sweets'
            ]).map((dish, i) => (
              <div key={i} className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <UtensilsCrossed className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{dish}</h4>
                  <span className="text-[11px] text-slate-400 font-medium">Regional Specialty</span>
                </div>
              </div>
            ))}
          </div>

          {dest.culture && (
            <div className="p-6 bg-gradient-to-br from-indigo-50/70 to-blue-50/70 rounded-2xl border border-indigo-100 space-y-2">
              <h3 className="font-bold text-indigo-950 text-base">Cultural Traditions & Heritage</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {dest.culture}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ─── 7. TAB CONTENT: TRAVEL COSTS ─── */}
      {activeTab === 'costs' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Trip Costs & Travel Budget Estimates</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Transparent cost breakdowns for solo travelers, couples, and families across different stay tiers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: 'Budget Explorer', cost: '₹1,500 – ₹2,500', desc: 'Homestays/hostels, public transport, local eateries', icon: Wallet, color: 'border-emerald-200 bg-emerald-50/30' },
              { tier: 'Mid-range Comfort', cost: '₹3,500 – ₹6,500', desc: '3-star boutique hotels, private cab, popular restaurants', icon: Star, color: 'border-blue-200 bg-blue-50/30' },
              { tier: 'Premium Luxury', cost: '₹9,000 – ₹20,000+', desc: '4/5-star heritage resorts, dedicated chauffeur, fine dining', icon: Sparkles, color: 'border-purple-200 bg-purple-50/30' }
            ].map(b => (
              <div key={b.tier} className={`p-6 rounded-2xl border ${b.color} bg-white shadow-xs space-y-3`}>
                <div className="flex items-center gap-2">
                  <b.icon className="w-5 h-5 text-slate-700" />
                  <h3 className="font-bold text-slate-900 text-base">{b.tier}</h3>
                </div>
                <div className="text-2xl font-black text-slate-900">{b.cost}</div>
                <div className="text-xs text-slate-400">per person / per day</div>
                <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Major Cities Transit */}
          {dest.travelFromMajorCities && (
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-4">
              <h3 className="font-bold text-slate-900 text-base">Travel Transit from Major Hubs</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.entries(dest.travelFromMajorCities).map(([city, transit]) => (
                  <div key={city} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="font-bold text-slate-900 text-sm flex items-center justify-between">
                      <span>From {city}</span>
                      <span className="text-xs text-blue-600 font-bold">{transit.distanceKm} km</span>
                    </div>
                    <div className="text-xs text-slate-600 space-y-1">
                      <div>🚗 Cab: {transit.cab.duration} (₹{transit.cab.priceMin}–{transit.cab.priceMax})</div>
                      <div>🚌 Bus: {transit.bus.duration} (₹{transit.bus.priceMin}–{transit.bus.priceMax})</div>
                      {transit.train.available && (
                        <div>🚆 Train: {transit.train.duration} (₹{transit.train.priceMin}–{transit.train.priceMax})</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── 8. TAB CONTENT: TRAVEL INFO ─── */}
      {activeTab === 'info' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Essential Travel Information</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Connections, transit tips, weather advice, and etiquette.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs">
              <Plane className="w-6 h-6 text-blue-600 mb-2" />
              <div className="text-xs uppercase font-bold text-slate-400">Nearest Airport</div>
              <div className="text-sm font-bold text-slate-900 mt-1">{dest.nearestAirport}</div>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs">
              <Train className="w-6 h-6 text-emerald-600 mb-2" />
              <div className="text-xs uppercase font-bold text-slate-400">Railway Station</div>
              <div className="text-sm font-bold text-slate-900 mt-1">{dest.nearestRailwayStation}</div>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs">
              <Bus className="w-6 h-6 text-orange-600 mb-2" />
              <div className="text-xs uppercase font-bold text-slate-400">Bus Stand</div>
              <div className="text-sm font-bold text-slate-900 mt-1">{dest.nearestBusStand}</div>
            </div>
          </div>

          {/* Travel Tips */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-3">
            <h3 className="font-bold text-slate-900 text-base">Key Traveler Tips</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              {(dest.travelTips && dest.travelTips.length > 0 ? dest.travelTips : [
                'Book mountain train and temple permits early during peak festive weekends.',
                'Carry cash as digital UPI connectivity can fluctuate in hill view points and forest trails.',
                'Dress respectfully covering shoulders and knees when entering active temple sanctums.'
              ]).map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ─── 9. TAB CONTENT: REVIEWS ─── */}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          {/* Reviews Score Banner */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-black text-slate-900">{dest.rating || '4.8'}</div>
                <div className="flex items-center justify-center gap-1 text-amber-400 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-slate-400 mt-1">Based on {dest.reviewCount?.toLocaleString() || '1,245'} reviews</div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-1.5 w-44 sm:w-60 text-xs">
                {[
                  { stars: 5, pct: '82%' },
                  { stars: 4, pct: '14%' },
                  { stars: 3, pct: '3%' },
                  { stars: 2, pct: '1%' },
                  { stars: 1, pct: '0%' },
                ].map(r => (
                  <div key={r.stars} className="flex items-center gap-2">
                    <span className="w-4 text-slate-500 font-bold">{r.stars}★</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: r.pct }} />
                    </div>
                    <span className="w-8 text-slate-400 text-right font-medium">{r.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => toast.info('Review submission is open to logged-in travelers.')}
              className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs sm:text-sm hover:bg-blue-700 transition-colors shadow-sm self-start sm:self-auto"
            >
              Write a Review
            </button>
          </div>

          {/* User Reviews List */}
          <div className="space-y-4">
            {[
              {
                id: '1',
                author: 'Anand S.',
                rating: 5,
                date: 'October 2026',
                travelerType: 'Couples',
                title: `Unforgettable experience in ${dest.name.split('(')[0].trim()}`,
                comment: `Visited early in the morning before crowds arrived. The scenery, local food, and cultural landmarks are world-class. Highly recommended for a relaxed weekend or family vacation.`,
                helpful: 42
              },
              {
                id: '2',
                author: 'Elena Rostova',
                rating: 5,
                date: 'September 2026',
                travelerType: 'Solo Traveler',
                title: 'Stunning photography and friendly locals',
                comment: `The viewpoints and heritage architecture exceeded expectations. Excellent local transportation and delicious authentic South Indian delicacies everywhere.`,
                helpful: 29
              }
            ].map(rev => (
              <div key={rev.id} className="p-6 bg-white rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                      {rev.author[0]}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{rev.author}</div>
                      <div className="text-[11px] text-slate-400">{rev.travelerType} • {rev.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <h4 className="font-bold text-slate-900 text-sm">{rev.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{rev.comment}</p>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                  <button
                    onClick={() => toast.success('Marked as helpful!')}
                    className="flex items-center gap-1.5 hover:text-slate-600 transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Helpful ({rev.helpful})</span>
                  </button>
                  <span className="text-[11px]">Verified Traveler Review</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── MODAL: ATTRACTION DETAILS MODAL ─── */}
      {selectedSpotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]"
          >
            <div className="relative h-60 w-full bg-slate-900 shrink-0">
              <img
                src={selectedSpotModal.image || dest.coverImage}
                alt={selectedSpotModal.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedSpotModal(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-blue-600 text-white font-bold text-xs">
                {selectedSpotModal.category || 'Sight'}
              </div>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-900">{selectedSpotModal.name}</h3>
                <div className="flex items-center gap-1 text-amber-500 font-bold text-xs bg-amber-50 px-2.5 py-1 rounded-lg">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{selectedSpotModal.rating || 4.8}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedSpotModal.description}
              </p>

              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-xl text-xs">
                <div>
                  <span className="text-slate-400 font-medium">Recommended Time</span>
                  <div className="font-bold text-slate-800 mt-0.5">{selectedSpotModal.duration || '1–2 hours'}</div>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Entry Fee</span>
                  <div className="font-bold text-slate-800 mt-0.5">{selectedSpotModal.entryFee || 'Free'}</div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => setSelectedSpotModal(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 text-center"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    toast.success(`"${selectedSpotModal.name}" added to your trip!`);
                    setSelectedSpotModal(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 text-center shadow-sm"
                >
                  Add to My Trip
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ─── MODAL: FULL PHOTO LIGHTBOX ─── */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 select-none">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => setLightboxIndex(prev => (prev === null ? 0 : (prev - 1 + fullGallery.length) % fullGallery.length))}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-lg font-bold"
          >
            ‹
          </button>

          <button
            onClick={() => setLightboxIndex(prev => (prev === null ? 0 : (prev + 1) % fullGallery.length))}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-lg font-bold"
          >
            ›
          </button>

          <div className="max-w-4xl max-h-[80vh] flex flex-col items-center">
            <img
              src={fullGallery[lightboxIndex % fullGallery.length]}
              alt="Gallery Preview"
              className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-2xl"
            />
            <div className="text-white text-xs font-bold mt-4">
              Photo {(lightboxIndex % fullGallery.length) + 1} of {fullGallery.length} • {dest.name}
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: FULLSCREEN MAP MODAL ─── */}
      {showFullMapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full h-[80vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapIcon className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-sm">Interactive Map: {dest.name}</h3>
              </div>
              <button
                onClick={() => setShowFullMapModal(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 w-full relative">
              <iframe
                title={`${dest.name} Map`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${dest.coordinates.lng - 0.05}%2C${dest.coordinates.lat - 0.04}%2C${dest.coordinates.lng + 0.05}%2C${dest.coordinates.lat + 0.04}&layer=mapnik&marker=${dest.coordinates.lat}%2C${dest.coordinates.lng}`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// ─── Master Catalog / All Destinations Grid View ───────────────────────────────

function MasterDestinationsCatalog({
  destinations,
  loading,
  error,
  onSelect
}: {
  destinations: DestinationIndex[];
  loading: boolean;
  error: string | null;
  onSelect: (slug: string) => void;
}) {
  const [search, setSearch] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [activeBudget, setActiveBudget] = React.useState('All');
  const [sortBy, setSortBy] = React.useState<'rating' | 'name'>('rating');

  const filtered = React.useMemo(() => {
    let result = [...destinations];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        (d.tags || []).some(t => t.toLowerCase().includes(q))
      );
    }
    if (activeCategory !== 'All') {
      result = result.filter(d => d.category === activeCategory || d.category?.startsWith(activeCategory));
    }
    if (activeBudget !== 'All') {
      result = result.filter(d => d.budget === activeBudget);
    }
    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });
    return result;
  }, [destinations, search, activeCategory, activeBudget, sortBy]);

  return (
    <div className="space-y-8 py-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-3 inline-block">
            Tamil Nadu Travel Guide
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Explore All Destinations</h1>
          <p className="text-white/70 text-sm sm:text-base mt-2 max-w-xl">
            Choose any destination to view its complete TripAdvisor/Airbnb-style travel hub with photos, top attractions, itineraries, and map pins.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search destinations in Tamil Nadu..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/10 text-white placeholder-white/50 rounded-xl border border-white/20 text-xs sm:text-sm focus:outline-none focus:bg-white/20"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
        {CATEGORIES.map(cat => {
          const Icon = cat.icon;
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                active
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(dest => (
          <div
            key={dest.slug}
            onClick={() => onSelect(dest.slug)}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden cursor-pointer hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
              <img
                src={dest.coverImage}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-bold">
                {dest.category}
              </div>
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>{dest.rating}</span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
                  {dest.name}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>{dest.idealDuration}</span>
                <span className="font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                  Open Destination Hub →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page Export ─────────────────────────────────────────────────────────

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const { destinations, loading, error } = useDestinationIndex();

  const destQuery = searchParams.get('dest');
  const allQuery = searchParams.get('all');

  // If ?all=true, show catalog; otherwise show destination hub (defaults to mahabalipuram)
  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(
    allQuery === 'true' ? null : (destQuery || 'mahabalipuram')
  );

  React.useEffect(() => {
    const d = searchParams.get('dest');
    const a = searchParams.get('all');
    if (a === 'true') {
      setSelectedSlug(null);
    } else if (d) {
      setSelectedSlug(d);
    } else if (!destQuery && !a) {
      setSelectedSlug('mahabalipuram');
    }
  }, [searchParams, destQuery]);

  const handleSelectDestination = (slug: string) => {
    setSelectedSlug(slug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('dest', slug);
      url.searchParams.delete('all');
      window.history.pushState({}, '', url.toString());
    }
  };

  const handleBackToDirectory = () => {
    setSelectedSlug(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('dest');
      url.searchParams.set('all', 'true');
      window.history.pushState({}, '', url.toString());
    }
  };

  // If a destination is selected (default 'mahabalipuram')
  if (selectedSlug) {
    return (
      <DestinationDetailView
        slug={selectedSlug}
        allDestinations={destinations}
        onSelectDestination={handleSelectDestination}
        onBackToDirectory={handleBackToDirectory}
      />
    );
  }

  // Otherwise master directory
  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 sm:px-6">
      <MasterDestinationsCatalog
        destinations={destinations}
        loading={loading}
        error={error}
        onSelect={handleSelectDestination}
      />
    </div>
  );
}
