'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Plus, Search, Heart, Globe, Lock, Users, Sparkles,
  MapPin, Bookmark, ArrowRight, X, FolderHeart, Check
} from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import { toast } from 'sonner';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageTransition } from '@/components/motion/MotionPrimitives';

interface LocalCollection {
  id: string;
  title: string;
  description: string;
  coverImageUrl: string;
  itemCount: number;
  privacy: 'public' | 'private' | 'shared';
  isFavorite: boolean;
  destinations: string[];
  updatedAt: string;
}

const DEFAULT_TN_COLLECTIONS: LocalCollection[] = [
  {
    id: 'col_western_ghats',
    title: 'Western Ghats Misty Hills',
    description: 'Emerald tea estates, Nilgiri Mountain Railway viaducts & pine forest viewpoints.',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
    itemCount: 4,
    privacy: 'public',
    isFavorite: true,
    destinations: ['ooty', 'kodaikanal', 'valparai', 'yercaud'],
    updatedAt: '2026-11-20',
  },
  {
    id: 'col_chola_temples',
    title: 'Great Living Chola Temples',
    description: 'UNESCO World Heritage granite marvels, bronze sculptures & Kaveri delta architecture.',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F8%2F81%2FThanjavur_2.jpg%2F1920px-Thanjavur_2.jpg',
    itemCount: 3,
    privacy: 'public',
    isFavorite: true,
    destinations: ['thanjavur', 'kumbakonam', 'chidambaram'],
    updatedAt: '2026-11-18',
  },
  {
    id: 'col_chettinad_mansions',
    title: 'Chettinad Palace & Food Trails',
    description: 'Burmese teak heritage mansions, Athangudi handmade tiles & 7-course banana leaf feasts.',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg',
    itemCount: 2,
    privacy: 'shared',
    isFavorite: false,
    destinations: ['chettinad', 'madurai'],
    updatedAt: '2026-11-15',
  },
  {
    id: 'col_coromandel_coast',
    title: 'Coromandel Coastal & Island Shores',
    description: 'Pallava monolithic shore temples, Pamban sea bridge & Land’s End at Dhanushkodi.',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
    itemCount: 3,
    privacy: 'private',
    isFavorite: false,
    destinations: ['mahabalipuram', 'rameshwaram', 'dhanushkodi'],
    updatedAt: '2026-11-12',
  },
];

const COVER_PRESETS = [
  {
    label: 'Nilgiri Toy Train',
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
  },
  {
    label: 'Mahabalipuram Shore',
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
  },
  {
    label: 'Meenakshi Amman',
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff4%2FMeenakshi_Amman_West_Tower.jpg%2F1920px-Meenakshi_Amman_West_Tower.jpg',
  },
  {
    label: 'Hogenakkal Falls',
    url: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F52%2FHogenakkal_Falls_Close.jpg',
  },
];

