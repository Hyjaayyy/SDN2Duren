import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null); // admin_users row
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then((sessionResult) => {
      console.log("GET SESSION:", sessionResult);
      const session = sessionResult.data?.session;
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.email);
      else setLoading(false);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log("AUTH EVENT:", event);
        console.log("AUTH SESSION:", session);

        setUser(session?.user ?? null);
        if (session?.user) {
          await fetchProfile(session.user.email);
        } else {
          setProfile(null);
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function fetchProfile(email) {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (error) {
        console.error("AuthContext fetchProfile error:", error);
        throw error;
      }

      if (!data || !data.is_active) {
        console.warn("AuthContext unauthorized or inactive email access:", email, data);
        throw new Error('Not found or inactive');
      }

      setProfile(data);
      return data;
    } catch (err) {
      console.warn("WHITELIST FAILED");
      setProfile(null);
      // Temporarily disabled for audit
      // await supabase.auth.signOut();
      // setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }

  const isAdmin = !!profile;
  const isSuperAdmin = false;

  useEffect(() => {
    console.log("AUTH USER", user);
    console.log("AUTH PROFILE", profile);
    console.log("IS ADMIN", isAdmin);
  }, [user, profile, isAdmin]);

  return (
    <AuthContext.Provider value={{ user, profile, loading, isAdmin, isSuperAdmin, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
