import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

const MOCK_COLLECTIONS = [
  {
    id: 'col-1',
    userId: 'demo-user-id',
    title: 'Weekend Escapes',
    isPublic: false,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
    destinations: [
      { destination: { id: 'd1', title: 'Coorg', country: 'India', imageUrl: 'https://images.unsplash.com/photo-1501786223405-6d024d7cc154?w=400' } },
      { destination: { id: 'd2', title: 'Lonavala', country: 'India', imageUrl: 'https://images.unsplash.com/photo-1477768663691-849d1b6b1d1d?w=400' } },
    ],
  },
  {
    id: 'col-2',
    userId: 'demo-user-id',
    title: 'Himalayan Adventures',
    isPublic: true,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-04-01'),
    destinations: [
      { destination: { id: 'd3', title: 'Leh', country: 'India', imageUrl: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=400' } },
      { destination: { id: 'd4', title: 'Spiti Valley', country: 'India', imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400' } },
      { destination: { id: 'd5', title: 'Manali', country: 'India', imageUrl: 'https://images.unsplash.com/photo-1597665122658-d3e6c89bef71?w=400' } },
    ],
  },
];

@Injectable()
export class CollectionsService {
  private inMemoryCollections: any[] = [...MOCK_COLLECTIONS];

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async create(userId: string, data: any) {
    if (!this.prisma.isConnected) {
      const col = {
        id: 'col-' + Math.random().toString(36).substring(2, 9),
        userId,
        title: data.title,
        isPublic: data.isPublic || false,
        createdAt: new Date(),
        updatedAt: new Date(),
        destinations: [],
      };
      this.inMemoryCollections.push(col);
      return col;
    }
    return this.prisma.collection.create({
      data: {
        userId,
        title: data.title,
        isPublic: data.isPublic || false,
      }
    });
  }

  async findAll(userId: string) {
    if (!this.prisma.isConnected) {
      return this.inMemoryCollections.filter(c => c.userId === userId);
    }
    return this.prisma.collection.findMany({
      where: { userId },
      include: {
        destinations: {
          include: { destination: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async update(id: string, userId: string, data: any) {
    if (!this.prisma.isConnected) {
      const col = this.inMemoryCollections.find(c => c.id === id && c.userId === userId);
      if (!col) throw new NotFoundException('Collection not found');
      Object.assign(col, { title: data.title ?? col.title, isPublic: data.isPublic ?? col.isPublic, updatedAt: new Date() });
      return col;
    }
    return this.prisma.collection.update({
      where: { id, userId },
      data: {
        title: data.title,
        isPublic: data.isPublic
      }
    });
  }

  async remove(id: string, userId: string) {
    if (!this.prisma.isConnected) {
      const idx = this.inMemoryCollections.findIndex(c => c.id === id && c.userId === userId);
      if (idx === -1) throw new NotFoundException('Collection not found');
      this.inMemoryCollections.splice(idx, 1);
      return { success: true };
    }
    return this.prisma.collection.delete({
      where: { id, userId }
    });
  }

  async addDestination(id: string, destinationId: string, userId: string) {
    if (!this.prisma.isConnected) {
      const col = this.inMemoryCollections.find(c => c.id === id && c.userId === userId);
      if (!col) throw new NotFoundException('Collection not found');
      col.destinations.push({ destination: { id: destinationId, title: destinationId } });
      return { collectionId: id, destinationId };
    }
    const coll = await this.prisma.collection.findFirst({ where: { id, userId }});
    if (!coll) throw new NotFoundException('Collection not found');

    return this.prisma.collectionDestination.create({
      data: {
        collectionId: id,
        destinationId
      }
    });
  }

  async removeDestination(id: string, destinationId: string, userId: string) {
    if (!this.prisma.isConnected) {
      const col = this.inMemoryCollections.find(c => c.id === id && c.userId === userId);
      if (!col) throw new NotFoundException('Collection not found');
      col.destinations = col.destinations.filter((d: any) => d.destination?.id !== destinationId);
      return { success: true };
    }
    const coll = await this.prisma.collection.findFirst({ where: { id, userId }});
    if (!coll) throw new NotFoundException();

    return this.prisma.collectionDestination.deleteMany({
      where: { collectionId: id, destinationId }
    });
  }
}
