import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';
import { GraduationCap, Mail, Lock, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { signIn, user, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin/dashboard';

  // If already logged in, redirect
  useEffect(() => {
    if (user && profile) navigate(from, { replace: true });
  }, [user, profile, navigate, from]);

  // Show error from redirect state (e.g., inactive account)
  useEffect(() => {
    if (location.state?.error) setError(location.state.error);
  }, [location.state]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    console.log("LOGIN EMAIL:", email);
    try {
      const result = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log("LOGIN RESULT:", result);
      console.log("LOGIN ERROR:", result.error);
      console.log("LOGIN USER:", result.data?.user);
      console.log("LOGIN SESSION:", result.data?.session);

      if (result.error) {
        throw result.error;
      }

      if (!result.data?.user) {
        throw new Error('Gagal memproses masuk.');
      }

      const sessionEmail = result.data.user.email;
      console.log("CHECKING WHITELIST:", sessionEmail);
      const whitelist = await supabase
        .from("admin_users")
        .select("*")
        .eq("email", sessionEmail)
        .single();

      console.log("WHITELIST RESULT:", whitelist);

      if (whitelist.error) {
        console.warn("WHITELIST FAILED");
        if (whitelist.error.code === 'PGRST116') {
          throw new Error('Email Anda tidak terdaftar sebagai admin.');
        }
        throw whitelist.error;
      }

      const admin = whitelist.data;
      if (!admin) {
        console.warn("WHITELIST FAILED");
        throw new Error('Email Anda tidak terdaftar sebagai admin.');
      }

      if (!admin.is_active) {
        console.warn("WHITELIST FAILED");
        throw new Error('Akun admin Anda dinonaktifkan.');
      }

      toast.success('Login berhasil! Selamat datang.');
    } catch (err) {
      console.log("LOGIN ERROR", err);
      const msg = err.message?.includes('Invalid login credentials')
        ? 'Email atau password salah. Silakan coba lagi.'
        : err.message || 'Login gagal. Silakan coba lagi.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="p-4 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl shadow-lg shadow-primary-500/20 mb-4">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Admin Panel</h1>
            <p className="text-slate-400 text-sm mt-1">SD Negeri 2 Duren</p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-6 flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-2xl px-4 py-3 text-sm">
              <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="admin-email">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="admin@sdnegeri.sch.id"
                  className="w-full bg-slate-800/60 border border-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-white placeholder-slate-500 rounded-xl pl-10 pr-4 py-3 text-sm outline-none transition-all duration-200"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="admin-password">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-slate-800/60 border border-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-white placeholder-slate-500 rounded-xl pl-10 pr-11 py-3 text-sm outline-none transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold rounded-xl py-3.5 text-sm transition-all duration-200 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  <span>Masuk...</span>
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>Masuk ke Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Back to site */}
          <div className="mt-8 pt-6 border-t border-slate-800 text-center">
            <a href="/" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              ← Kembali ke Website Sekolah
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
