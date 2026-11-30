'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PlannerLayout } from '@/components/ai/planner/PlannerLayout';
import { PageBanner } from '@/components/layout/PageBanner';
import { plannerRepository } from '@/lib/ai/planner/PlannerRepository';
import {
  Sparkles, Compass, Calendar, Wallet, Users, Search,
  MapPin, CheckCircle2, ArrowRight, ShieldCheck, Flame, Check, ChevronDown, ChevronUp
} from 'lucide-react';

interface IndexDestination {
  id: string;
  slug: string;
  name: string;
  state: string;
  category: string;
  coverImage: string;
  hiddenGem?: boolean;
}

const TRAVEL_STYLES = [
  { id: 'Balanced', label: 'Balanced', desc: 'Sights, local food & leisure' },
  { id: 'Heritage', label: 'Heritage & Culture', desc: 'Temples, forts & history' },
  { id: 'Nature', label: 'Nature & Hills', desc: 'Waterfalls, valleys & peaks' },
  { id: 'Culinary', label: 'Food & Culinary', desc: 'Regional thalis & street food' },
  { id: 'Relaxed', label: 'Relaxed Pace', desc: 'Slow mornings & coastal walks' },
];

const BUDGET_TIERS = [
  { id: 'Budget', label: 'Budget', est: '₹1,500 – ₹2,500 / day' },
  { id: 'Mid-range', label: 'Mid-range', est: '₹3,500 – ₹6,000 / day' },
  { id: 'Luxury', label: 'Luxury', est: '₹10,000+ / day' },
];

function PlannerBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDest = searchParams.get('destination') || searchParams.get('dest') || searchParams.get('q') || 'Hampi';

  const [allDestinations, setAllDestinations] = useState<IndexDestination[]>([]);
  const [loadingDest, setLoadingDest] = useState(true);
  const [destSearch, setDestSearch] = useState('');
  const [selectedState, setSelectedState] = useState('All');
  const [onlyHiddenGems, setOnlyHiddenGems] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const [destination, setDestination] = useState(initialDest);
  const [durationDays, setDurationDays] = useState(3);
  const [travelStyle, setTravelStyle] = useState('Balanced');
  const [budget, setBudget] = useState('Mid-range');
  const [travelers, setTravelers] = useState('Couple');
  const [interests, setInterests] = useState<string[]>(['Temples', 'Local Food', 'Viewpoints']);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetch('/data/destinations/destinations-index.json?v=' + Date.now())
      .then(r => r.json())
      .then((data: IndexDestination[]) => {
        if (Array.isArray(data)) setAllDestinations(data);
      })
      .catch(console.error)
      .finally(() => setLoadingDest(false));
  }, []);

  const statesList = useMemo(() => {
    const unique = Array.from(new Set(allDestinations.map(d => d.state).filter(Boolean))).sort();
    return ['All', ...unique];
  }, [allDestinations]);

  const filteredDestinations = useMemo(() => {
    return allDestinations.filter(d => {
      if (selectedState !== 'All' && d.state !== selectedState) return false;
      if (onlyHiddenGems && !d.hiddenGem) return false;
      if (destSearch.trim()) {
        const q = destSearch.toLowerCase();
        return (
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allDestinations, selectedState, onlyHiddenGems, destSearch]);

  const isFiltering = Boolean(destSearch.trim() || selectedState !== 'All' || onlyHiddenGems);
  const visibleDestinations = (showAllGrid || isFiltering)
    ? filteredDestinations
    : filteredDestinations.slice(0, 8);

  const toggleInterest = (tag: string) => {
    setInterests(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    const sessionId = `session_in_${Date.now()}`;
    const session = plannerRepository.getSession(sessionId);

    const startDate = new Date().toISOString();
    const endDate = new Date(Date.now() + durationDays * 86400000).toISOString();

    session.generate({
      destinations: [destination],
      travelDates: { start: startDate, end: endDate },
      durationDays,
      travelStyle: [travelStyle],
      budget,
      interests,
    } as any).catch(console.error);

    router.push(`/ai/planner/${sessionId}`);
  };

  return (
    <div className="min-h-full bg-[#F6F8FC] py-6 px-4 sm:px-8 pb-24">
      <div className="max-w-5xl mx-auto space-y-6">
        <PageBanner
          eyebrow="All-India Intelligence Engine"
          eyebrowIcon={<Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
          title="Design your custom trip"
          subtitle={`Instant hour-by-hour itineraries across ${allDestinations.length || 69} Indian destinations & hidden gems — zero API keys required.`}
          theme="planner"
          metrics={[
            { label: 'Verified Hubs', value: allDestinations.length || 69, accent: 'cyan' },
            { label: 'States & UTs', value: Math.max(statesList.length - 1, 23), accent: 'amber' },
          ]}
        />

        <form onSubmit={handleGenerate} className="space-y-6">
          {/* 1. Dynamic All-India Destination Picker */}
          <div className="spatial-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>1. Choose Destination</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Search or filter all {allDestinations.length || 69} verified destinations across {Math.max(statesList.length - 1, 23)} Indian states &amp; UTs
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">Selected:</span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Type any city in India..."
                  className="w-48 sm:w-56 px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50/50 text-sm font-bold text-blue-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Search & State Filter Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={destSearch}
                  onChange={(e) => setDestSearch(e.target.value)}
                  placeholder="Filter by destination, state, or category (e.g. Spiti, Ladakh, Kerala)..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 cursor-pointer focus:outline-hidden"
              >
                {statesList.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? `All States (${Math.max(statesList.length - 1, 23)})` : st}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setOnlyHiddenGems(!onlyHiddenGems)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  onlyHiddenGems
                    ? 'bg-amber-400 border-amber-500 text-amber-950 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                💎 Hidden Gems Only
              </button>
            </div>

            {/* Visual Grid */}
            {loadingDest ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="aspect-[4/3] rounded-2xl bg-slate-100 animate-pulse" />
                ))}
              </div>
            ) : visibleDestinations.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-500">
                No matching destinations in index — you can still type any custom city name in the &quot;Selected&quot; box above!
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-h-[420px] overflow-y-auto pr-1">
                  {visibleDestinations.map((dest) => {
                    const isSelected =
                      destination.toLowerCase() === dest.name.toLowerCase() ||
                      destination.toLowerCase() === dest.slug.toLowerCase();
                    return (
                      <button
                        type="button"
                        key={dest.slug}
                        onClick={() => setDestination(dest.name)}
                        className={`group relative rounded-2xl overflow-hidden text-left transition-all border-2 ${
                          isSelected
                            ? 'border-blue-600 shadow-md ring-2 ring-blue-600/20'
                            : 'border-transparent hover:border-slate-200'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full bg-slate-100 relative overflow-hidden">
                          <img
                            src={dest.coverImage}
                            alt={dest.name}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                          {dest.hiddenGem && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-amber-400/95 text-amber-950 text-[10px] font-black">
                              💎 Gem
                            </span>
                          )}
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          )}
                          <div className="absolute bottom-2.5 left-3 right-3 text-white">
                            <div className="font-bold text-xs sm:text-sm leading-tight truncate">{dest.name}</div>
                            <div className="text-[10px] text-white/80 truncate">{dest.state} • {dest.category}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {!isFiltering && filteredDestinations.length > 8 && (
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAllGrid(!showAllGrid)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                    >
                      {showAllGrid ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span>Show Fewer</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span>Show All {filteredDestinations.length} India Destinations</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* 2. Duration, Travelers & Budget */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>2. Trip Duration</span>
                </h2>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((days) => (
                    <button
                      type="button"
                      key={days}
                      onClick={() => setDurationDays(days)}
                      className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                        durationDays === days
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {days}d
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>3. Who&apos;s Going?</span>
                </h2>
                <div className="grid grid-cols-4 gap-2">
                  {['Solo', 'Couple', 'Family', 'Friends'].map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTravelers(t)}
                      className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                        travelers === t
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mb-3">
                  <Wallet className="w-4 h-4 text-blue-600" />
                  <span>4. Budget Tier</span>
                </h2>
                <div className="grid grid-cols-3 gap-2.5">
                  {BUDGET_TIERS.map((b) => (
                    <button
                      type="button"
                      key={b.id}
                      onClick={() => setBudget(b.id)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        budget === b.id
                          ? 'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="font-bold text-sm">{b.label}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{b.est}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-blue-600" />
                  <span>5. Travel Style</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {TRAVEL_STYLES.map((st) => (
                    <button
                      type="button"
                      key={st.id}
                      onClick={() => setTravelStyle(st.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                        travelStyle === st.id
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3. Interests & Generate Bar */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mb-3">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>6. Key Interests</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  'Temples & Heritage', 'Mountain Passes', 'Waterfalls', 'Tea & Coffee Estates',
                  'Toy Trains', 'Regional Cuisine', 'Coastal Beaches', 'Wildlife Safaris',
                  'Monasteries', 'Handicrafts & Markets'
                ].map((tag) => {
                  const active = interests.includes(tag);
                  return (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 border ${
                        active
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      <span>{tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-slate-500">
                Planning <strong className="text-slate-900">{durationDays}-day {travelStyle}</strong> trip to{' '}
                <strong className="text-slate-900">{destination}</strong> ({travelers} • {budget})
              </div>
              <button
                type="submit"
                disabled={isGenerating}
                className="px-8 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm sm:text-base shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isGenerating ? 'Generating...' : 'Generate My Itinerary'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function PlannerIndexPage() {
  return (
    <PlannerLayout>
      <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading AI Planner...</div>}>
        <PlannerBuilder />
      </Suspense>
    </PlannerLayout>
  );
}
