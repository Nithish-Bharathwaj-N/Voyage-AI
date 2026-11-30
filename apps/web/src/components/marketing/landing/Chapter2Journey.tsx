'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

const DESTINATIONS = [
  { name: 'LEH', subtitle: 'The Cold Desert', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F60%2FPangong_Tso_Ladakh.jpg%2F1600px-Pangong_Tso_Ladakh.jpg' },
  { name: 'KASHMIR', subtitle: 'Paradise on Earth', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F2a%2FDal_Lake_Hazratbal_Srinagar.jpg%2F1600px-Dal_Lake_Hazratbal_Srinagar.jpg' },
  { name: 'JAIPUR', subtitle: 'The Pink City', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F41%2FEast_facade_Hawa_Mahal_Jaipur_from_ground_level_%2528July_2022%2529_-_img_01.jpg%2F1600px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%2528July_2022%2529_-_img_01.jpg' },
  { name: 'VARANASI', subtitle: 'The Spiritual Capital', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F0%2F04%2FAhilya_Ghat_by_the_Ganges%2C_Varanasi.jpg%2F1600px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg' },
  { name: 'GOA', subtitle: 'The Pearl of the Orient', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ffc%2FPalolem_beach_goa.jpg%2F1600px-Palolem_beach_goa.jpg' },
  { name: 'KERALA', subtitle: 'God\'s Own Country', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F27%2FHouseboats_at_Alleppey.jpg%2F1600px-Houseboats_at_Alleppey.jpg' },
  { name: 'ANDAMAN', subtitle: 'The Emerald Islands', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F8%2F89%2FRadhanagar_Beach%2C_Havelock_Island.jpg%2F1600px-Radhanagar_Beach%2C_Havelock_Island.jpg' }
];

export function Chapter2Journey() {
  return (
    <>
      {DESTINATIONS.map((dest, index) => (
        <section 
          key={dest.name} 
          className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
        >
          {/* Background Image with slight parallax scale on scroll */}
          <motion.div 
            className="absolute inset-0 z-0"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={dest.image} 
              alt={dest.name} 
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Foreground Text */}
          <div className="relative z-20 w-full max-w-7xl px-6 md:px-12 mx-auto flex flex-col justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              <h2 className="text-white font-display font-black text-6xl md:text-9xl tracking-tight leading-none mb-2 drop-shadow-2xl">
                {dest.name}
              </h2>
              <p className="text-white/80 text-2xl md:text-4xl font-light italic font-serif drop-shadow-md">
                {dest.subtitle}
              </p>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}
