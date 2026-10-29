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

const PROTECTED_ROUTES = ['/dashboard', '/trips', '/planner', '/collections', '/settings', '/assistant', '/profile', '/explore', '/stats', '/history', '/reservations', '/destinations', '/ai'];
const AUTH_ROUTES = ['/login', '/signup', '/forgot-password', '/reset-password'];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Create the Supabase client ONCE using a ref.
  // Previously createClient() ran on every render → new object → unstable useEffect dep → infinite loop.
  const supabaseRef = useRef(createClient());
  const supabase = supabaseRef.current;

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let mounted = true;

    // Set up auth state change listener FIRST so we don't miss the initial event.
    // The mock client calls the callback synchronously (via Promise.resolve) with
    // the current session, so this handles the initial auth state without a separate
    // getSession() call causing a race condition.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: any, session: any) => {
        if (!mounted) return;
        setSession(session as Session | null);
        setUser((session as any)?.user ?? null);
        setIsLoading(false);
      }
    );

    // Also call getSession() as a fallback for real Supabase (where onAuthStateChange
    // may not fire immediately). We only update state if onAuthStateChange hasn't yet.
    supabase.auth.getSession().then(({ data }: any) => {
      const session = data?.session;
      if (!mounted) return;
      // Only update if still loading (onAuthStateChange callback may have already run)
      setSession(prev => prev ?? (session as Session | null));
      setUser(prev => prev ?? ((session as any)?.user ?? null));
      setIsLoading(false);
    }).catch(() => {
      if (mounted) setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // ← runs once on mount only

  // Route guard — only fires after auth is resolved (isLoading=false)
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
