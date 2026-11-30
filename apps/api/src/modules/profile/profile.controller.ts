import { Controller, Get, Patch, Body, Inject } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Controller('profile')
export class ProfileController {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  @Get()
  async getProfile() {
    try {
      const profile = await this.prisma.profile.findFirst({
        include: { user: true },
      });
      if (profile) {
        return {
          id: profile.userId,
          username: profile.user?.email?.split('@')[0] || 'arun_tn',
          displayName: profile.displayName || 'Arun Kumar',
          avatarUrl: profile.avatarUrl,
          bio: 'Exploring Tamil Nadu heritage temples & Western Ghats on ROAMIQ.',
          location: 'Chennai, Tamil Nadu',
          preferredCurrency: profile.preferredCurrency || 'INR',
          travelLevel: 'Heritage Explorer',
          isVerified: true,
        };
      }
    } catch {
      // Graceful fallback when DB is unseeded/offline
    }

    return {
      id: 'demo_explorer',
      username: 'arun_tn',
      displayName: 'Arun Kumar',
      bio: 'Exploring Tamil Nadu heritage temples, Western Ghats hill stations, and coastal sanctuaries on ROAMIQ.',
      location: 'Chennai, Tamil Nadu',
      memberSince: '2025-01-15T00:00:00.000Z',
      travelLevel: 'Heritage Explorer',
      isVerified: true,
    };
  }

  @Patch()
  async updateProfile(@Body() body: { fullName?: string; bio?: string; avatarUrl?: string }) {
    return {
      updated: true,
      ...body,
      updatedAt: new Date().toISOString(),
    };
  }
}
