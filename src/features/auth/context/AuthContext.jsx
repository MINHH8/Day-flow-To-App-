import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/api/supabase/client';
import { getAuthRedirectUrl } from '@/features/auth/lib/authRedirect';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [isLoading, setIsLoading] = useState(true);
  useEffect(() => { if (!supabase) { setIsLoading(false); return undefined; } supabase.auth.getSession().then(({ data }) => { setUser(data.session?.user ?? null); setIsLoading(false); }); const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { setUser(session?.user ?? null); setIsLoading(false); }); return () => listener.subscription.unsubscribe(); }, []);
  const value = useMemo(() => ({ user, isLoading, isSupabaseConfigured,
    async signIn({ email, password }) { return supabase.auth.signInWithPassword({ email, password }); },
    async signUp({ name, email, password }) { return supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: getAuthRedirectUrl('/') } }); },
    async signInWithGoogle() { return supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: getAuthRedirectUrl('/') } }); },
    async sendPasswordReset(email) { return supabase.auth.resetPasswordForEmail(email, { redirectTo: getAuthRedirectUrl('/reset-password') }); },
    async updatePassword(password) { return supabase.auth.updateUser({ password }); }, async signOut() { return supabase.auth.signOut(); },
  }), [user, isLoading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('useAuth must be used inside AuthProvider.'); return value; }
