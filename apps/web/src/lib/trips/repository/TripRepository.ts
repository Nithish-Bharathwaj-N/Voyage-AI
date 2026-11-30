// ============================================================
// TripRepository
// Single source for all trip workspace API calls.
// Components must NEVER call apiClient or fetch directly.
// Falls back to typed mock data if the backend is unreachable.
// ============================================================

import { apiClient } from '@/lib/api-client';
import { useTripStore } from '@/store/useTripStore';

import type {
  WorkspaceTrip,
  TripTab,
  TripFilter,
  TripSortKey,
  TripStatistics,
  Destination,
  TripStatus,
} from '../types/trips.types';
import { filterByTab, filterTrips, sortTrips } from '../selectors/tripSelectors';

const SIMULATE_DELAY_MS = 200;

const createDest = (name: string): Destination => ({
  id: `dest_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
  city: name,
  country: 'India',
  countryCode: 'IN',
  coordinates: { lng: 78.6569, lat: 11.1271 }
});

const INITIAL_TN_WORKSPACE_TRIPS: WorkspaceTrip[] = [
  {
    id: 'tn_trip_ooty',
    userId: 'user_default',
    title: 'Ooty & Nilgiri Mountain Railway Expedition',
    destinations: ['Ooty', 'Coonoor', 'Avalanche Lake'].map(createDest),
    startDate: '2026-11-12T00:00:00.000Z',
    endDate: '2026-11-16T00:00:00.000Z',
    status: 'confirmed',
    totalBudget: 24500,
    currency: 'INR',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    planningProgress: 85,
    travelerCount: 2,
    weatherPreview: {
      condition: 'Misty & Cool',
      tempC: 16,
      icon: 'cloud-fog'
    },
    isFavorite: true,
    isTemplate: false,
    isDraft: false,
    isArchived: false,
    isShared: false,
    travelStyle: 'nature',
    budgetBracket: 'mid',
    durationLabel: '4 days',
    primaryDestination: 'Ooty, Tamil Nadu',
    destinationsLabel: 'Ooty, Coonoor, Avalanche Lake',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
  },
  {
    id: 'tn_trip_madurai',
    userId: 'user_default',
    title: 'Madurai & Rameshwaram Coastal Heritage Trail',
    destinations: ['Madurai', 'Rameshwaram', 'Dhanushkodi'].map(createDest),
    startDate: '2026-11-22T00:00:00.000Z',
    endDate: '2026-11-26T00:00:00.000Z',
    status: 'confirmed',
    totalBudget: 18000,
    currency: 'INR',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    planningProgress: 70,
    travelerCount: 3,
    weatherPreview: {
      condition: 'Clear & Sunny',
      tempC: 29,
      icon: 'sun'
    },
    isFavorite: true,
    isTemplate: false,
    isDraft: false,
    isArchived: false,
    isShared: false,
    travelStyle: 'culture',
    budgetBracket: 'economy',
    durationLabel: '4 days',
    primaryDestination: 'Madurai, Tamil Nadu',
    destinationsLabel: 'Madurai, Rameshwaram, Dhanushkodi',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff4%2FMeenakshi_Amman_West_Tower.jpg%2F1920px-Meenakshi_Amman_West_Tower.jpg',
  },
  {
    id: 'tn_trip_chettinad',
    userId: 'user_default',
    title: 'Chettinad Mansions & Culinary Heritage',
    destinations: ['Karaikudi', 'Kanadukathan', 'Athangudi'].map(createDest),
    startDate: '2026-12-02T00:00:00.000Z',
    endDate: '2026-12-05T00:00:00.000Z',
    status: 'planning',
    totalBudget: 14000,
    currency: 'INR',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 3600000).toISOString(),
    planningProgress: 40,
    travelerCount: 2,
    weatherPreview: {
      condition: 'Pleasant & Warm',
      tempC: 27,
      icon: 'sun'
    },
    isFavorite: false,
    isTemplate: false,
    isDraft: true,
    isArchived: false,
    isShared: false,
    travelStyle: 'food',
    budgetBracket: 'mid',
    durationLabel: '3 days',
    primaryDestination: 'Chettinad, Tamil Nadu',
    destinationsLabel: 'Karaikudi, Kanadukathan, Athangudi',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg',
  },
  {
    id: 'tn_past_mahabs',
    userId: 'user_default',
    title: 'Mahabalipuram UNESCO Shore Temple & Coastal Trail',
    destinations: ['Mahabalipuram', 'Kovalam'].map(createDest),
    startDate: '2026-09-28T00:00:00.000Z',
    endDate: '2026-09-30T00:00:00.000Z',
    status: 'completed',
    totalBudget: 9500,
    currency: 'INR',
    createdAt: new Date(Date.now() - 40 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    planningProgress: 100,
    travelerCount: 2,
    weatherPreview: {
      condition: 'Breezy & Coastal',
      tempC: 28,
      icon: 'wind'
    },
    isFavorite: true,
    isTemplate: false,
    isDraft: false,
    isArchived: false,
    isShared: false,
    travelStyle: 'culture',
    budgetBracket: 'economy',
    durationLabel: '2 days',
    primaryDestination: 'Mahabalipuram, Tamil Nadu',
    destinationsLabel: 'Mahabalipuram, Kovalam',
    coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
  }
];

class TripRepository {
  // ─── Queries ──────────────────────────────────────────────

  async listTrips(
    tab: TripTab = 'my-trips',
    filter: TripFilter = {},
    sort: TripSortKey = 'updated'
  ): Promise<WorkspaceTrip[]> {
    try {
      const serverTrips = await apiClient.get(`/trips?tab=${tab}`).then((r) => r as unknown as WorkspaceTrip[]);
      if (Array.isArray(serverTrips) && serverTrips.length > 0) {
        return filterTrips(sortTrips(filterByTab(serverTrips, tab), sort), filter);
      }
    } catch {
      // Fall through to store + seed
    }

    // Merge store trips with initial Tamil Nadu trips
    const storeTrips = useTripStore.getState().trips || [];
    const convertedStoreTrips: WorkspaceTrip[] = storeTrips.map(st => {
      const isDraft = st.status === 'draft';
      const isCompleted = st.status === 'completed';
      const status: TripStatus = isCompleted ? 'completed' : isDraft ? 'planning' : 'confirmed';

      return {
        id: st.id,
        userId: 'user_default',
        title: st.title,
        destinations: [createDest(st.destinationSlug || 'India')],
        startDate: st.startDate || new Date().toISOString(),
        endDate: st.endDate || new Date(Date.now() + 3 * 86400000).toISOString(),
        status,
        totalBudget: st.budget || 15000,
        currency: 'INR',
        createdAt: st.lastEdited || new Date().toISOString(),
        updatedAt: st.lastEdited || new Date().toISOString(),
        planningProgress: isCompleted ? 100 : !isDraft ? 80 : 35,
        travelerCount: st.travelers || 2,
        weatherPreview: { condition: 'Sunny', tempC: 28, icon: 'sun' },
        isFavorite: false,
        isTemplate: false,
        isDraft,
        isArchived: st.status === 'archived',
        isShared: false,
        travelStyle: 'culture',
        budgetBracket: 'mid',
        durationLabel: '3 days',
        primaryDestination: st.destinationSlug ? `${st.destinationSlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}, India` : 'India',
        destinationsLabel: st.destinationSlug || 'India',
        coverImageUrl: st.coverImage || '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
      };
    });

    const allTripsMap = new Map<string, WorkspaceTrip>();
    INITIAL_TN_WORKSPACE_TRIPS.forEach(t => allTripsMap.set(t.id, t));
    convertedStoreTrips.forEach(t => allTripsMap.set(t.id, t));

    const combinedTrips = Array.from(allTripsMap.values());
    const tabFiltered = filterByTab(combinedTrips, tab);
    const sorted = sortTrips(tabFiltered, sort);
    return filterTrips(sorted, filter);
  }

  async getTrip(tripId: string): Promise<WorkspaceTrip> {
    const list = await this.listTrips();
    const found = list.find(t => t.id === tripId);
    if (found) return found;

    return {
      id: tripId,
      userId: 'user_default',
      title: 'India Journey',
      destinations: [createDest('India')],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 3 * 86400000).toISOString(),
      status: 'planning',
      totalBudget: 15000,
      currency: 'INR',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      planningProgress: 40,
      travelerCount: 2,
      isFavorite: false,
      isTemplate: false,
      isDraft: true,
      isArchived: false,
      isShared: false,
      durationLabel: '3 days',
      primaryDestination: 'India',
      destinationsLabel: 'India',
      coverImageUrl: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg'
    };
  }

  async getStatistics(): Promise<TripStatistics> {
    const list = await this.listTrips();
    return {
      total: list.length,
      active: list.filter(t => t.status === 'active' || t.status === 'confirmed').length,
      upcoming: list.filter(t => t.status === 'confirmed').length,
      drafts: list.filter(t => t.isDraft || t.status === 'planning').length,
      completed: list.filter(t => t.status === 'completed').length,
      shared: list.filter(t => t.isShared).length,
    };
  }

  // ─── Mutation Stubs ───────────────────────────────────────
  async archiveTrips(_ids: string[]): Promise<void> {
    console.warn('[TripRepository] archiveTrips called');
  }

  async duplicateTrip(id: string): Promise<WorkspaceTrip> {
    useTripStore.getState().duplicateTrip(id);
    return this.getTrip(id);
  }

  async deleteTrips(ids: string[]): Promise<void> {
    ids.forEach(id => useTripStore.getState().deleteTrip(id));
  }

  async toggleFavorite(id: string, value: boolean): Promise<void> {
    useTripStore.getState().updateTrip(id, { tags: value ? ['favorite'] : [] });
  }
}

// Singleton — one instance for the entire app lifetime
export const tripRepository = new TripRepository();
