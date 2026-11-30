'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ContinueJourneyProps {
  trips?: any[];
}

const FALLBACK_JOURNEY_IMG = '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg';

export function ContinueJourney({ trips = [] }: ContinueJourneyProps) {
  const router = useRouter();

  const displayTrips = trips.length > 0 ? trips.slice(0, 2).map(t => ({
    id: t.id,
    title: t.title,
    destination: t.destination || 'India',
    status: t.status === 'draft' ? 'Draft Itinerary' : 'Upcoming Departure',
    date: t.date || `${t.startDate || 'Nov 12'} - ${t.endDate || 'Nov 16'}`,
    image: t.coverImage || '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg'
  })) : [
    {
      id: 'tn_trip_ooty',
      title: 'Ooty & Nilgiri Mountain Railway Expedition',
      destination: 'Nilgiris, India',
      status: 'Upcoming Departure',
      date: 'Dec 10 - Dec 14',
      image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg'
    },
    {
      id: 'tn_trip_madurai',
      title: 'Madurai & Rameshwaram Coastal Heritage Trail',
      destination: 'Madurai & Pamban Island',
      status: 'Upcoming Departure',
      date: 'Dec 22 - Dec 26',
      image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff4%2FMeenakshi_Amman_West_Tower.jpg%2F1920px-Meenakshi_Amman_West_Tower.jpg'
    }
  ];

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Active Journeys</h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">Pick up where you left off or manage current itineraries</p>
        </div>
        <button 
          onClick={() => router.push('/trips')}
          className="text-blue-600 font-bold text-xs sm:text-sm hover:text-blue-700 flex items-center gap-1 group transition-colors"
        >
          <span>View all trips</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {displayTrips.map((trip, i) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group relative h-64 sm:h-72 rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 bg-slate-900"
            onClick={() => router.push(`/trips/${trip.id}?tab=itinerary`)}
          >
            <img 
              src={trip.image} 
              alt={trip.title}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('Ooty_lake.jpg')) {
                  target.src = FALLBACK_JOURNEY_IMG;
                }
              }}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-black/20" />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[11px] font-bold uppercase tracking-wider">
                  {trip.status}
                </span>
                <span className="flex items-center gap-1.5 text-white/90 text-xs font-semibold backdrop-blur-sm bg-black/30 px-2.5 py-1 rounded-full">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  {trip.date}
                </span>
              </div>
              
              <h4 className="text-xl sm:text-2xl font-black text-white mb-1.5 drop-shadow-md">
                {trip.title}
              </h4>
              <p className="text-slate-300 text-xs mb-4">{trip.destination}</p>
              
              <div className="flex items-center justify-between pt-3 border-t border-white/20">
                <span className="text-xs font-bold text-white flex items-center gap-1 group-hover:text-blue-300 transition-colors">
                  <span>Resume Planning</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="text-[11px] font-semibold text-white/70">
                  Interactive Itinerary & Map
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
