import { createBrowserClient } from '@supabase/ssr';

const DEFAULT_MOCK_USER = {
  id: 'demo-user-id',
  email: 'demo@roamiq.app',
  user_metadata: { full_name: 'Demo Explorer', name: 'Demo Explorer' },
};

// Subscribers for mock onAuthStateChange
type AuthCallback = (event: string, session: any) => void;
const mockAuthSubscribers: Set<AuthCallback> = new Set();

function createMockSupabaseClient() {
  function getStoredUser() {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('supabase.auth.mock-user');
      if (stored) {
        try { return JSON.parse(stored); } catch { /* ignore */ }
      }
    }
    return null;
  }

  function notifySubscribers(event: string, user: any) {
    const session = user ? { user } : null;
    mockAuthSubscribers.forEach(cb => {
      try { cb(event, session); } catch { /* ignore */ }
    });
  }

  return {
    auth: {
      onAuthStateChange(callback: AuthCallback) {
        mockAuthSubscribers.add(callback);
        // ✅ Immediately notify with current session so AuthProvider gets the user on mount
        Promise.resolve().then(() => {
          const user = getStoredUser();
          callback('INITIAL_SESSION', user ? { user } : null);
        });
        return {
          data: {
            subscription: {
              unsubscribe() {
                mockAuthSubscribers.delete(callback);
              },
            },
          },
        };
      },
      async signUp({ email, password, options }: any) {
        const cleanEmail = String(email || '').trim().toLowerCase();
        const user = {
          id: 'user-' + btoa(cleanEmail).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12),
          email: cleanEmail,
          created_at: new Date().toISOString(),
          user_metadata: {
            full_name: options?.data?.full_name || cleanEmail.split('@')[0],
            name: options?.data?.full_name || cleanEmail.split('@')[0],
            ...options?.data,
          },
        };
        if (typeof window !== 'undefined') {
          localStorage.setItem('supabase.auth.mock-user', JSON.stringify(user));
          document.cookie = `sb-mock-session=${JSON.stringify(user)}; path=/`;
        }
        notifySubscribers('SIGNED_IN', user);
        return { data: { user }, error: null };
      },
      async signInWithPassword({ email }: any) {
        const cleanEmail = String(email || '').trim().toLowerCase();
        const isDemo = cleanEmail === 'demo@roamiq.app';
        const user = isDemo
          ? DEFAULT_MOCK_USER
          : {
              id: 'user-' + btoa(cleanEmail).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12),
              email: cleanEmail,
              created_at: new Date().toISOString(),
              user_metadata: {
                full_name: cleanEmail.split('@')[0],
                name: cleanEmail.split('@')[0],
              },
            };
        if (typeof window !== 'undefined') {
          localStorage.setItem('supabase.auth.mock-user', JSON.stringify(user));
          document.cookie = `sb-mock-session=${JSON.stringify(user)}; path=/`;
        }
        notifySubscribers('SIGNED_IN', user);
        return { data: { user }, error: null };
      },
      async signInWithOAuth({ provider, options }: any) {
        const user = {
          id: 'mock-oauth-id',
          email: 'oauth-user@example.com',
          user_metadata: { full_name: 'OAuth Explorer', name: 'OAuth Explorer' },
        };
        if (typeof window !== 'undefined') {
          localStorage.setItem('supabase.auth.mock-user', JSON.stringify(user));
          document.cookie = `sb-mock-session=${JSON.stringify(user)}; path=/`;
          if (options?.redirectTo) {
            window.location.href = options.redirectTo;
          }
        }
        notifySubscribers('SIGNED_IN', user);
        return { data: { user }, error: null };
      },
      async signOut() {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('supabase.auth.mock-user');
          document.cookie = 'sb-mock-session=; Max-Age=0; path=/';
        }
        notifySubscribers('SIGNED_OUT', null);
        return { error: null };
      },
      async getUser() {
        return { data: { user: getStoredUser() }, error: null };
      },
      async getSession() {
        const user = getStoredUser();
        return { data: { session: { user } }, error: null };
      },
      async resetPasswordForEmail() {
        return { data: {}, error: null };
      },
      async updateUser() {
        return { data: {}, error: null };
      },
      async exchangeCodeForSession() {
        return { data: { session: null }, error: null };
      },
    },
  } as any;
}

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !supabaseUrl || 
    !supabaseAnonKey || 
    supabaseUrl.includes('mock-url') || 
    supabaseUrl.includes('your-project.supabase.co') ||
    supabaseAnonKey === 'your-anon-key'
  ) {
    return createMockSupabaseClient();
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
