import { Controller, Get, Post, Body, Param, Inject } from '@nestjs/common';
import { GroupsService } from './groups.service';

@Controller('groups')
export class GroupsController {
  constructor(@Inject(GroupsService) private readonly groupsService: GroupsService) {}

  @Get()
  findAll() {
    return this.groupsService.findAll();
  }

  @Post()
  create(@Body() body: { name: string; destination: string; startDate: string; endDate: string; description?: string }) {
    return this.groupsService.create(body);
  }

  @Post(':id/messages')
  addMessage(@Param('id') id: string, @Body() body: { senderId: string; senderName: string; text: string }) {
    return this.groupsService.addMessage(id, body);
  }

  @Post(':id/expenses')
  addExpense(@Param('id') id: string, @Body() body: any) {
    return this.groupsService.addExpense(id, body);
  }
}
