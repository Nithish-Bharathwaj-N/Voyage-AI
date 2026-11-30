'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { FESTIVALS } from './dashboard-data';
import { useRouter } from 'next/navigation';

const FALLBACK_FEST_IMG = '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fe%2Fe8%2FTiruvannamalai_Car.jpg';

export function UpcomingFestivals() {
  const router = useRouter();

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Upcoming Cultural Festivals</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold">
              2026–2027 Calendar
            </span>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">Plan your journeys around India&apos;s grand living traditions and regional celebrations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FESTIVALS.map((fest, i) => (
          <motion.div
            key={fest.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
            onClick={() => router.push(`/ai/planner?q=${encodeURIComponent(fest.name + ' ' + fest.destination)}`)}
          >
            {/* Festival Image with Date overlay */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
              <img 
                src={fest.image} 
                alt={fest.name}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('Tiruvannamalai_Car.jpg')) {
                    target.src = FALLBACK_FEST_IMG;
                  }
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md rounded-full px-3 py-1 text-slate-900 text-[11px] font-bold flex items-center gap-1.5 shadow-sm">
                <Calendar className="w-3 h-3 text-blue-600" />
                <span>{fest.dates}</span>
              </div>
            </div>
            
            {/* Festival Content */}
            <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
              <div>
                <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {fest.name}
                </h4>
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 mt-1 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span>{fest.destination}</span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {fest.description}
                </p>
              </div>
              
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>Plan Festival Itinerary</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
