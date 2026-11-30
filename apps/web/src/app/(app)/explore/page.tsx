'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Star, Clock, Calendar, X, ChevronRight, ChevronLeft,
  Mountain, Waves, Utensils, Camera, Trees, Globe, Compass,
  Users, Heart, Zap, TrendingUp, Filter, SlidersHorizontal,
  ArrowLeft, Navigation, Wallet, Plane, Train, Bus, Map, Hotel,
  UtensilsCrossed, Backpack, CheckCircle2, Info, Gift, Sparkles,
  Share2, Bookmark, Check, ArrowRight, List, Maximize2, IndianRupee,
  Volume2, VolumeX, Sun, CloudRain, Wind, Droplets, Route, Printer
} from 'lucide-react';
import Link from 'next/link';
import { useUserStore } from '@/store';
import { useTripStore } from '@/store/useTripStore';
import { toast } from 'sonner';
import { useSearchParams } from 'next/navigation';
import { SpatialDestinationCard } from '@/components/explore/SpatialDestinationCard';
import { Spatial3DWidget } from '@/components/3d/Spatial3DWidget';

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

export interface AttractionSpot {
  id?: string;
  name: string;
  description: string;
  location?: string;
  image?: string;
  rating?: number;
  reviewCount?: number;
  entryFee?: string;
  duration?: string;
  category?: string;
  timings?: string;
  tips?: string;
  coordinates?: { lat: number; lng: number };
}

interface FullDestination extends DestinationIndex {
  history: string;
  altitude: number;
  temperature: string;
  nearestAirport: string;
  nearestRailwayStation: string;
  nearestBusStand: string;
  galleryImages: string[];
  topAttractions: AttractionSpot[];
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

  const [isAboutExpanded, setIsAboutExpanded] = React.useState(false);
  const [selectedAttractionCategory, setSelectedAttractionCategory] = React.useState('All');
  const [attractionSort, setAttractionSort] = React.useState('popularity');
  const [sidebarMapView, setSidebarMapView] = React.useState(true);
  const [plannerDuration, setPlannerDuration] = React.useState(2);
  const [plannerStyle, setPlannerStyle] = React.useState('Balanced');
  const [selectedSpotForModal, setSelectedSpotForModal] = React.useState<any | null>(null);
  const [favoriteSpots, setFavoriteSpots] = React.useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  // ─── Free Open-Source Feature 1: Web Speech API Audio Guide ───
  const [playingAudioSpotId, setPlayingAudioSpotId] = React.useState<string | null>(null);

  const toggleAudioGuide = (spot: any) => {
    if (!dest) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast.info('Audio guides require browser speech synthesis.');
      return;
    }

    const spotId = spot.id || spot.name;
    if (playingAudioSpotId === spotId) {
      window.speechSynthesis.cancel();
      setPlayingAudioSpotId(null);
      toast.info('Audio guide paused');
      return;
    }

