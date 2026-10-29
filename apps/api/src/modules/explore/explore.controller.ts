import { Controller, Get, Query, Inject, Param, Res } from '@nestjs/common';
import { ExploreService } from './explore.service';
import { OpenTripService } from './opentrip.service';
import type { Response } from 'express';

@Controller('explore')
export class ExploreController {
  constructor(
    @Inject(ExploreService) private readonly exploreService: ExploreService,
    @Inject(OpenTripService) private readonly openTripService: OpenTripService,
  ) {}

  @Get('image-proxy')
  async proxyImage(@Query('url') imageUrl: string, @Res() res: Response) {
    if (!imageUrl) {
      return res.status(400).send('Missing url');
    }
    try {
      const upstream = await fetch(imageUrl, {
        headers: {
          'User-Agent': 'RoamIQ/1.0 (travel@roamiq.app; contact@roamiq.app)',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        },
      });
      if (!upstream.ok) {
        return res.status(upstream.status).send(`Upstream status: ${upstream.status}`);
      }
      const contentType = upstream.headers.get('content-type') || 'image/jpeg';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
      const arrayBuffer = await upstream.arrayBuffer();
      return res.send(Buffer.from(arrayBuffer));
    } catch (err: any) {
      return res.status(500).send(`Proxy error: ${err?.message || err}`);
    }
  }

  @Get('places')
  async getPlaces(
    @Query('destination') destination: string,
    @Query('limit') limit?: string,
    @Query('refresh') refresh?: string,
  ) {
    const numLimit = limit ? parseInt(limit, 10) : 6;
    const shouldRefresh = refresh === 'true' || refresh === '1';
    return this.openTripService.getSpotsForDestination(destination, numLimit, shouldRefresh);
  }

  @Get('destinations')
  async getDestinations(@Query() query: any) {
    const parseArray = (val: string | string[]) => {
      if (!val) return [];
      if (Array.isArray(val)) return val;
      return val.split(',').map(v => v.trim());
    };

    const filters = {
      query: query.query,
      categories: parseArray(query.categories),
      priceRanges: parseArray(query.priceRanges),
      continents: parseArray(query.continents),
      seasons: parseArray(query.seasons),
      travelStyles: parseArray(query.travelStyles),
      minRating: query.minRating,
      durationWeeks: query.durationWeeks,
      sortBy: query.sortBy,
    };

    return this.exploreService.getDestinations(filters);
  }

  @Get('destinations/:id')
  async getDestinationById(@Param('id') id: string) {
    return this.exploreService.getDestinationById(id);
  }
}
