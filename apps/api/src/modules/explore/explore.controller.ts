import { Controller, Get, Query, Inject, Param } from '@nestjs/common';
import { ExploreService } from './explore.service';
import { OpenTripService } from './opentrip.service';

@Controller('explore')
export class ExploreController {
  constructor(
    @Inject(ExploreService) private readonly exploreService: ExploreService,
    @Inject(OpenTripService) private readonly openTripService: OpenTripService,
  ) {}

  @Get('places')
  async getPlaces(
    @Query('destination') destination: string,
    @Query('limit') limit?: string,
  ) {
    const numLimit = limit ? parseInt(limit, 10) : 6;
    return this.openTripService.getSpotsForDestination(destination, numLimit);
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
