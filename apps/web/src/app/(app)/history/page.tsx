'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUserStore, HistoryEvent } from '@/store';
import { 
  Clock, Search, Trash2, Eye, PlusCircle, Pencil, Share2, Download, 
  MapPin, Heart, ShieldAlert, Award, Compass, Sparkles, ArrowRight,
  Stamp, TreePine, Train, FileText, CheckCircle2, ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageTransition } from '@/components/motion/MotionPrimitives';

const ACTION_ICONS: Record<string, React.ElementType> = {
  viewed: Eye,
  created: PlusCircle,
  updated: Pencil,
  deleted: Trash2,
  shared: Share2,
  exported: Download
};

const ACTION_COLORS: Record<string, string> = {
  viewed: 'bg-blue-100 text-blue-700',
  created: 'bg-emerald-100 text-emerald-700',
  updated: 'bg-amber-100 text-amber-700',
  deleted: 'bg-rose-100 text-rose-700',
  shared: 'bg-indigo-100 text-indigo-700',
  exported: 'bg-purple-100 text-purple-700'
};

interface PassportStamp {
  id: string;
  district: string;
  title: string;
  tagline: string;
  icon: string;
  collected: boolean;
  dateCollected?: string;
  color: string;
  slug: string;
}

const DISTRICT_STAMPS: PassportStamp[] = [
  {
    id: 'stamp_nilgiris',
    district: 'The Nilgiris',
    title: 'Blue Mountain Shola',
    tagline: 'UNESCO Heritage Toy Train • 2,240 m',
    icon: '🚂',
    collected: true,
    dateCollected: '12 Nov 2026',
    color: 'from-emerald-700 to-teal-900 border-emerald-500/40 text-emerald-100',
    slug: 'ooty'
  },
  {
    district: 'Madurai',
    id: 'stamp_madurai',
    title: 'Athens of the East',
    tagline: 'Meenakshi Amman • Sangam Pandyan Kings',
    icon: '🛕',
    collected: true,
    dateCollected: '08 Nov 2026',
    color: 'from-amber-700 to-orange-900 border-amber-500/40 text-amber-100',
    slug: 'madurai'
  },
  {
    id: 'stamp_thanjavur',
    district: 'Thanjavur',
    title: 'Great Chola Empire',
    tagline: 'Brihadisvara 1010 CE • Tanjore Paintings',
    icon: '👑',
    collected: true,
    dateCollected: '02 Nov 2026',
    color: 'from-rose-800 to-red-950 border-rose-500/40 text-rose-100',
    slug: 'thanjavur'
  },
  {
    id: 'stamp_ramanathapuram',
    district: 'Ramanathapuram',
    title: 'Pamban Sea Bridge',
    tagline: 'Dhanushkodi Land\'s End • Rama Setu',
    icon: '🌊',
    collected: true,
    dateCollected: '28 Oct 2026',
    color: 'from-cyan-800 to-blue-950 border-cyan-500/40 text-cyan-100',
    slug: 'rameshwaram'
  },
  {
    id: 'stamp_sivaganga',
    district: 'Sivaganga (Chettinad)',
    title: '10,000 Mansions',
    tagline: 'Athangudi Tiles • Culinary Aristocracy',
    icon: '🏛️',
    collected: true,
    dateCollected: '20 Oct 2026',
    color: 'from-purple-800 to-slate-900 border-purple-500/40 text-purple-100',
    slug: 'chettinad'
  },
  {
    id: 'stamp_chengalpattu',
    district: 'Chengalpattu',
    title: 'Pallava Shoreline',
    tagline: '7th-Century Monolithic Rock Reliefs',
    icon: '🗿',
    collected: true,
    dateCollected: '14 Oct 2026',
    color: 'from-indigo-800 to-slate-900 border-indigo-500/40 text-indigo-100',
    slug: 'mahabalipuram'
  },
  {
    id: 'stamp_coimbatore',
    district: 'Coimbatore',
    title: 'Western Ghats Gateway',
    tagline: 'Adiyogi • Manchester of South India',
    icon: '⛰️',
    collected: false,
    color: 'from-slate-700 to-slate-900 border-slate-600/40 text-slate-300',
    slug: 'coimbatore'
  },
  {
    id: 'stamp_kanyakumari',
    district: 'Kanyakumari',
    title: 'Triveni Ocean Confluence',
    tagline: 'Where 3 Oceans Meet • Thiruvalluvar',
    icon: '🌅',
    collected: false,
    color: 'from-slate-700 to-slate-900 border-slate-600/40 text-slate-300',
    slug: 'kanyakumari'
  }
];

