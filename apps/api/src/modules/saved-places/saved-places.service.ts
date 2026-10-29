import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

const MOCK_SAVED_PLACES = [
  {
    id: 'sp-1',
    userId: 'demo-user-id',
    destinationId: 'leh-01',
    notes: 'Great for summer treks',
    createdAt: new Date('2024-01-20'),
    destination: {
      id: 'leh-01',
      title: 'Leh',
      country: 'India',
      city: 'Ladakh',
      imageUrl: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=400',
      rating: 4.9,
    },
  },
  {
    id: 'sp-2',
    userId: 'demo-user-id',
    destinationId: 'goa-01',
    notes: 'Perfect for December getaway',
    createdAt: new Date('2024-02-10'),
    destination: {
      id: 'goa-01',
      title: 'Goa',
      country: 'India',
      city: 'North Goa',
      imageUrl: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400',
      rating: 4.7,
    },
  },
];

@Injectable()
export class SavedPlacesService {
  private inMemorySaved: any[] = [...MOCK_SAVED_PLACES];

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async save(userId: string, destinationId: string, notes?: string) {
    if (!this.prisma.isConnected) {
      const existing = this.inMemorySaved.find(s => s.userId === userId && s.destinationId === destinationId);
      if (existing) {
        existing.notes = notes;
        return existing;
      }
      const entry = {
        id: 'sp-' + Math.random().toString(36).substring(2, 9),
        userId, destinationId, notes,
        createdAt: new Date(),
        destination: { id: destinationId, title: destinationId },
      };
      this.inMemorySaved.push(entry);
      return entry;
    }
    return this.prisma.savedDestination.upsert({
      where: {
        userId_destinationId: { userId, destinationId }
      },
      update: { notes },
      create: { userId, destinationId, notes }
    });
  }

  async findAll(userId: string) {
    if (!this.prisma.isConnected) {
      return this.inMemorySaved.filter(s => s.userId === userId);
    }
    return this.prisma.savedDestination.findMany({
      where: { userId },
      include: { destination: true },
      orderBy: { createdAt: 'desc' }
    });
  }

  async remove(userId: string, destinationId: string) {
    if (!this.prisma.isConnected) {
      const idx = this.inMemorySaved.findIndex(s => s.userId === userId && s.destinationId === destinationId);
      if (idx === -1) throw new NotFoundException('Saved place not found');
      this.inMemorySaved.splice(idx, 1);
      return { success: true };
    }
    return this.prisma.savedDestination.delete({
      where: {
        userId_destinationId: { userId, destinationId }
      }
    });
  }
}
