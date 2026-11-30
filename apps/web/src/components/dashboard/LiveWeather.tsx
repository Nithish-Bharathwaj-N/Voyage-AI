'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, CloudRain, Wind, Cloud, RefreshCw, Radio } from 'lucide-react';
import Link from 'next/link';

interface HubWeather {
  city: string;
  slug: string;
  lat: number;
  lng: number;
  temp: string;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: React.ElementType;
  iconEmoji: string;
}

const DEFAULT_HUBS: HubWeather[] = [
  { city: 'Leh (Ladakh)', slug: 'leh-ladakh', lat: 34.1526, lng: 77.5771, temp: '4°C', condition: 'Crisp Himalayan Air', humidity: 35, windSpeed: 11, icon: Wind, iconEmoji: '🏔️' },
  { city: 'Ooty (Tamil Nadu)', slug: 'ooty', lat: 11.4102, lng: 76.6950, temp: '16°C', condition: 'Misty & Cool', humidity: 82, windSpeed: 6, icon: CloudRain, iconEmoji: '🌧️' },
  { city: 'Munnar (Kerala)', slug: 'munnar', lat: 10.0889, lng: 77.0595, temp: '18°C', condition: 'Tea Hill Breeze', humidity: 79, windSpeed: 7, icon: Cloud, iconEmoji: '⛅' },
  { city: 'Jaipur (Rajasthan)', slug: 'jaipur', lat: 26.9124, lng: 75.7873, temp: '27°C', condition: 'Clear & Sunny', humidity: 38, windSpeed: 9, icon: Sun, iconEmoji: '☀️' },
  { city: 'Shillong (Meghalaya)', slug: 'shillong-cherrapunji', lat: 25.5788, lng: 91.8933, temp: '17°C', condition: 'Cloudy & Fresh', humidity: 80, windSpeed: 8, icon: Cloud, iconEmoji: '☁️' },
  { city: 'Goa (Konkan Coast)', slug: 'goa', lat: 15.2993, lng: 74.1240, temp: '29°C', condition: 'Coastal Sunshine', humidity: 72, windSpeed: 12, icon: Sun, iconEmoji: '🌊' },
];

const WEATHER_CODE_MAP: Record<number, { text: string; icon: React.ElementType; emoji: string }> = {
  0: { text: 'Clear Sky', icon: Sun, emoji: '☀️' },
  1: { text: 'Mainly Clear', icon: Sun, emoji: '🌤️' },
  2: { text: 'Partly Cloudy', icon: Cloud, emoji: '⛅' },
  3: { text: 'Overcast', icon: Cloud, emoji: '☁️' },
  45: { text: 'Foggy & Misty', icon: Cloud, emoji: '🌫️' },
  48: { text: 'Dense Fog', icon: Cloud, emoji: '🌫️' },
  51: { text: 'Light Drizzle', icon: CloudRain, emoji: '🌦️' },
  53: { text: 'Moderate Drizzle', icon: CloudRain, emoji: '🌦️' },
  55: { text: 'Dense Drizzle', icon: CloudRain, emoji: '🌧️' },
  61: { text: 'Slight Rain', icon: CloudRain, emoji: '🌧️' },
  63: { text: 'Moderate Rain', icon: CloudRain, emoji: '🌧️' },
  65: { text: 'Heavy Rain', icon: CloudRain, emoji: '⛈️' },
  80: { text: 'Rain Showers', icon: CloudRain, emoji: '🌦️' },
  81: { text: 'Heavy Showers', icon: CloudRain, emoji: '🌧️' },
  82: { text: 'Violent Showers', icon: CloudRain, emoji: '⛈️' },
  95: { text: 'Thunderstorm', icon: CloudRain, emoji: '⚡' },
};

export function LiveWeather() {
  const [hubs, setHubs] = useState<HubWeather[]>(DEFAULT_HUBS);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchLiveWeather = () => {
    setIsLoading(true);
    const lats = DEFAULT_HUBS.map(h => h.lat).join(',');
    const lngs = DEFAULT_HUBS.map(h => h.lng).join(',');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`;

    fetch(url)
      .then(res => res.json())
      .then((data: any) => {
        if (Array.isArray(data)) {
          const updated = DEFAULT_HUBS.map((hub, idx) => {
            const current = data[idx]?.current;
            if (!current) return hub;

            const code = current.weather_code ?? 0;
            const mapped = WEATHER_CODE_MAP[code] || { text: 'Pleasant', icon: Sun, emoji: '☀️' };
            const tempRounded = Math.round(current.temperature_2m);

            return {
              ...hub,
              temp: `${tempRounded}°C`,
              condition: mapped.text,
              humidity: current.relative_humidity_2m ?? hub.humidity,
              windSpeed: Math.round(current.wind_speed_10m ?? hub.windSpeed),
              icon: mapped.icon,
              iconEmoji: mapped.emoji,
            };
          });
          setHubs(updated);
          setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }
      })
      .catch((err) => {
        console.warn('Weather fetch error:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchLiveWeather();
  }, []);

  return (
    <section className="spatial-card rounded-3xl p-6 relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-black text-[#0A1428] tracking-tight">Live Weather</h3>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Sync
            </span>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Real-time conditions via Open-Meteo {lastUpdated && `• Updated ${lastUpdated}`}
          </p>
        </div>

        <button
          onClick={fetchLiveWeather}
          disabled={isLoading}
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors disabled:opacity-50"
          title="Refresh live weather"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-indigo-600' : ''}`} />
        </button>
      </div>

      <div className="space-y-3">
        {hubs.map((weather, i) => {
          const Icon = weather.icon;
          return (
            <motion.div
              key={weather.city}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              <Link
                href={`/explore?dest=${weather.slug}`}
                className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50/80 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
                    <span className="text-xl">{weather.iconEmoji}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
                      {weather.city}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{weather.condition}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>{weather.humidity}% Humidity</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>{weather.windSpeed} km/h wind</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {weather.temp}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 group-hover:text-indigo-500">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
