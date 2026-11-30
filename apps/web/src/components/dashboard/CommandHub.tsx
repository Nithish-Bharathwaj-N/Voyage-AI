'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Users, Ticket, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { APPLE_EASE } from '@/components/motion/MotionPrimitives';

const COMMAND_TILES = [
  {
    title: 'AI Travel Planner',
    subtitle: 'Generate tailored 2–5 day itineraries with live AI reasoning',
    icon: Sparkles,
    href: '/ai/planner',
    badge: 'Smart Engine',
    bgLight: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    borderColor: 'hover:border-cyan-300/80',
    accentColor: 'group-hover:text-cyan-700',
  },
  {
    title: '69+ India Destinations',
    subtitle: 'Authentic photos, transit costs, weather & audio guides across 20+ states',
    icon: Compass,
    href: '/explore',
    badge: 'All India',
    bgLight: 'bg-slate-100',
    iconColor: 'text-[#0A1428]',
    borderColor: 'hover:border-cyan-300/80',
    accentColor: 'group-hover:text-cyan-700',
  },
  {
    title: 'Team Travel Groups',
    subtitle: 'Group chat, smart expense splitting & live polling',
    icon: Users,
    href: '/groups',
    badge: 'Collaboration',
    bgLight: 'bg-emerald-50/80',
    iconColor: 'text-emerald-600',
    borderColor: 'hover:border-emerald-200',
    accentColor: 'group-hover:text-emerald-700',
  },
  {
    title: 'Digital Boarding Passes',
    subtitle: 'Manage verified rail, resort & bus e-tickets with QR codes',
    icon: Ticket,
    href: '/reservations',
    badge: 'Live Passes',
    bgLight: 'bg-amber-50/80',
    iconColor: 'text-amber-600',
    borderColor: 'hover:border-amber-200',
    accentColor: 'group-hover:text-amber-700',
  },
];

export function CommandHub() {
  return (
    <section className="mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {COMMAND_TILES.map((tile, i) => {
          const Icon = tile.icon;
          return (
            <motion.div
              key={tile.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: APPLE_EASE }}
            >
              <Link
                href={tile.href}
                className={`group flex flex-col justify-between p-5 rounded-3xl spatial-card transition-all duration-300 h-full ${tile.borderColor} hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-2xl ${tile.bgLight} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                      <Icon className={`w-5 h-5 ${tile.iconColor}`} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {tile.badge}
                    </span>
                  </div>

                  <h3 className={`text-base font-black text-[#0A1428] tracking-tight transition-colors ${tile.accentColor}`}>
                    {tile.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {tile.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-[#0A1428] transition-colors">
                  <span>Open Module</span>
                  <ArrowUpRight className="w-4 h-4 text-cyan-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
