import { Module } from '@nestjs/common';
import { ExploreController } from './explore.controller';
import { ExploreService } from './explore.service';
import { OpenTripService } from './opentrip.service';
import { PrismaModule } from '../../common/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ExploreController],
  providers: [ExploreService, OpenTripService],
  exports: [OpenTripService],
})
export class ExploreModule {}
