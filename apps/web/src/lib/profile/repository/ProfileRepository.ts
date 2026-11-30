import { createClient } from '@/lib/supabase/client';
import type { UserProfile, ProfileStats, TravelPreference, ActivityTimelineEvent } from '../types/profile.types';

class ProfileRepository {
  async getProfile(): Promise<UserProfile> {
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        return {
          id: user.id,
          username: user.email?.split('@')[0] || 'explorer',
          displayName: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'India Explorer',
          avatarUrl: user.user_metadata?.avatar_url || undefined,
          coverBannerUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
          bio: 'Exploring India\'s heritage temples, Himalayan valleys, coastal gems, and cultural wonders on ROAMIQ.',
          location: 'India',
          memberSince: user.created_at || '2025-01-15T00:00:00.000Z',
          travelLevel: 'Heritage Explorer',
          isVerified: true,
        };
      }
    } catch {
      // Fall back to demo explorer profile when unauthenticated
    }

    return {
      id: 'demo_explorer',
      username: 'arun_tn',
      displayName: 'Arun Kumar',
      avatarUrl: undefined,
      coverBannerUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
      bio: 'Exploring India\'s heritage temples, Himalayan valleys, coastal gems, and cultural wonders on ROAMIQ.',
      location: 'Chennai, India',
      memberSince: '2025-01-15T00:00:00.000Z',
      travelLevel: 'Heritage Explorer',
      isVerified: true,
    };
  }

  async getProfileStats(): Promise<ProfileStats> {
    return {
      tripsCompleted: 4,
      countriesVisited: 1,
      destinationsSaved: 6,
      collectionsCreated: 4,
      planningStreak: 6,
      travelScore: 840,
    };
  }

  async getPreferences(): Promise<TravelPreference[]> {
    return [
      { id: 'pref_1', category: 'Travel Style', values: ['UNESCO Heritage', 'Hill Stations'] },
      { id: 'pref_2', category: 'Dietary', values: ['South Indian Vegetarian', 'Chettinad Cuisine'] },
      { id: 'pref_3', category: 'Transit', values: ['Southern Railway', 'Nilgiri Toy Train'] },
    ];
  }

  async getActivityTimeline(): Promise<ActivityTimelineEvent[]> {
    return [
      {
        id: 'act_1',
        type: 'trip_created',
        title: 'Planned Ooty & Nilgiri Mountain Railway Expedition',
        description: '4-day Western Ghats itinerary with Toy Train & Doddabetta Peak.',
        timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
        link: '/trips',
      },
      {
        id: 'act_2',
        type: 'destination_saved',
        title: 'Saved Mahabalipuram Shore Temple',
        description: 'Added UNESCO Pallava coastal heritage site to favorites.',
        timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
        link: '/explore?dest=mahabalipuram',
      },
    ];
  }
}

export const profileRepository = new ProfileRepository();
