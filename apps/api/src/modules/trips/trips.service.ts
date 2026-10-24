import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TripsService {
  private inMemoryTrips: Map<string, any> = new Map();

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  private buildInitialDayPlans(destination: string, startDate: Date, endDate: Date) {
    const diffTime = Math.max(86400000, Math.abs(endDate.getTime() - startDate.getTime()));
    const diffDays = Math.max(1, Math.min(14, Math.ceil(diffTime / (1000 * 60 * 60 * 24))));
    const plans: any[] = [];

    for (let i = 0; i < diffDays; i++) {
      const curDate = new Date(startDate.getTime() + i * 86400000);
      const dayId = `dp_${Math.random().toString(36).substring(2, 9)}`;
      
      const activities = [
        {
          id: `act_${dayId}_1`,
          dayPlanId: dayId,
          title: i === 0 ? `Arrival & Check-in in ${destination}` : `Morning Highlights of ${destination}`,
          type: i === 0 ? 'hotel' : 'activity',
          startTime: '09:30',
          endTime: '11:30',
          location: `${destination} Central`,
          notes: 'Keep booking confirmation accessible.',
          priority: 'high',
          status: 'planned',
          costMin: i === 0 ? 80 : 25,
          costMax: i === 0 ? 150 : 45,
          currency: 'USD',
        },
        {
          id: `act_${dayId}_2`,
          dayPlanId: dayId,
          title: 'Regional Specialty Lunch',
          type: 'restaurant',
          startTime: '13:00',
          endTime: '14:30',
          location: `${destination} Historic Center`,
          notes: 'Recommended local dining.',
          priority: 'medium',
          status: 'planned',
          costMin: 15,
          costMax: 35,
          currency: 'USD',
        },
        {
          id: `act_${dayId}_3`,
          dayPlanId: dayId,
          title: `Iconic Landmark & Walking Tour`,
          type: 'activity',
          startTime: '15:30',
          endTime: '18:00',
          location: `${destination} Landmark District`,
          notes: 'Great spot for scenic photography.',
          priority: 'high',
          status: 'planned',
          costMin: 20,
          costMax: 40,
          currency: 'USD',
        },
        {
          id: `act_${dayId}_4`,
          dayPlanId: dayId,
          title: 'Evening Sunset Dining',
          type: 'restaurant',
          startTime: '19:30',
          endTime: '21:30',
          location: `${destination} Promenade`,
          notes: 'Relaxing dinner with evening views.',
          priority: 'medium',
          status: 'planned',
          costMin: 30,
          costMax: 65,
          currency: 'USD',
        }
      ];

      plans.push({
        id: dayId,
        date: curDate,
        orderIndex: i + 1,
        notes: `Day ${i + 1} itinerary for ${destination}`,
        activities,
      });
    }

    return plans;
  }

  async create(data: any, userId: string) {
    const startDate = new Date(data.startDate || Date.now());
    const endDate = new Date(data.endDate || Date.now() + 3 * 86400000);
    const dayPlans = data.dayPlans && Array.isArray(data.dayPlans) && data.dayPlans.length > 0
      ? data.dayPlans
      : this.buildInitialDayPlans(data.destinationId || data.title || 'Destination', startDate, endDate);

    if (!this.prisma.isConnected) {
      const id = 'trip_' + Math.random().toString(36).substring(2, 9);
      const trip = {
        id,
        title: data.title || `Trip to ${data.destinationId || 'Destination'}`,
        destinationId: data.destinationId || 'custom-destination',
        startDate,
        endDate,
        budget: data.budget || 'MODERATE',
        travelStyle: data.travelStyle || 'DISCOVERY',
        companions: data.companions || 1,
        notes: data.notes || '',
        ownerId: userId,
        status: 'PLANNING',
        isFavorite: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        dayPlans,
        _storage: {
          durable: false,
          mode: 'in-memory',
          warning: 'Stored in volatile memory. Changes will reset if server restarts without PostgreSQL.'
        }
      };
      this.inMemoryTrips.set(id, trip);
      return trip;
    }

    const createdTrip = await this.prisma.trip.create({
      data: {
        title: data.title || `Trip to ${data.destinationId || 'Destination'}`,
        destinationId: data.destinationId || 'custom-destination',
        startDate,
        endDate,
        budget: data.budget || 'MODERATE',
        travelStyle: data.travelStyle || 'DISCOVERY',
        companions: data.companions || 1,
        notes: data.notes || '',
        ownerId: userId,
        dayPlans: {
          create: dayPlans.map((dp: any, idx: number) => ({
            date: new Date(dp.date),
            orderIndex: dp.orderIndex || idx + 1,
            notes: dp.notes || '',
            activities: {
              create: (dp.activities || []).map((act: any) => ({
                title: act.title,
                type: act.type || 'activity',
                startTime: act.startTime || '09:00',
                endTime: act.endTime || '10:00',
                location: act.location || '',
                notes: act.notes || '',
                priority: act.priority || 'medium',
                status: act.status || 'planned',
                costMin: act.costMin || 0,
                costMax: act.costMax || 0,
                currency: act.currency || 'USD',
              }))
            }
          }))
        }
      },
      include: {
        dayPlans: {
          include: { activities: true }
        }
      }
    });

    return {
      ...createdTrip,
      _storage: {
        durable: true,
        mode: 'postgresql',
      }
    };
  }

  async findAll(userId: string) {
    if (!this.prisma.isConnected) {
      const userTrips = Array.from(this.inMemoryTrips.values()).filter(t => t.ownerId === userId && !t.deletedAt);
      return userTrips.map(t => ({
        ...t,
        planningProgress: t.status === 'COMPLETED' ? 100 : t.status === 'UPCOMING' ? 80 : 40,
        travelerCount: t.companions || 1,
        isFavorite: t.isFavorite || false,
        isTemplate: false,
        isDraft: t.status === 'DRAFT' || t.status === 'PLANNING',
        isArchived: t.isArchived || false,
        isShared: false,
        durationLabel: `${t.dayPlans?.length || 3} days`,
        primaryDestination: t.destinationId,
        destinationsLabel: t.destinationId,
        coverImage: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=800',
        _storage: { durable: false, mode: 'in-memory' }
      }));
    }

    const trips = await this.prisma.trip.findMany({
      where: { ownerId: userId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { dayPlans: true }
        }
      }
    });

    return trips.map(t => {
      const diffTime = Math.abs(t.endDate.getTime() - t.startDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      return {
        ...t,
        planningProgress: t.status === 'COMPLETED' ? 100 : t.status === 'UPCOMING' ? 80 : 40,
        travelerCount: t.companions || 1,
        isFavorite: t.isFavorite || false,
        isTemplate: false,
        isDraft: t.status === 'DRAFT' || t.status === 'PLANNING',
        isArchived: t.isArchived || false,
        isShared: false,
        durationLabel: `${diffDays} days`,
        primaryDestination: t.destinationId,
        destinationsLabel: t.destinationId,
        coverImage: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=800',
        _storage: { durable: true, mode: 'postgresql' }
      };
    });
  }

  async findOne(id: string, userId: string) {
    if (!this.prisma.isConnected) {
      const trip = this.inMemoryTrips.get(id);
      if (!trip || trip.ownerId !== userId || trip.deletedAt) {
        throw new NotFoundException('Trip not found');
      }
      return {
        ...trip,
        _storage: {
          durable: false,
          mode: 'in-memory',
          warning: 'Stored in volatile memory. Changes will reset if server restarts without PostgreSQL.'
        }
      };
    }

    const trip = await this.prisma.trip.findFirst({
      where: { id, ownerId: userId, deletedAt: null },
      include: {
        dayPlans: {
          orderBy: { orderIndex: 'asc' },
          include: {
            activities: {
              orderBy: { startTime: 'asc' }
            }
          }
        }
      }
    });
    if (!trip) throw new NotFoundException('Trip not found');
    return {
      ...trip,
      _storage: { durable: true, mode: 'postgresql' }
    };
  }

  async update(id: string, userId: string, data: any) {
    if (!this.prisma.isConnected) {
      const trip = this.inMemoryTrips.get(id);
      if (!trip || trip.ownerId !== userId || trip.deletedAt) {
        throw new NotFoundException('Trip not found');
      }
      const updated = {
        ...trip,
        ...data,
        updatedAt: new Date(),
        _storage: { durable: false, mode: 'in-memory' }
      };
      this.inMemoryTrips.set(id, updated);
      return updated;
    }

    return this.prisma.trip.update({
      where: { id, ownerId: userId },
      data,
    });
  }

  async saveItinerary(id: string, userId: string, dayPlans: any[]) {
    if (!this.prisma.isConnected) {
      const trip = this.inMemoryTrips.get(id);
      if (!trip || trip.ownerId !== userId || trip.deletedAt) {
        throw new NotFoundException('Trip not found');
      }
      trip.dayPlans = dayPlans;
      trip.updatedAt = new Date();
      this.inMemoryTrips.set(id, trip);
      return { success: true, trip, _storage: { durable: false, mode: 'in-memory' } };
    }

    // In Prisma: delete existing day plans and replace
    await this.prisma.activity.deleteMany({
      where: { dayPlan: { tripId: id } }
    });
    await this.prisma.dayPlan.deleteMany({
      where: { tripId: id }
    });

    for (let i = 0; i < dayPlans.length; i++) {
      const dp = dayPlans[i];
      await this.prisma.dayPlan.create({
        data: {
          tripId: id,
          date: new Date(dp.date),
          orderIndex: dp.orderIndex || i + 1,
          notes: dp.notes || '',
          activities: {
            create: (dp.activities || []).map((act: any) => ({
              title: act.title,
              type: act.type || 'activity',
              startTime: act.startTime || '09:00',
              endTime: act.endTime || '10:00',
              location: act.location || '',
              notes: act.notes || '',
              priority: act.priority || 'medium',
              status: act.status || 'planned',
              costMin: act.costMin || 0,
              costMax: act.costMax || 0,
              currency: act.currency || 'USD',
            }))
          }
        }
      });
    }

    return this.findOne(id, userId);
  }

  async addActivity(tripId: string, dayPlanId: string, activity: any, userId: string) {
    if (!this.prisma.isConnected) {
      const trip = this.inMemoryTrips.get(tripId);
      if (!trip || trip.ownerId !== userId || trip.deletedAt) {
        throw new NotFoundException('Trip not found');
      }
      const dayPlan = (trip.dayPlans || []).find((dp: any) => dp.id === dayPlanId);
      if (!dayPlan) throw new NotFoundException('Day plan not found');
      
      const newAct = {
        id: 'act_' + Math.random().toString(36).substring(2, 9),
        dayPlanId,
        ...activity,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      dayPlan.activities = [...(dayPlan.activities || []), newAct];
      trip.updatedAt = new Date();
      this.inMemoryTrips.set(tripId, trip);
      return newAct;
    }

    return this.prisma.activity.create({
      data: {
        dayPlanId,
        title: activity.title,
        type: activity.type || 'activity',
        startTime: activity.startTime || '10:00',
        endTime: activity.endTime || '11:00',
        location: activity.location || '',
        notes: activity.notes || '',
        priority: activity.priority || 'medium',
        status: activity.status || 'planned',
        costMin: activity.costMin || 0,
        costMax: activity.costMax || 0,
        currency: activity.currency || 'USD',
      }
    });
  }

  async reorderActivities(tripId: string, dayPlanId: string, activityIds: string[], userId: string) {
    if (!this.prisma.isConnected) {
      const trip = this.inMemoryTrips.get(tripId);
      if (!trip || trip.ownerId !== userId || trip.deletedAt) {
        throw new NotFoundException('Trip not found');
      }
      const dayPlan = (trip.dayPlans || []).find((dp: any) => dp.id === dayPlanId);
      if (!dayPlan) throw new NotFoundException('Day plan not found');
      
      const activityMap = new Map((dayPlan.activities || []).map((a: any) => [a.id, a]));
      dayPlan.activities = activityIds.map(id => activityMap.get(id)).filter(Boolean);
      trip.updatedAt = new Date();
      this.inMemoryTrips.set(tripId, trip);
      return { success: true, activities: dayPlan.activities };
    }

    return { success: true };
  }

  async remove(id: string, userId: string) {
    if (!this.prisma.isConnected) {
      const trip = this.inMemoryTrips.get(id);
      if (!trip || trip.ownerId !== userId) throw new NotFoundException('Trip not found');
      trip.deletedAt = new Date();
      trip.status = 'CANCELLED';
      this.inMemoryTrips.set(id, trip);
      return { success: true };
    }
    return this.prisma.trip.update({
      where: { id, ownerId: userId },
      data: { deletedAt: new Date(), status: 'CANCELLED' },
    });
  }

  async duplicate(id: string, userId: string) {
    const existing = await this.findOne(id, userId);
    return this.create({
      ...existing,
      title: existing.title + ' (Copy)',
      destinationId: existing.destinationId,
      startDate: existing.startDate,
      endDate: existing.endDate,
      budget: existing.budget,
      travelStyle: existing.travelStyle,
      companions: existing.companions,
      notes: existing.notes,
      dayPlans: existing.dayPlans,
    }, userId);
  }

  async archive(id: string, userId: string) {
    return this.update(id, userId, { isArchived: true });
  }
}