export default function CollectionsPage() {
  const { favorites } = useUserStore();
  const [collections, setCollections] = useState<LocalCollection[]>(DEFAULT_TN_COLLECTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState<'all' | 'favorites' | 'public' | 'shared' | 'private'>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Modal Form
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrivacy, setNewPrivacy] = useState<'public' | 'private' | 'shared'>('private');
  const [newCover, setNewCover] = useState(COVER_PRESETS[0].url);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCollections(prev =>
      prev.map(c => (c.id === id ? { ...c, isFavorite: !c.isFavorite } : c))
    );
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error('Please enter a collection name');
      return;
    }
    const created: LocalCollection = {
      id: `col_${Date.now()}`,
      title: newTitle.trim(),
      description: newDesc.trim() || 'Custom curated India travel wishlist.',
      coverImageUrl: newCover,
      itemCount: 0,
      privacy: newPrivacy,
      isFavorite: false,
      destinations: [],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setCollections(prev => [created, ...prev]);
    toast.success('Collection created!', { description: `"${created.title}" added to your wishlists.` });
    setNewTitle('');
    setNewDesc('');
    setShowCreateModal(false);
  };

  const filteredCollections = useMemo(() => {
    return collections.filter(c => {
      if (filterTab === 'favorites' && !c.isFavorite) return false;
      if (filterTab === 'public' && c.privacy !== 'public') return false;
      if (filterTab === 'shared' && c.privacy !== 'shared') return false;
      if (filterTab === 'private' && c.privacy !== 'private') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      }
      return true;
    });
  }, [collections, filterTab, searchQuery]);

  const savedFavCount = favorites?.destinations?.length || 0;

  return (
    <PageTransition className="min-h-screen bg-[#F6F8FC] pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <PageBanner
          eyebrow="Curated Wishlists"
          eyebrowIcon={<FolderHeart className="w-3.5 h-3.5 text-cyan-400" />}
          title="Collections & Saved Boards"
          subtitle="Organize your favorite India destinations, UNESCO heritage sites, and coastal escapes into shareable boards."
          theme="collections"
          metrics={[
            { label: 'Boards', value: collections.length, accent: 'cyan' },
            { label: 'Hearted', value: savedFavCount, accent: 'amber' },
          ]}
          action={
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-[#050B16] font-bold text-sm shadow-md transition-all hover:scale-[1.02] active:scale-95 shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Collection</span>
            </button>
          }
        />

        {/* Live Saved Favorites Banner (Connected to Explore Hearts) */}
        <div className="spatial-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 fill-rose-500" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Your Hearted Destinations ({savedFavCount})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {savedFavCount > 0
                  ? `You have ${savedFavCount} destinations saved from Explore & Dashboard.`
                  : 'Tap the heart icon on any destination in Explore or Dashboard to save it here.'}
              </p>
            </div>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors shrink-0 self-start sm:self-center"
          >
            <span>Browse Destinations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All (${collections.length})` },
              { id: 'favorites', label: 'Favorites' },
              { id: 'public', label: 'Public' },
              { id: 'shared', label: 'Shared' },
              { id: 'private', label: 'Private' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterTab(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  filterTab === tab.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search collections..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Airbnb-Style Collections Grid */}
        {filteredCollections.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200/80 text-center space-y-3">
            <FolderHeart className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">No collections match your filter</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Try clearing your search or create a new custom board for your upcoming India journey.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCollections.map((col, i) => {
              const targetHref = col.destinations[0]
                ? `/explore?dest=${col.destinations[0]}`
                : '/explore';
              return (
                <motion.div
                  key={col.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.05 }}
                >
                  <Link href={targetHref} className="group flex flex-col">
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 mb-3 shadow-xs group-hover:shadow-lg transition-all duration-300">
                      <img
                        src={col.coverImageUrl}
                        alt={col.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                      {/* Privacy Pill */}
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-bold uppercase tracking-wider shadow-xs">
                          {col.privacy === 'public' && <Globe className="w-3 h-3 text-emerald-600" />}
                          {col.privacy === 'shared' && <Users className="w-3 h-3 text-blue-600" />}
                          {col.privacy === 'private' && <Lock className="w-3 h-3 text-slate-600" />}
                          {col.privacy}
                        </span>
                      </div>

                      {/* Heart Toggle */}
                      <button
                        onClick={(e) => toggleFavorite(col.id, e)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md text-white transition-all active:scale-90"
                        title="Toggle favorite"
                      >
                        <Heart className={`w-4 h-4 ${col.isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                      </button>

                      {/* Bottom Item Count */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs font-bold">
                        <span>{col.itemCount} places</span>
                        <span className="text-white/80 text-[11px] font-medium">Updated {col.updatedAt}</span>
                      </div>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors truncate">
                      {col.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {col.description}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create Collection Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-900">Create New Collection</h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateCollection} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Collection Name</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Monsoon Waterfalls Roadtrip"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Description</label>
                  <textarea
                    rows={2}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Short note about this trip board..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Privacy</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['private', 'shared', 'public'] as const).map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => setNewPrivacy(p)}
                        className={`py-2 rounded-xl text-xs font-bold capitalize border transition-colors ${
                          newPrivacy === p
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Cover Photo</label>
                  <div className="grid grid-cols-4 gap-2">
                    {COVER_PRESETS.map((preset) => (
                      <button
                        type="button"
                        key={preset.label}
                        onClick={() => setNewCover(preset.url)}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 ${
                          newCover === preset.url ? 'border-blue-600' : 'border-transparent'
                        }`}
                      >
                        <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                        {newCover === preset.url && (
                          <div className="absolute inset-0 bg-blue-600/30 flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors"
                >
                  Create Collection
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
