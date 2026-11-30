import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Trip, Reservation, TripStatus } from './types';
import { useUserStore } from './useUserStore';

interface TripState {
  trips: Trip[];
  reservations: Reservation[];
  
  // Trip Actions
  addTrip: (trip: Trip) => void;
  updateTrip: (id: string, updates: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;
  duplicateTrip: (id: string) => void;
  
  // Reservation Actions
  addReservation: (reservation: Reservation) => void;
  updateReservation: (id: string, updates: Partial<Reservation>) => void;
  deleteReservation: (id: string) => void;
  
  // Getters
  getTripsByStatus: (status: TripStatus) => Trip[];
  getReservationsForTrip: (tripId: string) => Reservation[];
}

const DEFAULT_TN_TRIPS: Trip[] = [
  {
    id: 'tn_trip_ooty',
    title: 'Ooty & Nilgiri Mountain Railway Expedition',
    destinationSlug: 'ooty',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg',
    status: 'upcoming',
    startDate: '2026-11-12T00:00:00.000Z',
    endDate: '2026-11-16T00:00:00.000Z',
    budget: 24500,
    travelers: 2,
    lastEdited: new Date().toISOString(),
    notes: 'Scenic toy train journey, tea plantations, and Doddabetta Peak sunrise.',
    tags: ['Western Ghats', 'Heritage Rail', 'Tea Estate']
  },
  {
    id: 'tn_trip_madurai',
    title: 'Madurai & Rameshwaram Coastal Heritage Trail',
    destinationSlug: 'madurai',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff4%2FMeenakshi_Amman_West_Tower.jpg%2F1920px-Meenakshi_Amman_West_Tower.jpg',
    status: 'upcoming',
    startDate: '2026-11-22T00:00:00.000Z',
    endDate: '2026-11-26T00:00:00.000Z',
    budget: 18000,
    travelers: 3,
    lastEdited: new Date().toISOString(),
    notes: 'Meenakshi Amman temple darshan, Pamban bridge train crossing, and Dhanushkodi ghost town.',
    tags: ['Temples', 'Coastal', 'Pilgrimage']
  },
  {
    id: 'tn_trip_chettinad',
    title: 'Chettinad Mansions & Culinary Heritage',
    destinationSlug: 'chettinad',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg',
    status: 'draft',
    startDate: '2026-12-02T00:00:00.000Z',
    endDate: '2026-12-05T00:00:00.000Z',
    budget: 14000,
    travelers: 2,
    lastEdited: new Date().toISOString(),
    notes: '1,000-window mansions, Athangudi handmade tiles, and royal banana leaf feasts.',
    tags: ['Architecture', 'Food', 'Heritage']
  },
  {
    id: 'tn_past_mahabs',
    title: 'Mahabalipuram UNESCO Shore Temple & Coastal Trail',
    destinationSlug: 'mahabalipuram',
    coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
    status: 'completed',
    startDate: '2026-09-28T00:00:00.000Z',
    endDate: '2026-09-30T00:00:00.000Z',
    budget: 9500,
    travelers: 2,
    lastEdited: new Date().toISOString(),
    notes: '7th-century rock cut cave temples, Shore temple at sunrise, surfing at Kovalam.',
    tags: ['UNESCO', 'Beach', 'Rock Art']
  }
];

export const useTripStore = create<TripState>()(
  persist(
    (set, get) => ({
      trips: DEFAULT_TN_TRIPS,
      reservations: [],

      addTrip: (trip) => {
        set((state) => ({ trips: [...state.trips, trip] }));
        useUserStore.getState().logHistory({
          id: `hist_${Date.now()}`, action: 'created', entityType: 'trip', 
          entityId: trip.id, entityName: trip.title, timestamp: new Date().toISOString()
        });
      },

      updateTrip: (id, updates) => set((state) => ({
        trips: state.trips.map(t => t.id === id ? { ...t, ...updates, lastEdited: new Date().toISOString() } : t)
      })),

      deleteTrip: (id) => set((state) => ({
        trips: state.trips.filter(t => t.id !== id),
        reservations: state.reservations.filter(r => r.tripId !== id)
      })),

      duplicateTrip: (id) => {
        const tripToDup = get().trips.find(t => t.id === id);
        if (tripToDup) {
          const newId = `trip_${Date.now()}`;
          const duplicated: Trip = { ...tripToDup, id: newId, title: `${tripToDup.title} (Copy)`, lastEdited: new Date().toISOString() };
          set((state) => ({ trips: [...state.trips, duplicated] }));
          useUserStore.getState().logHistory({
            id: `hist_${Date.now()}`, action: 'created', entityType: 'trip', 
            entityId: newId, entityName: duplicated.title, timestamp: new Date().toISOString()
          });
        }
      },

      addReservation: (reservation) => {
        set((state) => ({ reservations: [...state.reservations, reservation] }));
        useUserStore.getState().logHistory({
          id: `hist_${Date.now()}`, action: 'created', entityType: 'reservation', 
          entityId: reservation.id, entityName: reservation.title, timestamp: new Date().toISOString()
        });
      },

      updateReservation: (id, updates) => set((state) => ({
        reservations: state.reservations.map(r => r.id === id ? { ...r, ...updates } : r)
      })),

      deleteReservation: (id) => set((state) => ({
        reservations: state.reservations.filter(r => r.id !== id)
      })),

      getTripsByStatus: (status) => get().trips.filter(t => t.status === status),
      getReservationsForTrip: (tripId) => get().reservations.filter(r => r.tripId === tripId),
    }),
    {
      name: 'voyage-trip-storage',
    }
  )
);
