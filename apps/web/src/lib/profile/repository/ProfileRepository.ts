import { createClient } from '@/lib/supabase/client';
import { tripRepository } from '@/lib/trips/repository/TripRepository';
import { collectionRepository } from '@/lib/collections/repository/CollectionRepository';
import type { UserProfile, ProfileStats, TravelPreference, ActivityTimelineEvent } from '../types/profile.types';

const PROFILE_STORAGE_KEY = 'roamiq.profile.overrides';
const PREFS_STORAGE_KEY = 'roamiq.profile.preferences';

const DEFAULT_PREFERENCES: TravelPreference[] = [
  { id: 'pref_1', category: 'Travel Style', values: ['UNESCO Heritage', 'Hill Stations'] },
  { id: 'pref_2', category: 'Dietary', values: ['South Indian Vegetarian', 'Chettinad Cuisine'] },
  { id: 'pref_3', category: 'Transit', values: ['Southern Railway', 'Nilgiri Toy Train'] },
];

function getOverridesKey(userId: string) {
  return `roamiq.profile.overrides.${userId}`;
}

function getStoredOverrides(userId: string): Partial<UserProfile> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(getOverridesKey(userId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

class ProfileRepository {
  async getProfile(): Promise<UserProfile> {
    let base: UserProfile = {
      id: 'demo_explorer',
      username: 'explorer',
      displayName: 'Demo Explorer',
      avatarUrl: undefined,
      coverBannerUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
      bio: 'Exploring India\'s heritage temples, Himalayan valleys, coastal gems, and cultural wonders on ROAMIQ.',
      location: 'Chennai, India',
      memberSince: '2025-01-15T00:00:00.000Z',
      travelLevel: 'Heritage Explorer',
      isVerified: true,
    };

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        base = {
          ...base,
          id: user.id,
          username: user.email?.split('@')[0] || 'explorer',
          displayName: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'India Explorer',
          avatarUrl: user.user_metadata?.avatar_url || undefined,
          memberSince: user.created_at || base.memberSince,
        };
      }
    } catch {
      // Fall back to base profile when unauthenticated
    }

    const overrides = getStoredOverrides(base.id);
    return {
      ...base,
      ...overrides,
    };
  }

  async updateProfile(updates: Partial<Pick<UserProfile, 'displayName' | 'username' | 'location' | 'bio'>>): Promise<UserProfile> {
    const currentProfile = await this.getProfile();
    if (typeof window !== 'undefined') {
      const current = getStoredOverrides(currentProfile.id);
      localStorage.setItem(getOverridesKey(currentProfile.id), JSON.stringify({ ...current, ...updates }));
    }
    try {
      const supabase = createClient();
      await supabase.auth.updateUser({
        data: {
          full_name: updates.displayName,
          name: updates.displayName,
        },
      });
    } catch {
      // Ignore if using mock auth
    }
    return this.getProfile();
  }

  async getProfileStats(): Promise<ProfileStats> {
    const profile = await this.getProfile();
    const isDemo = profile.id === 'demo_explorer' || profile.id === 'demo-user-id';

    if (!isDemo) {
      return {
        tripsCompleted: 0,
        countriesVisited: 0,
        destinationsSaved: 0,
        collectionsCreated: 0,
        planningStreak: 1,
        travelScore: 100,
      };
    }

    const [trips, collections] = await Promise.all([
      tripRepository.listTrips().then((r: any) => (Array.isArray(r) ? r : r?.data || r?.trips || [])).catch(() => []),
      collectionRepository.getCollections().catch(() => []),
    ]);

    const destinationsSet = new Set<string>();
    trips.forEach((t: any) => {
      if (t.destination) destinationsSet.add(String(t.destination).trim());
    });

    const savedFromCollections = collections.reduce(
      (sum: number, c: any) => sum + (Array.isArray(c.items) ? c.items.length : c.itemCount || 0),
      0
    );

    const tripsCount = trips.length;
    const collectionsCount = collections.length;
    const travelScore = Math.max(120, tripsCount * 150 + collectionsCount * 60 + savedFromCollections * 25);

    return {
      tripsCompleted: tripsCount,
      countriesVisited: Math.max(1, Math.min(destinationsSet.size, 12)),
      destinationsSaved: savedFromCollections,
      collectionsCreated: collectionsCount,
      planningStreak: Math.max(1, tripsCount + collectionsCount),
      travelScore,
    };
  }

  async getPreferences(): Promise<TravelPreference[]> {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(PREFS_STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      } catch {
        // ignore
      }
    }
    return DEFAULT_PREFERENCES;
  }

  async updatePreferences(preferences: TravelPreference[]): Promise<TravelPreference[]> {
    if (typeof window !== 'undefined') {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    }
    return preferences;
  }

  async getActivityTimeline(): Promise<ActivityTimelineEvent[]> {
    const [trips, collections] = await Promise.all([
      tripRepository.listTrips().then((r: any) => (Array.isArray(r) ? r : r?.data || r?.trips || [])).catch(() => []),
      collectionRepository.getCollections().catch(() => []),
    ]);

    const events: ActivityTimelineEvent[] = [];

    trips.slice(0, 3).forEach((trip: any) => {
      events.push({
        id: `trip_${trip.id}`,
        type: 'trip_created',
        title: `Planned ${trip.title || trip.destination || 'Trip'}`,
        description: trip.destination
          ? `${trip.destination}${trip.durationDays ? ` · ${trip.durationDays}-day itinerary` : ''}`
          : 'Custom travel itinerary on ROAMIQ.',
        timestamp: trip.updatedAt || trip.createdAt || new Date().toISOString(),
        link: `/trips/${trip.id}`,
      });
    });

    collections.slice(0, 2).forEach((col: any) => {
      events.push({
        id: `col_${col.id}`,
        type: 'collection_created',
        title: `Curated "${col.name}"`,
        description: col.description || 'Saved places collection.',
        timestamp: col.updatedAt || col.createdAt || new Date(Date.now() - 86400000).toISOString(),
        link: `/collections`,
      });
    });

    if (events.length === 0) {
      return [
        {
          id: 'act_welcome',
          type: 'trip_created',
          title: 'Joined ROAMIQ',
          description: 'Start planning your first AI-powered itinerary or save destinations to collections.',
          timestamp: new Date().toISOString(),
          link: '/ai/planner',
        },
      ];
    }

    return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
}

export const profileRepository = new ProfileRepository();
