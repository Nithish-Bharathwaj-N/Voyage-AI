'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { cn } from '@/utils/cn';
import { apiClient } from '@/lib/api-client';

interface TripPlacesTabProps {
  trip: any;
  onTripUpdated?: () => void;
}

export function TripPlacesTab({ trip, onTripUpdated }: TripPlacesTabProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedDayId, setSelectedDayId] = useState<string>(trip.dayPlans?.[0]?.id || '');
  const [addedPlaces, setAddedPlaces] = useState<Record<string, boolean>>({});
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const destinationName = trip.destinationId || 'Scenic Locale';

  const places = [
    {
      id: 'pl_1',
      title: `${destinationName} Historic Grand Plaza`,
      category: 'attractions',
      rating: 4.8,
      reviews: 1420,
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=600',
      duration: '2-3 hours',
      cost: 25,
      description: 'The architectural centerpiece with centuries-old facades, lively street performances, and artisanal cafes.',
      type: 'activity',
    },
    {
      id: 'pl_2',
      title: 'Old Quarter Rooftop Trattoria',
      category: 'dining',
      rating: 4.9,
      reviews: 860,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
      duration: '1.5 hours',
      cost: 45,
      description: 'Award-winning regional gastronomy with sunset terrace seating overlooking the city skyline.',
      type: 'restaurant',
    },
    {
      id: 'pl_3',
      title: 'Secret Cloister Garden & Hidden Alley',
      category: 'hidden-gems',
      rating: 4.95,
      reviews: 310,
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600',
      duration: '1 hour',
      cost: 10,
      description: 'A tranquil secluded sanctuary tucked behind ancient arches away from tourist crowds.',
      type: 'activity',
    },
    {
      id: 'pl_4',
      title: 'Heritage Boutique Palazzo',
      category: 'accommodations',
      rating: 4.7,
      reviews: 540,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600',
      duration: 'Overnight',
      cost: 160,
      description: 'Refined historical luxury accommodation offering bespoke concierge services and spa amenities.',
      type: 'hotel',
    },
    {
      id: 'pl_5',
      title: 'Panoramic Vista Funicular & Ridge Walk',
      category: 'attractions',
      rating: 4.85,
      reviews: 980,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600',
      duration: '2 hours',
      cost: 20,
      description: 'Scenic mountain tram ascending to the highest observation point with 360-degree views.',
      type: 'activity',
    },
    {
      id: 'pl_6',
      title: 'Artisanal Spice & Gourmet Market',
      category: 'dining',
      rating: 4.6,
      reviews: 730,
      image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=600',
      duration: '1.5 hours',
      cost: 30,
      description: 'Vibrant indoor food hall brimming with local cheeses, pastries, organic wines, and curated souvenirs.',
      type: 'restaurant',
    },
  ];

  const filteredPlaces = activeCategory === 'all'
    ? places
    : places.filter((p) => p.category === activeCategory);

  const handleAddPlace = async (place: typeof places[0]) => {
    if (!selectedDayId) return;

    try {
      await apiClient.post(`/trips/${trip.id}/activities`, {
        dayPlanId: selectedDayId,
        activity: {
          title: place.title,
          type: place.type,
          startTime: '14:00',
          location: place.title,
          costMin: place.cost,
          notes: place.description,
          priority: 'high',
          status: 'planned',
        },
      });

      setAddedPlaces((prev) => ({ ...prev, [place.id]: true }));
      setFeedbackMsg(`Added "${place.title}" to itinerary!`);
      setTimeout(() => setFeedbackMsg(null), 3000);
      onTripUpdated?.();
    } catch (err) {
      console.error('Failed to add place to itinerary:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Pills & Day Target Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {[
            { id: 'all', label: 'All Sights', icon: 'Compass' },
            { id: 'attractions', label: 'Attractions', icon: 'Camera' },
            { id: 'dining', label: 'Food & Dining', icon: 'Utensils' },
            { id: 'accommodations', label: 'Stays', icon: 'Bed' },
            { id: 'hidden-gems', label: 'Hidden Gems', icon: 'Sparkles' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-1.5",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              )}
            >
              <Icon name={cat.icon as any} size={12} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Target Day Selector */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-muted-foreground whitespace-nowrap">Add to:</span>
          <select
            value={selectedDayId}
            onChange={(e) => setSelectedDayId(e.target.value)}
            className="px-3 py-1.5 bg-background border border-white/10 rounded-lg text-xs text-foreground focus:outline-none focus:border-primary"
          >
            {(trip.dayPlans || []).map((dp: any, idx: number) => (
              <option key={dp.id} value={dp.id}>
                Day {idx + 1} ({new Date(dp.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })})
              </option>
            ))}
          </select>
        </div>
      </div>

      {feedbackMsg && (
        <div className="text-xs px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center gap-2 animate-in fade-in">
          <Icon name="CheckCircle" size={14} />
          {feedbackMsg}
        </div>
      )}

      {/* Places Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaces.map((place) => (
          <div
            key={place.id}
            className="group rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-white/20 transition-all flex flex-col"
          >
            {/* Image header */}
            <div className="relative h-44 w-full overflow-hidden bg-slate-900">
              <img
                src={place.image}
                alt={place.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white flex items-center gap-1">
                <Icon name="Star" size={12} className="text-amber-400 fill-amber-400" />
                {place.rating} ({place.reviews})
              </div>
              <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-mono text-emerald-400 font-semibold">
                ${place.cost}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-primary">{place.category}</span>
                <h4 className="font-semibold text-foreground text-sm mt-0.5">{place.title}</h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{place.description}</p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1 font-mono">
                  <Icon name="Clock" size={12} />
                  {place.duration}
                </span>

                <button
                  onClick={() => handleAddPlace(place)}
                  disabled={addedPlaces[place.id]}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5",
                    addedPlaces[place.id]
                      ? "bg-emerald-500/20 text-emerald-400 cursor-default"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                >
                  <Icon name={addedPlaces[place.id] ? "Check" : "Plus"} size={13} />
                  {addedPlaces[place.id] ? 'Added' : 'Add to Day'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
