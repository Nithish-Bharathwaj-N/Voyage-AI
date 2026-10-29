'use client';

import { createContext, useContext, useEffect, useState, useRef, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/client';
import { useRouter, usePathname } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  session: null, 
  isLoading: true,
  signOut: async () => {} 
});

export const useAuth = () => useContext(AuthContext);

const PROTECTED_ROUTES = ['/dashboard', '/trips', '/planner', '/collections', '/settings', '/assistant', '/profile'];
const AUTH_ROUTES = ['/login', '/signup', '/forgot-password', '/reset-password'];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ FIX: Create the client ONCE using a ref — not on every render.
  // createClient() previously ran on every render, making supabase.auth a new
  // object reference each time, which caused useEffect([supabase.auth]) to fire
  // on every render → setState → re-render → infinite loop → "Page Unresponsive".
  const supabaseRef = useRef(createClient());
  const supabase = supabaseRef.current;

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let mounted = true;
    
    const initializeAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          setIsLoading(false);
        }
      } catch {
        if (mounted) setIsLoading(false);
      }
    };

    initializeAuth();

    // ✅ FIX: Empty dependency array [] — runs once only. The supabase client is
    // stable via useRef so we don't need it in deps. Previously [supabase.auth]
    // was an unstable reference that re-triggered this effect every render.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: import('@supabase/supabase-js').AuthChangeEvent, session: Session | null) => {
        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          setIsLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // ← stable: runs once on mount only

  useEffect(() => {
    if (isLoading) return;
    
    const isProtectedRoute = PROTECTED_ROUTES.some(route => pathname?.startsWith(route));
    const isAuthRoute = AUTH_ROUTES.some(route => pathname?.startsWith(route));

    if (!user && isProtectedRoute) {
      router.push('/login');
    } else if (user && isAuthRoute) {
      router.push('/dashboard');
    }
  }, [user, isLoading, pathname, router]);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, session, isLoading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
