'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { cn } from '@/utils/cn';
import { apiClient } from '@/lib/api-client';

interface Activity {
  id: string;
  title: string;
  type: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  notes?: string;
  costMin?: number;
  costMax?: number;
  currency?: string;
}

interface DayPlan {
  id: string;
  date: string;
  orderIndex: number;
  notes?: string;
  activities: Activity[];
}

interface TripItineraryProps {
  trip: any;
  onTripUpdated?: () => void;
}

export function TripItineraryTimeline({ trip, onTripUpdated }: TripItineraryProps) {
  const [dayPlans, setDayPlans] = useState<DayPlan[]>(trip.dayPlans || []);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const [isAddingToDayId, setIsAddingToDayId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // New activity form state
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('activity');
  const [newTime, setNewTime] = useState('10:00');
  const [newLocation, setNewLocation] = useState('');
  const [newCost, setNewCost] = useState('30');
  const [newNotes, setNewNotes] = useState('');

  const isDurable = trip._storage?.durable ?? false;
  const storageMode = trip._storage?.mode ?? 'in-memory';

  const displayedDays = selectedDayIndex === null
    ? dayPlans
    : dayPlans.filter((_, idx) => idx === selectedDayIndex);

  const handleAddActivity = async (dayPlanId: string) => {
    if (!newTitle.trim()) return;
    setIsSaving(true);
    setSaveStatus('Saving activity...');

    const newActivity = {
      title: newTitle.trim(),
      type: newType,
      startTime: newTime,
      location: newLocation.trim() || `${trip.destinationId || 'City'} Center`,
      costMin: parseFloat(newCost) || 0,
      costMax: (parseFloat(newCost) || 0) * 1.5,
      currency: 'USD',
      notes: newNotes.trim() || 'Added from Itinerary Planner',
      priority: 'medium',
      status: 'planned'
    };

    try {
      await apiClient.post(`/trips/${trip.id}/activities`, {
        dayPlanId,
        activity: newActivity,
      });

      // Update local state optimistically
      setDayPlans((prev) =>
        prev.map((dp) => {
          if (dp.id !== dayPlanId) return dp;
          return {
            ...dp,
            activities: [
              ...dp.activities,
              { ...newActivity, id: 'act_' + Math.random().toString(36).substring(2, 9) }
            ]
          };
        })
      );

      // Reset form
      setNewTitle('');
      setNewLocation('');
      setNewNotes('');
      setIsAddingToDayId(null);
      setSaveStatus('Activity added successfully');
      setTimeout(() => setSaveStatus(null), 2500);
      onTripUpdated?.();
    } catch (err) {
      console.error('Failed to add activity:', err);
      setSaveStatus('Failed to save activity');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteActivity = async (dayPlanId: string, activityId: string) => {
    const updatedDays = dayPlans.map((dp) => {
      if (dp.id !== dayPlanId) return dp;
      return {
        ...dp,
        activities: dp.activities.filter((a) => a.id !== activityId),
      };
    });

    setDayPlans(updatedDays);
    setIsSaving(true);
    setSaveStatus('Updating itinerary...');

    try {
      await apiClient.post(`/trips/${trip.id}/itinerary`, { dayPlans: updatedDays });
      setSaveStatus('Changes saved');
      setTimeout(() => setSaveStatus(null), 2000);
      onTripUpdated?.();
    } catch (err) {
      console.error('Failed to delete activity:', err);
      setSaveStatus('Failed to update');
    } finally {
      setIsSaving(false);
    }
  };

  const handleMoveActivity = async (dayPlanId: string, fromIndex: number, direction: 'up' | 'down') => {
    const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1;
    const targetDay = dayPlans.find((dp) => dp.id === dayPlanId);
    if (!targetDay || toIndex < 0 || toIndex >= targetDay.activities.length) return;

    const newActivities = [...targetDay.activities];
    const [moved] = newActivities.splice(fromIndex, 1);
    newActivities.splice(toIndex, 0, moved);

    const updatedDays = dayPlans.map((dp) => {
      if (dp.id !== dayPlanId) return dp;
      return { ...dp, activities: newActivities };
    });

    setDayPlans(updatedDays);
    setIsSaving(true);
    setSaveStatus('Reordering stops...');

    try {
      await apiClient.patch(`/trips/${trip.id}/activities/reorder`, {
        dayPlanId,
        activityIds: newActivities.map((a) => a.id),
      });
      setSaveStatus('Order updated');
      setTimeout(() => setSaveStatus(null), 2000);
      onTripUpdated?.();
    } catch (err) {
      console.error('Failed to reorder:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'hotel':
        return 'Bed';
      case 'restaurant':
        return 'Utensils';
      case 'transport':
      case 'flight':
        return 'Navigation';
      default:
        return 'MapPin';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Filter Day:</span>
          <button
            onClick={() => setSelectedDayIndex(null)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
              selectedDayIndex === null
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
            )}
          >
            All Days ({dayPlans.length})
          </button>
          {dayPlans.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDayIndex(idx)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                selectedDayIndex === idx
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              )}
            >
              Day {idx + 1}
            </button>
          ))}
        </div>

        {/* Persistence & Canvas Actions */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* Storage status pill */}
          <div
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 border",
              isDurable
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : "bg-amber-500/10 text-amber-300 border-amber-500/20"
            )}
            title={
              isDurable
                ? "Saved durably to PostgreSQL database."
                : "Volatile Dev Mode: Running in-memory without a live PostgreSQL instance. Data resets on server restart."
            }
          >
            <span className={cn("w-2 h-2 rounded-full", isDurable ? "bg-emerald-400 animate-pulse" : "bg-amber-400")} />
            {isDurable ? 'PostgreSQL (Durable)' : 'Dev Memory (Volatile)'}
          </div>

          <a
            href={`/planner?tripId=${trip.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-foreground text-xs font-medium rounded-lg transition-colors border border-white/10"
          >
            <Icon name="Maximize2" size={13} />
            Fullscreen Canvas
          </a>
        </div>
      </div>

      {saveStatus && (
        <div className="text-xs px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-lg flex items-center gap-2 animate-in fade-in">
          <Icon name="CheckCircle" size={14} />
          {saveStatus}
        </div>
      )}

      {/* Days List */}
      <div className="space-y-8">
        {displayedDays.map((day, dIdx) => {
          const actualDayNum = dayPlans.findIndex((dp) => dp.id === day.id) + 1;
          const dayCost = day.activities.reduce((acc, a) => acc + (a.costMin || 0), 0);

          return (
            <div key={day.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-4">
              {/* Day Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
                    {actualDayNum}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base">
                      Day {actualDayNum} • {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                    </h3>
                    <p className="text-xs text-muted-foreground">{day.notes || `Curated itinerary for Day ${actualDayNum}`}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Icon name="Activity" size={13} className="text-primary" />
                    {day.activities.length} stops
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="DollarSign" size={13} className="text-emerald-400" />
                    Est. ${dayCost}
                  </span>
                  <button
                    onClick={() => setIsAddingToDayId(isAddingToDayId === day.id ? null : day.id)}
                    className="flex items-center gap-1 px-2.5 py-1 bg-primary/15 text-primary hover:bg-primary/25 rounded-md font-medium transition-colors"
                  >
                    <Icon name="Plus" size={13} />
                    Add Stop
                  </button>
                </div>
              </div>

              {/* Inline Add Activity Form */}
              {isAddingToDayId === day.id && (
                <div className="p-4 rounded-xl bg-white/[0.04] border border-primary/30 space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">New Activity for Day {actualDayNum}</h4>
                    <button onClick={() => setIsAddingToDayId(null)} className="text-muted-foreground hover:text-foreground">
                      <Icon name="X" size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Activity Title (e.g. Louvre Museum)"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="px-3 py-2 bg-background border border-white/10 rounded-lg text-sm text-foreground focus:outline-none focus:border-primary sm:col-span-2"
                    />
                    <select
                      value={newType}
                      onChange={(e) => setNewType(e.target.value)}
                      className="px-3 py-2 bg-background border border-white/10 rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                    >
                      <option value="activity">Attraction / Activity</option>
                      <option value="restaurant">Dining / Food</option>
                      <option value="hotel">Accommodation</option>
                      <option value="transport">Transit / Flight</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="time"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="px-3 py-2 bg-background border border-white/10 rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      placeholder="Location / Address"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="px-3 py-2 bg-background border border-white/10 rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                    <input
                      type="number"
                      placeholder="Est. Cost ($)"
                      value={newCost}
                      onChange={(e) => setNewCost(e.target.value)}
                      className="px-3 py-2 bg-background border border-white/10 rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      onClick={() => setIsAddingToDayId(null)}
                      className="px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleAddActivity(day.id)}
                      disabled={isSaving || !newTitle.trim()}
                      className="px-4 py-1.5 bg-primary text-primary-foreground font-medium rounded-lg text-xs hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                      {isSaving ? 'Adding...' : 'Save Activity'}
                    </button>
                  </div>
                </div>
              )}

              {/* Activity Cards List with Wanderlog-style transit connectors */}
              {day.activities.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground text-sm border border-dashed border-white/10 rounded-xl">
                  No stops scheduled for this day yet. Click "+ Add Stop" above.
                </div>
              ) : (
                <div className="space-y-3">
                  {day.activities.map((act, aIdx) => (
                    <React.Fragment key={act.id}>
                      {/* Inter-stop Transit badge */}
                      {aIdx > 0 && (
                        <div className="flex items-center gap-2 pl-4 py-1 text-xs text-muted-foreground/80 font-mono">
                          <div className="w-0.5 h-4 bg-white/15 ml-3" />
                          <span className="flex items-center gap-1.5 bg-white/[0.03] px-2 py-0.5 rounded border border-white/5">
                            <Icon name="Navigation" size={11} className="text-primary/70" />
                            ~12 min transit • 1.4 km
                          </span>
                        </div>
                      )}

                      {/* Activity Card */}
                      <div className="group relative flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/15 hover:bg-white/[0.05] transition-all">
                        {/* Numbered stop marker */}
                        <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {aIdx + 1}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-mono text-primary font-medium">{act.startTime || 'Flexible'}</span>
                                <span className="text-xs uppercase px-1.5 py-0.5 rounded bg-white/10 text-muted-foreground text-[10px]">
                                  {act.type}
                                </span>
                              </div>
                              <h4 className="font-medium text-foreground text-sm mt-0.5">{act.title}</h4>
                            </div>

                            {/* Reordering & Delete Controls */}
                            <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => handleMoveActivity(day.id, aIdx, 'up')}
                                disabled={aIdx === 0}
                                className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-foreground disabled:opacity-30"
                                title="Move stop up"
                              >
                                <Icon name="ChevronUp" size={14} />
                              </button>
                              <button
                                onClick={() => handleMoveActivity(day.id, aIdx, 'down')}
                                disabled={aIdx === day.activities.length - 1}
                                className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-foreground disabled:opacity-30"
                                title="Move stop down"
                              >
                                <Icon name="ChevronDown" size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteActivity(day.id, act.id)}
                                className="p-1 rounded hover:bg-rose-500/20 text-muted-foreground hover:text-rose-400 transition-colors ml-1"
                                title="Delete stop"
                              >
                                <Icon name="Trash2" size={14} />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2 flex-wrap">
                            {act.location && (
                              <span className="flex items-center gap-1">
                                <Icon name="MapPin" size={12} className="text-primary/70" />
                                {act.location}
                              </span>
                            )}
                            {act.costMin !== undefined && act.costMin > 0 && (
                              <span className="flex items-center gap-1 text-emerald-400 font-mono">
                                <Icon name="DollarSign" size={12} />
                                ${act.costMin}
                              </span>
                            )}
                          </div>

                          {act.notes && (
                            <p className="text-xs text-muted-foreground/80 mt-1.5 italic bg-black/20 p-2 rounded-lg border border-white/5">
                              {act.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