    window.speechSynthesis.cancel();
    const narration = `${spot.name} in ${dest.name}, ${dest.state || 'India'}. ${spot.description}. Recommended visit duration is ${spot.duration || '1 to 2 hours'}. Entry fee is ${spot.entryFee || 'Free'}. ${spot.tips ? 'Insider travel tip: ' + spot.tips : ''}`;
    const utterance = new SpeechSynthesisUtterance(narration);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.lang.includes('en-US'));
    if (englishVoice) utterance.voice = englishVoice;

    utterance.onend = () => setPlayingAudioSpotId(null);
    utterance.onerror = () => setPlayingAudioSpotId(null);

    setPlayingAudioSpotId(spotId);
    window.speechSynthesis.speak(utterance);
    toast.success(`Playing audio guide for ${spot.name}`, {
      description: 'Listening to historical highlights and visitor advice.'
    });
  };

  React.useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [slug]);

  // ─── Free Open-Source Feature 2: Open-Meteo Real-Time Weather ───
  interface LiveWeatherState {
    temp: number;
    condition: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    daily: { day: string; max: number; min: number; icon: string }[];
  }

  const [liveWeather, setLiveWeather] = React.useState<LiveWeatherState | null>(null);
  const [weatherLoading, setWeatherLoading] = React.useState(false);

  React.useEffect(() => {
    if (!dest?.coordinates?.lat || !dest?.coordinates?.lng) return;
    setWeatherLoading(true);
    const { lat, lng } = dest.coordinates;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata`;

    fetch(url)
      .then(r => r.json())
      .then(data => {
        if (data.current && data.daily) {
          const getCondition = (code: number) => {
            if (code === 0) return { label: 'Clear Sky', icon: '☀️' };
            if (code <= 3) return { label: 'Partly Cloudy', icon: '⛅' };
            if (code <= 48) return { label: 'Misty / Foggy', icon: '🌫️' };
            if (code <= 65) return { label: 'Rainy Showers', icon: '🌧️' };
            if (code <= 82) return { label: 'Heavy Rain', icon: '⛈️' };
            return { label: 'Pleasant', icon: '🌤️' };
          };

          const currentCond = getCondition(data.current.weather_code);
          const daysNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          const dailyItems = (data.daily.time || []).slice(0, 5).map((t: string, idx: number) => {
            const date = new Date(t);
            const cond = getCondition(data.daily.weather_code[idx] || 0);
            return {
              day: idx === 0 ? 'Today' : daysNames[date.getDay()],
              max: Math.round(data.daily.temperature_2m_max[idx]),
              min: Math.round(data.daily.temperature_2m_min[idx]),
              icon: cond.icon
            };
          });

          setLiveWeather({
            temp: Math.round(data.current.temperature_2m),
            condition: currentCond.label,
            icon: currentCond.icon,
            humidity: Math.round(data.current.relative_humidity_2m),
            windSpeed: Math.round(data.current.wind_speed_10m),
            daily: dailyItems
          });
        }
      })
      .catch(() => {})
      .finally(() => setWeatherLoading(false));
  }, [dest?.coordinates?.lat, dest?.coordinates?.lng]);

  // ─── Free Open-Source Feature 3: OSRM Highway Live Route & Distance Engine ───
  const MAJOR_ORIGINS = [
    { city: 'Delhi', lat: 28.6139, lng: 77.2090 },
    { city: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    { city: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
    { city: 'Chennai', lat: 13.0827, lng: 80.2707 },
    { city: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
    { city: 'Kolkata', lat: 22.5726, lng: 88.3639 },
    { city: 'Jaipur', lat: 26.9124, lng: 75.7873 },
    { city: 'Kochi', lat: 9.9312, lng: 76.2673 },
    { city: 'Guwahati', lat: 26.1445, lng: 91.7362 },
  ];
  const [selectedOriginCity, setSelectedOriginCity] = React.useState('Bengaluru');
  const [osrmRoute, setOsrmRoute] = React.useState<{ distanceKm: number; durationHours: number; durationMins: number } | null>(null);
  const [osrmLoading, setOsrmLoading] = React.useState(false);

  React.useEffect(() => {
    if (!dest?.coordinates?.lat || !dest?.coordinates?.lng) return;
    const origin = MAJOR_ORIGINS.find(o => o.city === selectedOriginCity) || MAJOR_ORIGINS[0];
    setOsrmLoading(true);
    const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${dest.coordinates.lng},${dest.coordinates.lat}?overview=false`;

    fetch(url)
      .then(r => r.json())
      .then(data => {
        if (data.routes && data.routes[0]) {
          const r = data.routes[0];
          setOsrmRoute({
            distanceKm: parseFloat((r.distance / 1000).toFixed(1)),
            durationHours: Math.floor(r.duration / 3600),
            durationMins: Math.round((r.duration % 3600) / 60)
          });
        }
      })
      .catch(() => {})
      .finally(() => setOsrmLoading(false));
  }, [selectedOriginCity, dest?.coordinates?.lat, dest?.coordinates?.lng]);

  // Keyboard navigation for Fullscreen Photo Lightbox
  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex(prev => (prev === null ? 0 : (prev + 1) % allGalleryPhotos.length));
      if (e.key === 'ArrowLeft') setLightboxIndex(prev => (prev === null ? 0 : (prev - 1 + allGalleryPhotos.length) % allGalleryPhotos.length));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  // Full collection of all unique photos for the interactive Lightbox
  const allGalleryPhotos = React.useMemo(() => {
    if (!dest) return [];
    const list: { name: string; image: string; category?: string }[] = [];
    if (dest.coverImage) {
      list.push({ name: `${dest.name} (Overview)`, image: dest.coverImage, category: 'Landscape' });
    }
    if (Array.isArray(dest.topAttractions)) {
      for (const a of dest.topAttractions) {
        if (a.image && !list.some(p => p.image === a.image)) {
          list.push({ name: a.name, image: a.image, category: a.category || 'Attraction' });
        }
      }
    }
    if (Array.isArray(dest.galleryImages)) {
      for (const g of dest.galleryImages) {
        if (g && !list.some(p => p.image === g)) {
          list.push({ name: `${dest.name} Scene`, image: g, category: 'Gallery' });
        }
      }
    }
    return list;
  }, [dest]);

  // 4 strictly unique attraction photos for the 2x2 hero grid (never duplicate the cover banner)
  const galleryPhotos = React.useMemo(() => {
    if (!dest) return [];
    const photos: { name: string; image: string; category?: string }[] = [];
    
    // Pick unique attraction spot images that differ from coverImage
    if (Array.isArray(dest.topAttractions)) {
      for (const a of dest.topAttractions) {
        if (a.image && a.image !== dest.coverImage && !photos.some(p => p.image === a.image)) {
          photos.push({ name: a.name, image: a.image, category: a.category });
        }
      }
    }
    // Also include galleryImages if needed
    if (Array.isArray(dest.galleryImages)) {
      for (const g of dest.galleryImages) {
        if (g && g !== dest.coverImage && !photos.some(p => p.image === g)) {
          photos.push({ name: `${dest.name} Landmark`, image: g, category: 'Heritage' });
        }
      }
    }
    // Fallback only if less than 4
    if (photos.length < 4 && dest.coverImage && !photos.some(p => p.image === dest.coverImage)) {
      photos.push({ name: dest.name, image: dest.coverImage });
    }
    return photos;
  }, [dest]);

  // Dynamic filter chips with spot counts
  const categoryFiltersWithCounts = React.useMemo(() => {
    const list = dest?.topAttractions || [];
    const counts: Record<string, number> = { All: list.length };
    list.forEach(item => {
      const cat = item.category || 'Sight';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    const result = [{ id: 'All', label: 'All', count: list.length }];
    Object.keys(counts).forEach(cat => {
      if (cat !== 'All') {
        result.push({ id: cat, label: cat, count: counts[cat] });
      }
    });
    return result;
  }, [dest]);

  // Filtered and sorted spots
  const filteredTopAttractions = React.useMemo(() => {
    let list = dest?.topAttractions || [];
    if (selectedAttractionCategory !== 'All') {
      list = list.filter(item => (item.category || '').toLowerCase() === selectedAttractionCategory.toLowerCase());
    }
    if (attractionSort === 'rating') {
      return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (attractionSort === 'name') {
      return [...list].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
    return list;
  }, [dest, selectedAttractionCategory, attractionSort]);

  const toggleFavoriteSpot = (spotId: string) => {
    setFavoriteSpots(prev => 
      prev.includes(spotId) ? prev.filter(s => s !== spotId) : [...prev, spotId]
    );
    toast.success('Updated favorites');
  };

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!', {
        description: `Share ${dest?.name || 'this destination'} guide with fellow travelers.`
      });
    }
  };

  const handleAddSpotToTrip = (spot: any) => {
    if (!dest) return;
    const currentTrips = useTripStore.getState().trips;
    let activeTrip = currentTrips.find(t => t.status === 'upcoming' || t.status === 'draft');
    if (!activeTrip) {
      const newId = `trip_${Date.now()}`;
      activeTrip = {
        id: newId,
        title: `${dest.name} Discovery`,
        destinationSlug: dest.slug,
        coverImage: dest.coverImage,
        status: 'upcoming',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 3 * 86400000).toISOString(),
        budget: 15000,
        travelers: 2,
        lastEdited: new Date().toISOString(),
        notes: `Trip featuring ${spot.name}`,
        tags: [dest.category, dest.state || 'India']
      };
      useTripStore.getState().addTrip(activeTrip);
    } else {
      useTripStore.getState().updateTrip(activeTrip.id, {
        notes: (activeTrip.notes ? activeTrip.notes + '\n' : '') + `• Must visit: ${spot.name} (${spot.duration || '1-2h'})`
      });
    }

    useUserStore.getState().logHistory({
      id: `hist_${Date.now()}`,
      action: 'created',
      entityType: 'trip',
      entityId: activeTrip.id,
      entityName: `Added ${spot.name} to ${activeTrip.title}`,
      timestamp: new Date().toISOString()
    });

    toast.success(`Added ${spot.name} to Trip!`, {
      description: `Added to "${activeTrip.title}". View in My Trips anytime.`,
      action: {
        label: 'View in Trips',
        onClick: () => window.location.href = `/trips`
      }
    });
  };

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
            <span>{dest.state || 'India'}</span>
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

      {/* ─── CINEMATIC SPLIT HERO BANNER (Matches User Reference Image) ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-950 p-3 sm:p-4 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
          {/* Left 8 Cols: Wide Hero Banner */}
          <div className="lg:col-span-8 relative h-[360px] sm:h-[460px] rounded-2xl overflow-hidden group bg-slate-900">
            {!imgError ? (
              <img
                src={dest.coverImage}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className={`w-full h-full bg-gradient-to-br ${grad}`} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20" />

            <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between">
              {/* Top Breadcrumb Bar */}
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white/80">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="hover:text-white cursor-pointer" onClick={onBack}>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                  <span>India</span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                  <span>{dest.state || 'India'}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                  <span className="text-white font-bold truncate max-w-[150px]">{dest.name}</span>
                </div>

                <button
                  onClick={() => setLightboxIndex(0)}
                  className="px-2.5 py-1 rounded-lg bg-black/40 hover:bg-black/60 text-white text-[11px] font-bold border border-white/20 backdrop-blur-md flex items-center gap-1.5 transition-all shadow-sm"
                  title="View cover photo in full screen"
                >
                  <Maximize2 className="w-3 h-3 text-amber-300" />
                  <span>Full View</span>
                </button>
              </div>

              {/* Bottom Content & Actions */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] sm:text-xs font-black uppercase tracking-wider border border-white/20">
                    {dest.category.toUpperCase()} SITE
                  </span>
                  {dest.hiddenGem && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-extrabold shadow-sm flex items-center gap-1">
                      <span>💎</span> Hidden Gem
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  {dest.name}
                </h1>

                <div className="flex flex-wrap items-center gap-3 sm:gap-5 mt-2.5 text-xs sm:text-sm text-white/90">
                  <span className="flex items-center gap-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    {dest.state}, India
                  </span>
                  <span className="flex items-center gap-1 font-bold">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                    {typeof dest.rating === 'number' ? dest.rating.toFixed(1) : '4.8'}
                    <span className="text-white/60 font-normal">
                      ({typeof dest.reviewCount === 'number' ? dest.reviewCount.toLocaleString() : '1,245'} reviews)
                    </span>
                  </span>
                  <span className="hidden sm:flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                    UNESCO World Heritage Site
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    {dest.idealDuration}
                  </span>
                </div>

                {/* Buttons row */}
                <div className="flex flex-wrap items-center gap-2.5 mt-4 pt-4 border-t border-white/20">
                  <button
                    onClick={() => toggleFavoriteDestination(dest.slug)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold backdrop-blur-md transition-all ${
                      isFavorite
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/20 hover:bg-white/30 text-white border border-white/30'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
                    <span>{isFavorite ? 'Saved' : 'Save'}</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-md transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>

                  <button
                    onClick={() => {
                      window.location.href = `/ai/planner?destination=${encodeURIComponent(dest.name)}`;
                    }}
                    className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Plan a Trip</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: 2x2 Photo Grid */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 h-[360px] sm:h-[460px]">
            {galleryPhotos.slice(0, 4).map((photo, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden bg-slate-900 group cursor-pointer shadow-md"
                onClick={() => {
                  const idx = allGalleryPhotos.findIndex(p => p.image === photo.image);
                  setLightboxIndex(idx >= 0 ? idx : i + 1);
                }}
              >
                <img
                  src={photo.image}
                  alt={photo.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.fallback) {
                      target.dataset.fallback = 'true';
                      target.src = '/images/destinations/madurai.jpg';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:from-black/80 transition-colors" />
                
                {/* Real Spot Name Chip */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white">
                  <span className="text-[11px] sm:text-xs font-bold truncate drop-shadow-sm">{photo.name}</span>
                </div>

                {/* View Gallery Badge on tile 3 */}
                {i === 3 && (
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/20 text-white font-black text-[10px] flex items-center gap-1 shadow-md">
                    <Camera className="w-3.5 h-3.5 text-amber-300" />
                    <span>{allGalleryPhotos.length} Photos</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STICKY TAB NAVIGATION BAR ─── */}
      <div className="sticky top-[57px] z-30 bg-white border-b border-slate-200 shadow-xs mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex overflow-x-auto scrollbar-hide">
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

      {/* ─── MAIN CONTENT CONTAINER (2-COLUMN REFERENCE LAYOUT) ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* About Card with Thumbnail on the Left */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div
                    className="w-full sm:w-48 h-44 rounded-2xl overflow-hidden shrink-0 bg-slate-900 shadow-sm relative group cursor-pointer"
                    onClick={() => {
                      const spotlightImg = galleryPhotos[1]?.image || galleryPhotos[0]?.image || dest.coverImage;
                      const idx = allGalleryPhotos.findIndex(p => p.image === spotlightImg);
                      setLightboxIndex(idx >= 0 ? idx : 0);
                    }}
                  >
                    <img
                      src={galleryPhotos[1]?.image || galleryPhotos[0]?.image || dest.coverImage}
                      alt={galleryPhotos[1]?.name || dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.dataset.fallback) {
                          target.dataset.fallback = 'true';
                          target.src = '/images/destinations/madurai.jpg';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/70 transition-colors" />
                    <div className="absolute bottom-2 left-2 right-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[10px] text-white font-bold truncate">
                      {galleryPhotos[1]?.name || `${dest.name} Spotlight`}
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">About {dest.name}</h2>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {isAboutExpanded ? `${dest.description} ${dest.history || ''}` : dest.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(dest.tags || []).slice(0, 7).map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setIsAboutExpanded(!isAboutExpanded)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 pt-1"
                    >
                      <span>{isAboutExpanded ? 'Read less ▴' : 'Read more ▾'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Trip Snapshot Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 font-bold mb-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    <span>Best Time</span>
                  </div>
                  <div className="text-sm font-black text-slate-900 truncate">{dest.bestSeason}</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 font-bold mb-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Duration</span>
                  </div>
                  <div className="text-sm font-black text-slate-900 truncate">{dest.idealDuration}</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 font-bold mb-1">
                    <Wallet className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Budget Range</span>
                  </div>
                  <div className="text-sm font-black text-slate-900 truncate">₹3,000 – ₹8,000</div>
                  <div className="text-[10px] text-slate-400">per person</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 font-bold mb-1">
                    <Plane className="w-3.5 h-3.5 text-blue-500" />
                    <span>Nearest Air</span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 truncate">{dest.nearestAirport?.split('—')[0] || 'Chennai (MAA)'}</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs text-center sm:text-left col-span-2 sm:col-span-1">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 font-bold mb-1">
                    <Train className="w-3.5 h-3.5 text-orange-500" />
                    <span>Nearest Rail</span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 truncate">{dest.nearestRailwayStation?.split('—')[0] || 'Chengalpattu (CGL)'}</div>
                </div>
              </div>

              {/* Top Attractions Header with Filter Chips & Sort */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Top Attractions</h3>
                    <p className="text-slate-500 text-xs sm:text-sm">Explore the most popular places in {dest.name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-semibold">Sort by:</span>
                    <select
                      value={attractionSort}
                      onChange={(e) => setAttractionSort(e.target.value)}
                      className="bg-white border border-slate-200 text-xs font-bold text-slate-700 px-3 py-1.5 rounded-xl outline-none cursor-pointer"
                    >
                      <option value="popularity">Popularity</option>
                      <option value="rating">Rating</option>
                      <option value="name">Name (A-Z)</option>
                    </select>
                  </div>
                </div>

                {/* Filter Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  {categoryFiltersWithCounts.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedAttractionCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        selectedAttractionCategory === cat.id
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>

                {/* 4-Column IMAGE-FIRST Attraction Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {filteredTopAttractions.map((spot, i) => (
                    <div
                      key={spot.id || i}
                      className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
                    >
                      {/* Image at Top */}
                      <div>
                        <div className="relative h-44 w-full bg-slate-200 overflow-hidden">
                          <img
                            src={spot.image || dest.coverImage}
                            alt={spot.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                          
                          {/* Heart button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavoriteSpot(spot.id || spot.name);
                            }}
                            className="absolute top-2.5 right-2.5 p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:text-rose-400 transition-colors"
                          >
                            <Heart className={`w-3.5 h-3.5 ${favoriteSpots.includes(spot.id || spot.name) ? 'fill-rose-500 text-rose-500' : ''}`} />
                          </button>
                        </div>

                        {/* Content below image */}
                        <div className="p-4 space-y-2">
                          <div className="flex items-center justify-between gap-1 text-xs">
                            <span className="font-bold text-slate-900 flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                              {spot.rating || 4.7} <span className="text-slate-400 font-normal">({spot.reviewCount || 450})</span>
                            </span>
                            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 truncate">
                              {spot.category || 'Sight'}
                            </span>
                          </div>

                          <h4 className="font-black text-slate-900 text-base group-hover:text-indigo-600 transition-colors line-clamp-1">
                            {spot.name}
                          </h4>

                          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                            {spot.description}
                          </p>

                          {/* Duration & Fee Row */}
                          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              {spot.duration || '1–2 hours'}
                            </span>
                            <span className="flex items-center gap-1 font-semibold text-slate-700">
                              <IndianRupee className="w-3 h-3 text-slate-400" />
                              {spot.entryFee || 'Free'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="p-4 pt-0 space-y-2">
                        <button
                          onClick={() => toggleAudioGuide(spot)}
                          className={`w-full py-1.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                            playingAudioSpotId === (spot.id || spot.name)
                              ? 'bg-amber-500 border-amber-600 text-white animate-pulse shadow-md'
                              : 'bg-indigo-50/70 border-indigo-200/80 text-indigo-700 hover:bg-indigo-100/80'
                          }`}
                          title="Listen to interactive audio guide"
                        >
                          {playingAudioSpotId === (spot.id || spot.name) ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" />
                              <span>Stop Audio Guide</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Audio Guide 🎧</span>
                            </>
                          )}
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setSelectedSpotForModal(spot)}
                            className="py-2 px-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors text-center truncate"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => handleAddSpotToTrip(spot)}
                            className="py-2 px-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-all text-center truncate active:scale-95"
                          >
                            + Trip
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (Sidebar, 4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              {/* 1. Map View / List View Card */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    <button
                      onClick={() => setSidebarMapView(true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                        sidebarMapView ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Map View
                    </button>
                    <button
                      onClick={() => setSidebarMapView(false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                        !sidebarMapView ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      List View
                    </button>
                  </div>
                  <button
                    onClick={() => setActiveTab('attractions')}
                    className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
                  >
                    <Maximize2 className="w-3.5 h-3.5" /> Full Map
                  </button>
                </div>

                {/* Live OpenStreetMap / List View */}
                {sidebarMapView ? (
                  <div className="relative h-64 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                    {(() => {
                      const lat = dest.coordinates?.lat || 11.4102;
                      const lng = dest.coordinates?.lng || 76.6950;
                      const bbox = `${lng - 0.06},${lat - 0.04},${lng + 0.06},${lat + 0.04}`;
                      return (
                        <iframe
                          title={`${dest.name} OpenStreetMap`}
                          src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
                          className="w-full h-full border-0"
                          loading="lazy"
                        />
                      );
                    })()}

                    <div className="absolute bottom-3 right-3">
                      <a
                        href={`https://www.openstreetmap.org/?mlat=${dest.coordinates?.lat || 11.4102}&mlon=${dest.coordinates?.lng || 76.6950}#map=13/${dest.coordinates?.lat || 11.4102}/${dest.coordinates?.lng || 76.6950}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-slate-900/90 text-white font-bold text-xs flex items-center gap-1 shadow-md hover:bg-slate-900"
                      >
                        <MapPin className="w-3.5 h-3.5 text-blue-400" />
                        <span>Open Full Map</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {(dest.topAttractions || []).slice(0, 6).map((spot, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedSpotForModal(spot)}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-100 text-left transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 truncate">
                            {idx + 1}. {spot.name}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">{spot.category || 'Attraction'}</div>
                        </div>
                        <span className="text-[11px] font-bold text-blue-600 shrink-0 ml-2">View →</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. AI Travel Planner Sidebar Card */}
              <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-500/20 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg">AI Travel Planner</h3>
                    <p className="text-xs text-indigo-200">Create a personalized itinerary for {dest.name}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 mb-1.5 block">
                      Trip Duration
                    </label>
                    <select
                      value={plannerDuration}
                      onChange={(e) => setPlannerDuration(Number(e.target.value))}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-white outline-none cursor-pointer"
                    >
                      <option value={1} className="text-slate-900">1 Day Highlights</option>
                      <option value={2} className="text-slate-900">2 Days Weekend Escape</option>
                      <option value={3} className="text-slate-900">3 Days Complete Discovery</option>
                      <option value={5} className="text-slate-900">5 Days Leisure Tour</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 mb-1.5 block">
                      Travel Style
                    </label>
                    <select
                      value={plannerStyle}
                      onChange={(e) => setPlannerStyle(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-white outline-none cursor-pointer"
                    >
                      <option value="Balanced" className="text-slate-900">Balanced</option>
                      <option value="Heritage" className="text-slate-900">Heritage & Temples</option>
                      <option value="Nature" className="text-slate-900">Nature & Hills</option>
                      <option value="Relaxed" className="text-slate-900">Relaxed Pace</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 mb-1.5 block">
                      Interests (optional)
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Temples', 'Beaches', 'History', 'Food'].map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-bold text-indigo-200 border border-white/10">
                          {tag}
                        </span>
                      ))}
                      <span className="px-2 py-1 rounded-lg bg-indigo-500/20 text-xs font-bold text-indigo-300 cursor-pointer hover:bg-indigo-500/30">
                        + Add
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      window.location.href = `/ai/planner?destination=${encodeURIComponent(dest.name)}`;
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-black text-sm shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
                  >
                    <span>Generate My Itinerary</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 3. Suggested Itineraries Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-slate-900 text-base">Suggested Itineraries</h3>
                  <button
                    onClick={() => setActiveTab('itineraries')}
                    className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div
                    onClick={() => setActiveTab('itineraries')}
                    className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-200 transition-all cursor-pointer flex items-center gap-3 group"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-200">
                      <img 
                        src={galleryPhotos[1]?.image || dest.coverImage} 
                        alt="1 Day" 
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== dest.coverImage) target.src = dest.coverImage;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate group-hover:text-indigo-600 transition-colors">
                        1 Day Highlights
                      </h4>
                      <p className="text-slate-500 text-xs truncate">Cover the top attractions</p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                        <span>📍 9 places</span>
                        <span>•</span>
                        <span>🕒 1 day</span>
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={() => setActiveTab('itineraries')}
                    className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-200 transition-all cursor-pointer flex items-center gap-3 group"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-200">
                      <img 
                        src={galleryPhotos[2]?.image || dest.coverImage} 
                        alt="2 Days" 
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== dest.coverImage) target.src = dest.coverImage;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate group-hover:text-indigo-600 transition-colors">
                        2 Days Cultural Escape
                      </h4>
                      <p className="text-slate-500 text-xs truncate">Heritage, scenic spots and local food</p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                        <span>📍 14 places</span>
                        <span>•</span>
                        <span>🕒 2 days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Live Weather Widget (Powered by Open-Meteo) */}
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 rounded-3xl p-6 text-white shadow-xl border border-sky-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-2xl bg-sky-500/20 text-amber-300">
                      <Sun className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-black text-base sm:text-lg">Live Weather</h3>
                      <p className="text-[11px] text-sky-200">Open-Meteo Satellite Feed • {dest.name}</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" title="Live telemetry active" />
                </div>

                {liveWeather ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <div className="text-3xl sm:text-4xl font-black flex items-center gap-2">
                          <span>{liveWeather.temp}°C</span>
                          <span className="text-2xl">{liveWeather.icon}</span>
                        </div>
                        <span className="text-xs font-semibold text-sky-200">{liveWeather.condition}</span>
                      </div>

                      <div className="text-right space-y-1 text-xs text-white/80">
                        <div className="flex items-center justify-end gap-1.5">
                          <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Humidity {liveWeather.humidity}%</span>
                        </div>
                        <div className="flex items-center justify-end gap-1.5">
                          <Wind className="w-3.5 h-3.5 text-sky-300" />
                          <span>Wind {liveWeather.windSpeed} km/h</span>
                        </div>
                      </div>
                    </div>

                    {/* 5-Day Forecast Strip */}
                    <div className="pt-3 border-t border-white/10 grid grid-cols-5 gap-1.5 text-center">
                      {liveWeather.daily.map((d, idx) => (
                        <div key={idx} className="bg-white/5 rounded-xl p-2 border border-white/5">
                          <div className="text-[10px] text-white/60 font-semibold">{d.day}</div>
                          <div className="text-base my-0.5">{d.icon}</div>
                          <div className="text-[11px] font-black text-white">{d.max}°</div>
                          <div className="text-[9px] text-white/50">{d.min}°</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : weatherLoading ? (
                  <div className="py-6 text-center text-xs text-sky-200 animate-pulse">
                    Connecting to atmospheric sensors...
                  </div>
                ) : (
                  <div className="text-xs text-white/70">
                    Typical temperatures: {dest.temperature || '22°C–32°C'}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. ATTRACTIONS & HIDDEN GEMS TAB (IMAGE-FIRST FORMAT) */}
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
                  Comprehensive visual guide to scenic viewpoints, cascading waterfalls, architectural marvels, and serene nature reserves in {dest.name}.
                </p>
              </div>
              {realSpots.length > 0 && (
                <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Live Spot Photography Verified
                </span>
              )}
            </div>

            {/* Curated Spots Grid — Image First Format */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(dest.topAttractions || []).map((spot, i) => (
                <div
                  key={i}
                  className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden hover:border-indigo-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Image First */}
                  <div>
                    <div className="relative h-52 w-full bg-slate-200 overflow-hidden">
                      <img
                        src={spot.image || dest.coverImage}
                        alt={spot.name}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== dest.coverImage) target.src = dest.coverImage;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      
                      {/* Top Badges on Image */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-md">
                          #{i + 1}
                        </span>
                        <span className="text-[11px] font-black text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                          {spot.category || 'Must-Visit'}
                        </span>
                      </div>

                      <button
                        onClick={() => toggleFavoriteSpot(spot.id || spot.name)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:text-rose-400 transition-colors"
                      >
                        <Heart className={`w-4 h-4 ${favoriteSpots.includes(spot.id || spot.name) ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>

                      {/* Bottom Rating on Image */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="flex items-center gap-1 font-bold bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          {spot.rating || 4.7} ({spot.reviewCount || 350})
                        </span>
                        <span className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full font-semibold">
                          {spot.entryFee || 'Free'}
                        </span>
                      </div>
                    </div>

                    {/* Content below Image */}
                    <div className="p-5 space-y-3">
                      <h3 className="font-black text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">
                        {spot.name}
                      </h3>

                      {spot.location && (
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <span className="truncate">{spot.location}</span>
                        </div>
                      )}

                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                        {spot.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-slate-100">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Recommended: {spot.duration || '1–2 hours'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedSpotForModal(spot)}
                      className="py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors text-center truncate"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleAddSpotToTrip(spot)}
                      className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-all text-center truncate active:scale-95"
                    >
                      + Add to Trip
                    </button>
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
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        onClick={() => {
                          if (typeof window !== 'undefined') window.print();
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-900 font-bold text-xs sm:text-sm shadow-xs transition-colors shrink-0"
                        title="Print or export as PDF dossier"
                      >
                        <Printer className="w-4 h-4 text-indigo-600" />
                        <span>Print Dossier (PDF)</span>
                      </button>

                      <Link
                        href={`/itinerary?destination=${encodeURIComponent(dest.name)}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 shrink-0"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Customize in AI Planner</span>
                      </Link>
                    </div>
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
                    Calculated for India Travel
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

              {/* Live Highway Route & Distance Engine (Powered by OSRM) */}
              <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 sm:p-7 rounded-3xl text-white shadow-xl border border-indigo-500/20 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-indigo-500/20 text-indigo-300">
                      <Route className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">Live Highway Routing Engine</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">OSRM OpenStreetMap</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">Real-time Road Route & Fuel Projection</h3>
                    </div>
                  </div>

                  {/* Origin Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-300 font-semibold">Origin:</span>
                    <select
                      value={selectedOriginCity}
                      onChange={(e) => setSelectedOriginCity(e.target.value)}
                      className="bg-slate-800 border border-slate-700 text-white font-bold text-xs sm:text-sm px-3 py-1.5 rounded-xl cursor-pointer outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {MAJOR_ORIGINS.map(o => (
                        <option key={o.city} value={o.city} className="bg-slate-900 text-white">{o.city}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {osrmRoute ? (
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                      <span className="text-[11px] font-bold uppercase text-white/60 block">Exact Highway Distance</span>
                      <div className="text-2xl font-black text-white mt-1 flex items-baseline gap-1">
                        <span>{osrmRoute.distanceKm}</span>
                        <span className="text-xs font-normal text-white/70">km</span>
                      </div>
                      <span className="text-[10px] text-emerald-300 mt-1 block">Live OSRM Geometry</span>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                      <span className="text-[11px] font-bold uppercase text-white/60 block">Estimated Driving Time</span>
                      <div className="text-2xl font-black text-white mt-1 flex items-baseline gap-1">
                        <span>{osrmRoute.durationHours}h {osrmRoute.durationMins}m</span>
                      </div>
                      <span className="text-[10px] text-white/60 mt-1 block">Optimal road routing</span>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                      <span className="text-[11px] font-bold uppercase text-white/60 block">Fuel Cost (Avg ₹10/km)</span>
                      <div className="text-2xl font-black text-amber-300 mt-1 flex items-baseline gap-1">
                        <span>₹{Math.round(osrmRoute.distanceKm * 10).toLocaleString()}</span>
                      </div>
                      <span className="text-[10px] text-white/60 mt-1 block">For petrol/diesel car</span>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                      <span className="text-[11px] font-bold uppercase text-white/60 block">Highway Corridors</span>
                      <div className="text-base font-black text-indigo-300 mt-1 truncate">
                        NH Corridors & Expressways
                      </div>
                      <span className="text-[10px] text-white/60 mt-1 block">Fastag electronic tolls</span>
                    </div>
                  </div>
                ) : osrmLoading ? (
                  <div className="py-6 text-center text-xs text-indigo-200 animate-pulse">
                    Calculating live road route via OpenStreetMap...
                  </div>
                ) : (
                  <div className="text-xs text-white/70">Select an origin city to calculate turn-by-turn road distance.</div>
                )}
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
                  <h4 className="font-black text-amber-950 text-base">Pro Budget Tip for {dest.state || 'India'}</h4>
                  <p className="text-amber-900 text-sm mt-1 leading-relaxed">
                    State Transport Corporations (HRTC, KSRTC, RSRTC, SETC &amp; ASTC) operate punctual, budget-friendly AC sleeper and deluxe buses connecting major rail hubs directly to mountain passes and coastal towns. Book Vande Bharat &amp; Express train berths 30–60 days in advance via IRCTC.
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
                        { name: 'IRCTC Heritage Stay', price: '₹2,400/night' },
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
              Let ROAMIQ generate a personalized day-by-day travel plan with real budget estimates, local food stops, and route maps.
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

      {/* ─── SPOT DETAIL MODAL ─── */}
      <AnimatePresence>
        {selectedSpotForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpotForModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header Image */}
              <div className="relative h-64 sm:h-72 w-full bg-slate-900 shrink-0">
                <img
                  src={selectedSpotForModal.image || dest.coverImage}
                  alt={selectedSpotForModal.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedSpotForModal(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Badge & Rating on Image */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-600/90 backdrop-blur-md text-white text-xs font-black uppercase tracking-wider">
                    {selectedSpotForModal.category || 'Sight'}
                  </span>
                  {selectedSpotForModal.entryFee && (
                    <span className="px-3 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-xs font-bold">
                      {selectedSpotForModal.entryFee}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      {selectedSpotForModal.rating || 4.8}
                    </div>
                    {selectedSpotForModal.reviewCount && (
                      <span className="text-xs text-white/80">
                        ({selectedSpotForModal.reviewCount} traveler reviews)
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black drop-shadow-sm">
                    {selectedSpotForModal.name}
                  </h3>
                </div>
              </div>

              {/* Scrollable Content Body */}
              <div className="p-6 overflow-y-auto space-y-6">
                {selectedSpotForModal.location && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600">
                    <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{selectedSpotForModal.location}</span>
                  </div>
                )}

                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Recommended Time</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      {selectedSpotForModal.duration || '1–2 hours'}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Entry Ticket</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1">
                      <IndianRupee className="w-3.5 h-3.5 text-emerald-500" />
                      {selectedSpotForModal.entryFee || 'Free'}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Visiting Hours</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900">
                      {selectedSpotForModal.timings || '6:00 AM – 6:00 PM'}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Destination</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      {dest.name}
                    </div>
                  </div>
                </div>

                {/* Full Description */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Overview & Significance</h4>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {selectedSpotForModal.description}
                  </p>
                </div>

                {selectedSpotForModal.tips && (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-amber-950">
                      <Info className="w-4 h-4 text-amber-600" />
                      <span>Insider Traveler Advice</span>
                    </div>
                    <p>{selectedSpotForModal.tips}</p>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <button
                  onClick={() => toggleAudioGuide(selectedSpotForModal)}
                  className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                    playingAudioSpotId === (selectedSpotForModal.id || selectedSpotForModal.name)
                      ? 'bg-amber-500 border-amber-600 text-white animate-pulse'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
                  }`}
                >
                  {playingAudioSpotId === (selectedSpotForModal.id || selectedSpotForModal.name) ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span>Stop Audio Guide</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-indigo-600" />
                      <span>Audio Guide 🎧</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedSpotForModal(null)}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      handleAddSpotToTrip(selectedSpotForModal);
                      setSelectedSpotForModal(null);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95 flex items-center gap-2"
                  >
                    <span>+ Add to My Trip</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── FULLSCREEN PHOTO LIGHTBOX MODAL ─── */}
      <AnimatePresence>
        {lightboxIndex !== null && allGalleryPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-white">
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-xs font-mono font-bold">
                  {lightboxIndex + 1} / {allGalleryPhotos.length}
                </span>
                <span className="font-bold text-sm sm:text-base truncate max-w-[200px] sm:max-w-md">
                  {allGalleryPhotos[lightboxIndex].name}
                </span>
                {allGalleryPhotos[lightboxIndex].category && (
                  <span className="hidden sm:inline px-2.5 py-0.5 rounded text-[10px] uppercase font-bold bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
                    {allGalleryPhotos[lightboxIndex].category}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Center: Image & Chevrons */}
            <div
              className="relative flex-1 flex items-center justify-center p-4 min-h-0 select-none"
              onClick={(e) => e.stopPropagation()}
            >
              {lightboxIndex > 0 && (
                <button
                  onClick={() => setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : 0))}
                  className="absolute left-4 sm:left-8 z-10 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 shadow-xl transition-all"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              <div className="max-w-5xl max-h-[72vh] w-full h-full flex items-center justify-center">
                <img
                  src={allGalleryPhotos[lightboxIndex].image}
                  alt={allGalleryPhotos[lightboxIndex].name}
                  className="max-h-[72vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.fallback) {
                      target.dataset.fallback = 'true';
                      target.src = '/images/destinations/madurai.jpg';
                    }
                  }}
                />
              </div>

              {lightboxIndex < allGalleryPhotos.length - 1 && (
                <button
                  onClick={() => setLightboxIndex((prev) => (prev !== null && prev < allGalleryPhotos.length - 1 ? prev + 1 : prev))}
                  className="absolute right-4 sm:right-8 z-10 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 shadow-xl transition-all"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom: Thumbnail Strip */}
            <div
              className="p-4 border-t border-white/10 bg-black/50 overflow-x-auto scrollbar-hide flex items-center justify-start sm:justify-center gap-2 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {allGalleryPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative w-14 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === lightboxIndex ? 'border-amber-400 scale-105 opacity-100 ring-2 ring-amber-400/50' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={photo.image} alt={photo.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Explore Page ────────────────────────────────────────────────────────

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialDest = searchParams.get('dest') || null;

  const { destinations, loading, error } = useDestinationIndex();
  const { favorites, toggleFavoriteDestination } = useUserStore();
  const [search, setSearch] = React.useState(initialQuery);
  const [activeState, setActiveState] = React.useState('All');
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [activeBudget, setActiveBudget] = React.useState('All');
  const [activePersona, setActivePersona] = React.useState('All');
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

  const availableStates = React.useMemo(() => {
    const unique = Array.from(new Set(destinations.map(d => d.state).filter(Boolean))).sort();
    return ['All', ...unique];
  }, [destinations]);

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

    if (activeState !== 'All') {
      result = result.filter(d => d.state === activeState);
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
  }, [destinations, search, activeState, activeCategory, activeBudget, activePersona, sortBy]);

  const stats = React.useMemo(() => ({
    total: destinations.length,
    states: new Set(destinations.map(d => d.state)).size,
    hiddenGems: destinations.filter(d => d.hiddenGem).length,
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
    <div className="min-h-screen bg-[#F6F8FC] pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        {/* ─── Midnight Navy Spatial Hero ─── */}
        <div className="relative rounded-[2rem] bg-gradient-to-br from-[#050B16] via-[#0B172E] to-[#0E2040] border border-white/10 overflow-hidden shadow-2xl shadow-[#0A1428]/20">
          <div className="absolute -top-24 -right-20 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-1/4 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 px-6 sm:px-10 py-12 sm:py-14 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md text-cyan-300 text-[11px] font-bold uppercase tracking-widest mb-4 border border-white/10">
                <Compass className="w-3.5 h-3.5" />
                <span>All-India Curated Travel Atlas</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight tracking-tight">
                Explore{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-amber-300 bg-clip-text text-transparent">
                  Incredible India
                </span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                From high-altitude Himalayan monasteries and North-East living root bridges to Chola heritage temples and Andaman reefs. Discover {stats.total} verified hubs across {stats.states} states &amp; UTs.
              </p>
            </motion.div>

            {/* Stats Bar */}
            <div className="flex justify-center gap-3 sm:gap-5 mb-8 flex-wrap">
              {[
                { label: 'Destinations', value: stats.total, color: 'text-cyan-300' },
                { label: 'States & UTs', value: stats.states, color: 'text-white' },
                { label: 'Hidden Gems', value: `${stats.hiddenGems}+`, color: 'text-amber-300' },
                { label: 'Categories', value: stats.categories, color: 'text-emerald-300' },
              ].map((s, idx) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx }}
                  className="text-center bg-white/[0.06] backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 min-w-[110px]"
                >
                  <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
                  <div className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mt-0.5">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Spatial Search Box */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
              <input
                type="text"
                placeholder="Search hill stations, temples, waterfalls, states..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-13 pr-12 py-4 bg-white/95 text-[#0A1428] placeholder-slate-400 rounded-full border border-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-2xl text-sm font-semibold"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0A1428] p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ─── Filters & Grid Area ─── */}
        <div>
          {/* Category Pills Bar */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-3 mb-5">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0A1428] text-white shadow-md shadow-[#0A1428]/15'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:border-cyan-400/50 hover:text-[#0A1428]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Secondary Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7 pb-4 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={activeState}
                onChange={e => setActiveState(e.target.value)}
                className="bg-white border border-slate-200 text-[#0A1428] text-xs font-bold px-3.5 py-2 rounded-xl focus:outline-none focus:border-cyan-500 cursor-pointer shadow-2xs"
              >
                {availableStates.map(st => (
                  <option key={st} value={st}>
                    {st === 'All' ? `All India (${stats.states} States)` : st}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 bg-white border border-slate-200/80 p-1 rounded-2xl flex-wrap">
                {['All', 'Hidden Gems', 'Family', 'Couples', 'Solo', 'Adventure'].map(p => (
                  <button
                    key={p}
                    onClick={() => setActivePersona(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activePersona === p
                        ? 'bg-[#0A1428] text-cyan-300 shadow-xs'
                        : 'text-slate-500 hover:text-[#0A1428]'
                    }`}
                  >
                    {p === 'Hidden Gems' ? '💎 Hidden Gems' : p}
                  </button>
                ))}
              </div>

              <select
                value={activeBudget}
                onChange={e => setActiveBudget(e.target.value)}
                className="bg-white border border-slate-200 text-[#0A1428] text-xs font-bold px-3 py-2 rounded-xl focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="All">All Budgets</option>
                <option value="Budget">Budget</option>
                <option value="Mid-range">Mid-range</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-white border border-slate-200 text-[#0A1428] text-xs font-bold px-3 py-2 rounded-xl focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="rating">Top Rated</option>
                <option value="adventureScore">Adventure Score</option>
                <option value="name">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Results Count Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-black text-[#0A1428] text-base flex items-center gap-2 flex-wrap">
              <span>
                {filtered.length} Destination{filtered.length !== 1 ? 's' : ''}{' '}
                {activeState !== 'All' ? `in ${activeState}` : 'across India'}
              </span>
              {activeCategory !== 'All' && (
                <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                  {activeCategory}
                </span>
              )}
            </h2>

            {(search || activeState !== 'All' || activeCategory !== 'All' || activeBudget !== 'All' || activePersona !== 'All') && (
              <button
                onClick={() => {
                  setSearch('');
                  setActiveState('All');
                  setActiveCategory('All');
                  setActiveBudget('All');
                  setActivePersona('All');
                }}
                className="text-xs font-bold text-cyan-700 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Clear all filters
              </button>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-80 rounded-3xl bg-slate-200/70 animate-pulse" />
              ))}
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-20 spatial-card rounded-3xl p-8">
              <div className="text-4xl mb-3">⚠️</div>
              <h3 className="font-black text-[#0A1428] text-lg mb-1">Could not load destinations</h3>
              <p className="text-slate-500 text-sm">{error}</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-20 spatial-card rounded-3xl p-8">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-black text-[#0A1428] text-xl mb-2">No matching destinations</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
                Try adjusting your search terms, changing the state, or clearing the active budget filters.
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveState('All');
                  setActiveCategory('All');
                  setActiveBudget('All');
                  setActivePersona('All');
                }}
                className="px-6 py-2.5 rounded-2xl bg-[#0A1428] text-white font-bold text-sm shadow-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Destinations 3D Spatial Grid */}
          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((dest, idx) => (
                <SpatialDestinationCard
                  key={dest.slug}
                  dest={dest}
                  index={idx}
                  isFavorite={favorites?.destinations?.includes(dest.slug) || false}
                  onToggleFavorite={toggleFavoriteDestination}
                  onClick={() => handleSelectDestination(dest.slug)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
