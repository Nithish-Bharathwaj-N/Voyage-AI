import { Injectable, Logger } from '@nestjs/common';

export interface SpotPlace {
  xid: string;
  name: string;
  image: string | null;
  description: string;
  kinds: string[];
  rate: number | string;
  address: string;
  wikipedia?: string;
  otmUrl?: string;
  point?: { lat: number; lon: number };
}

interface CacheEntry {
  timestamp: number;
  data: SpotPlace[];
}

@Injectable()
export class OpenTripService {
  private readonly logger = new Logger(OpenTripService.name);
  private readonly apiKey = process.env.OPENTRIPMAP_API_KEY;
  // 24 hour in-memory cache to preserve the 1,000 requests/day quota
  private readonly cache = new Map<string, CacheEntry>();
  private readonly CACHE_TTL_MS = 24 * 60 * 60 * 1000;

  async getSpotsForDestination(destination: string, limit = 6, refresh = false): Promise<SpotPlace[]> {
    if (!destination) return [];

    const cacheKey = destination.trim().toLowerCase();
    const cached = this.cache.get(cacheKey);
    if (!refresh && cached && Date.now() - cached.timestamp < this.CACHE_TTL_MS) {
      this.logger.log(`Serving ${cached.data.length} cached spots for "${destination}"`);
      return cached.data;
    }

    if (!this.apiKey) {
      this.logger.warn('OPENTRIPMAP_API_KEY is not configured in backend .env');
      return [];
    }

    try {
      this.logger.log(`Fetching OpenTripMap geoname for "${destination}"`);
      const geoUrl = `https://api.opentripmap.com/0.1/en/places/geoname?name=${encodeURIComponent(destination)}&apikey=${this.apiKey}`;
      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) {
        throw new Error(`Geoname request failed with status ${geoRes.status}`);
      }
      const geo = await geoRes.json();

      if (!geo || !geo.lat || !geo.lon || geo.status !== 'OK') {
        this.logger.warn(`Could not resolve coordinates for "${destination}"`);
        return [];
      }

      // Query places around coordinates
      const radiusUrl = `https://api.opentripmap.com/0.1/en/places/radius?radius=25000&lon=${geo.lon}&lat=${geo.lat}&kinds=interesting_places,historic,cultural,natural,architecture,museums&rate=2&format=json&limit=16&apikey=${this.apiKey}`;
      const radiusRes = await fetch(radiusUrl);
      if (!radiusRes.ok) {
        throw new Error(`Radius request failed with status ${radiusRes.status}`);
      }
      const rawPlaces = await radiusRes.json();

      if (!Array.isArray(rawPlaces) || rawPlaces.length === 0) {
        this.logger.warn(`No radius places found for "${destination}"`);
        return [];
      }

      // Filter places that have names and valid xids
      const validPlaces = rawPlaces.filter(p => p.name && p.xid && p.name.trim().length > 1);

      // Fetch details & images for top candidates in parallel
      const detailPromises = validPlaces.slice(0, 10).map(async (p): Promise<SpotPlace | null> => {
        try {
          const detailUrl = `https://api.opentripmap.com/0.1/en/places/xid/${p.xid}?apikey=${this.apiKey}`;
          const detailRes = await fetch(detailUrl);
          if (!detailRes.ok) return null;
          const d = await detailRes.json();

          const rawImage = d.preview?.source || d.image || null;
          let image: string | null = null;
          if (rawImage) {
            let cleanUrl = rawImage;
            if (rawImage.includes('/wikipedia/commons/thumb/')) {
              const parts = rawImage.split('/wikipedia/commons/thumb/')[1];
              const segments = parts.split('/');
              if (segments.length >= 3) {
                cleanUrl = `https://upload.wikimedia.org/wikipedia/commons/${segments[0]}/${segments[1]}/${segments[2]}`;
              }
            }
            image = `/api/v1/explore/image-proxy?url=${encodeURIComponent(cleanUrl)}`;
          }

          const description = d.wikipedia_extracts?.text || (d.kinds ? `Category: ${d.kinds.replace(/_/g, ' ')}` : '');
          const address = [d.address?.neighbourhood, d.address?.suburb, d.address?.city || d.address?.state].filter(Boolean).join(', ') || destination;

          return {
            xid: p.xid,
            name: d.name || p.name,
            image,
            description,
            kinds: d.kinds ? d.kinds.split(',').slice(0, 4) : [],
            rate: d.rate || p.rate || 3,
            address,
            wikipedia: d.wikipedia,
            otmUrl: d.otm,
            point: d.point || p.point,
          };
        } catch (e) {
          return null;
        }
      });

      const resolved = (await Promise.all(detailPromises)).filter((s): s is SpotPlace => s !== null);

      // Prioritize spots that have authentic images
      resolved.sort((a, b) => {
        if (a.image && !b.image) return -1;
        if (!a.image && b.image) return 1;
        return 0;
      });

      const finalSpots = resolved.slice(0, limit);

      // Save to cache
      if (finalSpots.length > 0) {
        this.cache.set(cacheKey, {
          timestamp: Date.now(),
          data: finalSpots,
        });
      }

      this.logger.log(`Fetched and cached ${finalSpots.length} authentic spots for "${destination}"`);
      return finalSpots;
    } catch (err: any) {
      this.logger.error(`Error querying OpenTripMap for "${destination}": ${err?.message || err}`);
      return [];
    }
  }
}
