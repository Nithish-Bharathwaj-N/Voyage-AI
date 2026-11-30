import { Injectable, Inject } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class GroupsService {
  private fallbackGroups: any[] = [
    {
      id: 'grp_tn_nilgiris',
      name: 'Nilgiris & Ooty Roadtrip Crew',
      destination: 'Ooty & Coonoor, Tamil Nadu',
      startDate: '2026-12-10',
      endDate: '2026-12-14',
      description: 'Tea estates, Nilgiri Mountain Railway toy train & Doddabetta sunrise.',
      members: [
        { id: 'u1', name: 'Arun Kumar', email: 'arun@roamiq.ai', role: 'organizer', isCurrentUser: true },
        { id: 'u2', name: 'Priya Dharshini', email: 'priya@roamiq.ai', role: 'member', isCurrentUser: false },
      ],
    },
  ];

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async findAll() {
    try {
      const dbGroups = await this.prisma.travelGroup.findMany({
        include: {
          members: true,
          messages: true,
          expenses: true,
          polls: { include: { options: true } },
          packing: true,
        },
        orderBy: { createdAt: 'desc' },
      });
      if (dbGroups.length > 0) return dbGroups;
    } catch {
      // Fallback when DB tables aren't pushed yet
    }
    return this.fallbackGroups;
  }

  async create(body: { name: string; destination: string; startDate: string; endDate: string; description?: string }) {
    try {
      return await this.prisma.travelGroup.create({
        data: {
          name: body.name,
          destination: body.destination,
          startDate: body.startDate,
          endDate: body.endDate,
          description: body.description,
        },
        include: { members: true },
      });
    } catch {
      const created = {
        id: `grp_${Date.now()}`,
        ...body,
        members: [],
        createdAt: new Date().toISOString(),
      };
      this.fallbackGroups.unshift(created);
      return created;
    }
  }

  async addMessage(groupId: string, body: { senderId: string; senderName: string; text: string }) {
    try {
      return await this.prisma.groupMessage.create({
        data: { groupId, ...body },
      });
    } catch {
      return { id: `msg_${Date.now()}`, groupId, ...body, createdAt: new Date().toISOString() };
    }
  }

  async addExpense(groupId: string, body: any) {
    try {
      return await this.prisma.groupExpense.create({
        data: { groupId, ...body },
      });
    } catch {
      return { id: `exp_${Date.now()}`, groupId, ...body, createdAt: new Date().toISOString() };
    }
  }
}
