import { Controller, Get, Patch, Body } from '@nestjs/common';

@Controller('settings')
export class SettingsController {
  private cachedSettings = {
    account: {
      id: 'demo_explorer',
      email: 'explorer@roamiq.ai',
      username: 'arun_tn',
      firstName: 'Arun',
      lastName: 'Kumar',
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

  @Get()
  getSettings() {
    return this.cachedSettings;
  }

  @Patch()
  updateSettings(@Body() updates: Record<string, any>) {
    this.cachedSettings = {
      ...this.cachedSettings,
      ...updates,
    };
    return this.cachedSettings;
  }
}
