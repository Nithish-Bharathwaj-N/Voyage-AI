import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { TripsWorkspace } from '@/components/trips/TripsWorkspace';
import { TripGridSkeleton } from '@/components/trips/skeleton/TripGridSkeleton';

export const metadata: Metadata = {
  title: 'My Trips | ROAMIQ',
  description: 'Plan, track, and manage all your India travel adventures in one unified workspace.',
};

export default function TripsPage() {
  return (
    <div className="min-h-screen bg-[#F6F8FC] py-6 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Suspense fallback={<TripGridSkeleton count={6} />}>
          <TripsWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
