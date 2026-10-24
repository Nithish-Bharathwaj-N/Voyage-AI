import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ExploreService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async getDestinations(filters: any) {
    const {
      query,
      categories,
      priceRanges,
      continents,
      seasons,
      travelStyles,
      minRating,
      durationWeeks,
      sortBy,
    } = filters;

    const where: Prisma.DestinationWhereInput = {};

    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { city: { contains: query, mode: 'insensitive' } },
        { country: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (categories && categories.length > 0) {
      where.categories = { hasSome: categories };
    }

    if (priceRanges && priceRanges.length > 0) {
      where.priceRange = { in: priceRanges };
    }

    if (continents && continents.length > 0) {
      where.continent = { in: continents };
    }

    if (seasons && seasons.length > 0) {
      where.activeSeasons = { hasSome: seasons };
    }

    if (travelStyles && travelStyles.length > 0) {
      where.travelStyle = { in: travelStyles };
    }

    if (minRating) {
      where.rating = { gte: parseFloat(minRating) };
    }

    if (durationWeeks) {
      where.durationWeeks = { lte: parseInt(durationWeeks, 10) };
    }

    let orderBy: Prisma.DestinationOrderByWithRelationInput = {};
    if (sortBy) {
      switch (sortBy) {
        case 'popular':
          orderBy = { reviewsCount: 'desc' };
          break;
        case 'rating':
          orderBy = { rating: 'desc' };
          break;
        case 'alphabetical':
          orderBy = { name: 'asc' };
          break;
        case 'newest':
          orderBy = { createdAt: 'desc' };
          break;
        case 'budget_low':
          orderBy = { priceRange: 'asc' };
          break;
        case 'value':
          orderBy = { popularityScore: 'desc' };
          break;
        default:
          orderBy = { createdAt: 'desc' };
      }
    } else {
      orderBy = { popularityScore: 'desc' };
    }

    try {
      const results = await this.prisma.destination.findMany({
        where,
        orderBy,
      });

      // Map to frontend ExploreDestination DTO interface
      return results.map(d => ({
        id: d.id,
        title: d.name,
        country: d.country,
        city: d.city || d.name,
        description: d.description,
        imageUrl: d.imageUrl || d.heroImageUrl,
        rating: d.rating,
        reviewsCount: d.reviewsCount,
        categories: d.categories,
        priceRange: d.priceRange,
        continent: d.continent,
        durationWeeks: d.durationWeeks,
        bestSeason: d.bestSeason,
        travelStyle: d.travelStyle,
        planningScore: d.planningScore,
        isFeatured: d.isFeatured,
        isTrending: d.isTrending,
        isPopular: d.isPopular,
        isHiddenGem: d.isHiddenGem,
        isWeekendEscape: d.isWeekendEscape,
      }));
    } catch (err) {
      // In dev mode when database is offline, fallback to destinations-index.json
      if (!this.prisma.isConnected) {
        try {
          const fs = await import('fs');
          const path = await import('path');
          const possiblePaths = [
            path.resolve(process.cwd(), '../web/public/data/destinations/destinations-index.json'),
            path.resolve(process.cwd(), 'apps/web/public/data/destinations/destinations-index.json'),
          ];
          for (const p of possiblePaths) {
            if (fs.existsSync(p)) {
              const raw = fs.readFileSync(p, 'utf-8');
              const list = JSON.parse(raw);
              return list.map((d: any) => ({
                id: d.id || d.slug,
                title: d.name,
                country: d.country,
                city: d.state || d.name,
                description: d.description,
                imageUrl: d.coverImage,
                rating: d.rating,
                reviewsCount: d.reviewCount || 100,
                categories: [d.category],
                priceRange: d.budget || 'moderate',
                continent: 'Global',
                durationWeeks: 1,
                bestSeason: d.bestSeason,
                travelStyle: 'Leisure',
                planningScore: 90,
                isFeatured: true,
                isTrending: true,
                isPopular: true,
                isHiddenGem: d.hiddenGem || false,
                isWeekendEscape: false,
              }));
            }
          }
        } catch {
          // ignore fallback read error
        }
      }
      console.error('Error fetching destinations:', err);
      throw new InternalServerErrorException('Failed to fetch destinations');
    }
  }

  async getDestinationById(id: string) {
    try {
      const d = await this.prisma.destination.findUnique({ where: { id } });
      if (!d) return null;
      return {
        id: d.id,
        title: d.name,
        country: d.country,
        city: d.city || d.name,
        description: d.description,
        imageUrl: d.imageUrl || d.heroImageUrl,
        heroImageUrl: d.heroImageUrl || d.imageUrl,
        rating: d.rating,
        reviewsCount: d.reviewsCount,
        categories: d.categories,
        priceRange: d.priceRange,
        continent: d.continent,
        durationWeeks: d.durationWeeks,
        bestSeason: d.bestSeason,
        travelStyle: d.travelStyle,
        planningScore: d.planningScore,
        latitude: d.latitude,
        longitude: d.longitude,
        highlights: [],
        bestTimeToVisit: [],
        currency: 'USD',
        language: 'English',
        timezone: 'UTC',
        visaRequirement: 'Visa on arrival for most',
      };
    } catch (err) {
      console.error('Error fetching destination by id:', err);
      throw new InternalServerErrorException('Failed to fetch destination');
    }
  }
}
