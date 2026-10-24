import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  private connected = false;

  get isConnected(): boolean {
    return this.connected;
  }

  async onModuleInit() {
    // In development without a real DATABASE_URL, we skip the crash and log a warning.
    // Each individual query will fail gracefully rather than the whole app crashing.
    const retries = 3;
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        await this.$connect();
        this.connected = true;
        this.logger.log('Successfully connected to database.');
        return;
      } catch (err) {
        this.logger.warn(
          `[Attempt ${attempt}/${retries}] Database connection failed: ${err instanceof Error ? err.message : String(err)}`
        );
        if (attempt < retries) {
          await new Promise(res => setTimeout(res, 2000));
        }
      }
    }
    this.logger.warn(
      '⚠️  Running WITHOUT database connection. All DB-dependent endpoints will return 503. ' +
      'Set DATABASE_URL in apps/api/.env to enable full functionality.'
    );
  }

  async onModuleDestroy() {
    if (this.connected) {
      await this.$disconnect();
    }
  }
}
