'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { useCollectionStore } from '@/store';
import { useRouter } from 'next/navigation';

import { COLLECTIONS } from './dashboard-data';

interface DashboardCollectionsProps {
  collections?: any[];
}

const FALLBACK_COL_IMG = '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg';

export function DashboardCollections({ collections = [] }: DashboardCollectionsProps) {
  const router = useRouter();
  
  // Use verified Tamil Nadu collections fallback if none returned from API
  const displayCollections = collections.length > 0 ? collections : COLLECTIONS;

  return (
    <section>
      <div className="mb-8">
        <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Curated Collections</h3>
        <p className="text-slate-500">Explore India destinations by cultural, heritage, and scenic themes</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {displayCollections.map((col, i) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group relative h-44 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all"
            onClick={() => router.push(`/explore?q=${encodeURIComponent(col.title)}`)}
          >
            <img 
              src={col.coverImage || col.image} 
              alt={col.title}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('Ooty_lake.jpg')) {
                  target.src = FALLBACK_COL_IMG;
                }
              }}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 group-hover:via-black/20 transition-colors duration-300" />
            <div className="absolute inset-0 p-3 flex items-end justify-center text-center">
              <h4 className="text-white font-bold text-sm drop-shadow-md tracking-wide leading-snug">{col.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
