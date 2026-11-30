import { createClient } from '@/lib/supabase/client';
import type { UnifiedSettings } from '../types/settings.types';

class SettingsRepository {
  async getSettings(): Promise<UnifiedSettings> {
    let email = 'explorer@roamiq.ai';
    let name = 'Arun Kumar';
    let id = 'demo_explorer';
    let avatarUrl: string | undefined;

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        id = user.id;
        email = user.email || email;
        name = user.user_metadata?.full_name || user.user_metadata?.name || email.split('@')[0] || name;
        avatarUrl = user.user_metadata?.avatar_url || undefined;
      }
    } catch {
      // Fall back to demo settings when unauthenticated
    }

    return {
      account: {
        id,
        email,
        username: email.split('@')[0] || 'explorer',
        firstName: name.split(' ')[0] || 'Arun',
        lastName: name.split(' ').slice(1).join(' ') || 'Kumar',
        avatarUrl,
        currency: 'INR',
      },
      preferences: {
        budget: 'moderate',
        travelStyle: ['Balanced', 'Heritage & Culture'],
        dietary: ['South Indian Vegetarian', 'Chettinad'],
        accommodation: ['Heritage Homestay', 'Hill Resort'],
        transportation: ['Southern Railway', 'Highway Car'],
        accessibility: [],
      },
      appearance: {
        theme: 'light',
        accentColor: '#2563EB',
        density: 'comfortable',
        animationsEnabled: true,
      },
      notifications: {
        emailUpdates: true,
        pushNotifications: true,
        tripReminders: true,
        marketingDeals: false,
        collaboratorActivity: true,
      },
      privacy: {
        profileVisibility: 'public',
        analyticsEnabled: true,
        locationSharing: false,
        searchVisibility: true,
      },
    };
  }
}

export const settingsRepository = new SettingsRepository();