export default function HistoryPage() {
  const { history, clearHistory, logHistory } = useUserStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Seed authentic Tamil Nadu history events if empty
  React.useEffect(() => {
    if (history.length === 0) {
      const initialHistory: HistoryEvent[] = [
        {
          id: 'hist_tn_1',
          action: 'viewed',
          entityType: 'destination',
          entityId: 'ooty',
          entityName: 'Ooty (Udhagamandalam) Queen of Hill Stations',
          timestamp: new Date(Date.now() - 15 * 60000).toISOString()
        },
        {
          id: 'hist_tn_2',
          action: 'created',
          entityType: 'trip',
          entityId: 'tn_trip_ooty',
          entityName: 'Nilgiri Toy Train & Trekking Expedition',
          timestamp: new Date(Date.now() - 2 * 3600000).toISOString()
        },
        {
          id: 'hist_tn_3',
          action: 'created',
          entityType: 'reservation',
          entityId: 'res_tn_train',
          entityName: 'Nilgiri Mountain Railway (Toy Train) Steam Service',
          timestamp: new Date(Date.now() - 5 * 3600000).toISOString()
        },
        {
          id: 'hist_tn_4',
          action: 'created',
          entityType: 'reservation',
          entityId: 'res_tn_hotel_savoy',
          entityName: 'Savoy - IHCL SeleQtions, Ooty (Fireplace Suite)',
          timestamp: new Date(Date.now() - 12 * 3600000).toISOString()
        },
        {
          id: 'hist_tn_5',
          action: 'viewed',
          entityType: 'destination',
          entityId: 'madurai',
          entityName: 'Madurai (Meenakshi Temple City & Midnight Food)',
          timestamp: new Date(Date.now() - 24 * 3600000).toISOString()
        },
        {
          id: 'hist_tn_6',
          action: 'exported',
          entityType: 'trip',
          entityId: 'exp_tn_mahabs',
          entityName: '2-Day Mahabalipuram Cultural Escape PDF Itinerary',
          timestamp: new Date(Date.now() - 48 * 3600000).toISOString()
        }
      ];
      initialHistory.forEach(item => logHistory(item));
    }
  }, [history.length, logHistory]);

  const filteredHistory = history.filter(h => {
    const matchesSearch = h.entityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.entityType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || h.action === activeFilter || h.entityType === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const collectedStamps = DISTRICT_STAMPS.filter(s => s.collected);

  // Handle Export History CSV
  const handleExportHistory = () => {
    const headers = ['ID,Action,EntityType,EntityName,Timestamp\n'];
    const rows = history.map(h => 
      `"${h.id}","${h.action}","${h.entityType}","${h.entityName.replace(/"/g, '""')}","${h.timestamp}"`
    );
    const blob = new Blob([...headers, ...rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voyage_tamil_nadu_history_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('History log exported to CSV!');
  };

  return (
    <PageTransition className="min-h-screen bg-[#F6F8FC] py-6 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <PageBanner
          eyebrow="Travel Telemetry & Passport Stamps"
          eyebrowIcon={<Award className="w-3.5 h-3.5 text-amber-400" />}
          title="Travel History & Passport"
          subtitle="Your comprehensive record of visited Indian states, confirmed bookings, and AI itineraries."
          theme="history"
          action={
            <div className="flex items-center gap-2">
              <button
                onClick={handleExportHistory}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-cyan-300" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/30 text-rose-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            </div>
          }
        />

        {/* ─── TAMIL NADU DISTRICT PASSPORT STAMPS ─── */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Award className="w-4 h-4" />
                <span>ROAMIQ Digital Explorer Passport</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black">Official District Heritage Stamps</h2>
              <p className="text-xs text-slate-300 mt-1">
                Collect verified stamps by exploring destination guides and planning heritage routes.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/10 px-4 py-2.5 rounded-2xl backdrop-blur-xs border border-white/10">
              <div className="w-10 h-10 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center text-sm shadow-md">
                {collectedStamps.length}
              </div>
              <div>
                <span className="text-[10px] text-white/70 block uppercase font-bold">Stamps Unlocked</span>
                <span className="text-xs font-extrabold text-white">{collectedStamps.length} of {DISTRICT_STAMPS.length} States</span>
              </div>
            </div>
          </div>

          {/* Stamps Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {DISTRICT_STAMPS.map((stamp) => (
              <Link
                key={stamp.id}
                href={`/explore?dest=${stamp.slug}`}
                className={`p-4 rounded-2xl border-2 transition-all group relative overflow-hidden flex flex-col justify-between h-44 ${
                  stamp.collected
                    ? `bg-gradient-to-br ${stamp.color} hover:scale-102 shadow-lg`
                    : 'bg-slate-900/60 border-dashed border-slate-700 opacity-60 hover:opacity-80'
                }`}
              >
                {/* Stamp Serrated Border Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{stamp.icon}</span>
                  {stamp.collected ? (
                    <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase text-white">
                      Stamped ✓
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400">
                      Locked 🔒
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-white/60 tracking-wider">
                    {stamp.district}
                  </div>
                  <h4 className="font-black text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors leading-tight">
                    {stamp.title}
                  </h4>
                  <p className="text-[10px] text-white/75 line-clamp-2 leading-relaxed">
                    {stamp.tagline}
                  </p>
                </div>

                {stamp.dateCollected && (
                  <div className="text-[9px] font-mono text-white/60 pt-1 border-t border-white/15 flex items-center justify-between">
                    <span>SEALED</span>
                    <span>{stamp.dateCollected}</span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* ─── TRAVEL FOOTPRINT & TELEMETRY ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase">
              <MapPin className="w-4 h-4" />
              <span>Travel Footprint</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">1,480 km</div>
            <p className="text-xs text-slate-500">Traversed across Nilgiris, Madurai & Coromandel coast</p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase">
              <TreePine className="w-4 h-4" />
              <span>Eco Rail Savings</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">78 kg CO₂</div>
            <p className="text-xs text-slate-500">Saved by choosing IRCTC Electric & Mountain Rails over flights</p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Living Heritage Sites</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">14 Landmarks</div>
            <p className="text-xs text-slate-500">UNESCO temples, colonial forts, and sacred hills mapped</p>
          </div>
        </div>

        {/* ─── HISTORY LOG TOOLBAR & FEED ─── */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search history by destination, action, or date..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              {[
                { id: 'all', label: 'All Events' },
                { id: 'destination', label: 'Destinations' },
                { id: 'trip', label: 'Trips' },
                { id: 'reservation', label: 'Bookings' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    activeFilter === tab.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Event Rows */}
          <div className="divide-y divide-slate-100">
            {filteredHistory.map((item, idx) => {
              const Icon = ACTION_ICONS[item.action] || Eye;
              return (
                <div key={`${item.id}-${idx}`} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2.5 rounded-2xl shrink-0 mt-0.5 ${ACTION_COLORS[item.action] || 'bg-slate-100 text-slate-700'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
                          {item.entityName}
                        </h4>
                        <span className="capitalize px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                          {item.action}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                        <span>{new Date(item.timestamp).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span>•</span>
                        <span>{new Date(item.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <Link
                      href={item.entityType === 'destination' ? `/explore?dest=${item.entityId}` : `/ai/planner?destination=${encodeURIComponent(item.entityName)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 text-xs font-bold transition-all"
                    >
                      <span>Explore Again</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {filteredHistory.length === 0 && (
              <div className="py-12 text-center text-slate-400">
                <p className="text-sm font-bold text-slate-700">No events matched your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── MODAL: CLEAR HISTORY CONFIRMATION ─── */}
      <AnimatePresence>
        {showClearConfirm && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="font-black text-slate-900 text-lg mb-1">Clear Activity History?</h3>
              <p className="text-xs text-slate-500 mb-6">
                This will delete your recorded activity trail. Your passport stamps will be retained.
              </p>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    clearHistory();
                    setShowClearConfirm(false);
                    toast.success('History cleared successfully');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md"
                >
                  Yes, Clear
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
