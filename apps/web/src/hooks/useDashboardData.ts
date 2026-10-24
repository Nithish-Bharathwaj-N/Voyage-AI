import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

interface DashboardData {
  upcomingTrips: any[];
  recentTrips: any[];
  statistics: any;
  collections: any[];
  savedDestinations: any[];
  recentActivity: any[];
}

const MOCK_DASHBOARD: DashboardData = {
  upcomingTrips: [],
  recentTrips: [],
  statistics: {
    totalTrips: 0, countriesCount: 0, citiesCount: 0,
    daysTraveled: 0, budgetSaved: 0, savedPlacesCount: 0, collectionsCount: 0,
  },
  collections: [],
  savedDestinations: [],
  recentActivity: [],
};

export function useDashboardData() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async (): Promise<DashboardData> => {
      try {
        const res = await (apiClient.get<DashboardData>('/dashboard') as unknown as Promise<DashboardData>);
        return res;
      } catch {
        // API unavailable — return empty mock so dashboard renders gracefully
        return MOCK_DASHBOARD;
      }
    },
  });
}
