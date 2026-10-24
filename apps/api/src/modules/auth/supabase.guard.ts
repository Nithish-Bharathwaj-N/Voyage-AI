import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, Logger } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import WebSocket from 'ws';

const DEMO_USER = {
  userId: 'demo-user-id',
  email: 'demo@voyageai.com',
  role: 'authenticated',
};

@Injectable()
export class SupabaseGuard implements CanActivate {
  private supabase;
  private readonly logger = new Logger(SupabaseGuard.name);
  private readonly isMockMode: boolean;

  constructor() {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock.supabase.co';
    const key = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-key';

    // Detect mock/dev mode: if URL is a placeholder or missing
    const isPlaceholder = !url || url.includes('mock.supabase.co') || url.includes('your-project.supabase.co') || !key || key.includes('mock');
    this.isMockMode = isPlaceholder || (!process.env.SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL);

    // Safeguard: In production, NEVER bypass authorization
    if (process.env.NODE_ENV === 'production' && this.isMockMode) {
      this.logger.error('FATAL: Production mode requires valid SUPABASE_URL and SUPABASE_ANON_KEY.');
    } else if (this.isMockMode) {
      this.logger.warn('⚠️  SUPABASE_URL not configured. Running in DEV MODE — requests treated as demo user.');
    }

    this.supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      realtime: { transport: WebSocket as any }
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // DEV bypass: isolated to non-production environments only
    if (process.env.NODE_ENV !== 'production' && (this.isMockMode || process.env.NODE_ENV === 'development')) {
      request.user = DEMO_USER;
      return true;
    }

    const authHeader = request.headers.authorization;
    if (!authHeader) throw new UnauthorizedException('No authorization header');

    const token = authHeader.split(' ')[1];
    if (!token) throw new UnauthorizedException('No token provided');

    const { data: { user }, error } = await this.supabase.auth.getUser(token);

    if (error || !user) {
      throw new UnauthorizedException('Invalid Supabase token');
    }

    request.user = { userId: user.id, email: user.email, role: user.role };
    return true;
  }
}

