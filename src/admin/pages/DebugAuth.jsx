import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { ShieldAlert, RefreshCw, LogOut, Copy, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DebugAuth() {
  const { user, profile, isAdmin, loading: authLoading, signOut } = useAuth();
  
  // States
  const [sessionInfo, setSessionInfo] = useState(null);
  const [whitelistInfo, setWhitelistInfo] = useState({ status: 'Idle', data: null, error: null });
  const [checkingWhitelist, setCheckingWhitelist] = useState(false);
  const [checkingSession, setCheckingSession] = useState(false);

  // Supabase Details
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const anonKeyExists = !!import.meta.env.VITE_SUPABASE_ANON_KEY;

  // Retrieve session directly
  async function refreshSession() {
    setCheckingSession(true);
    try {
      const res = await supabase.auth.getSession();
      setSessionInfo(res);
      toast.success('Session refreshed');
    } catch (err) {
      toast.error('Failed to get session');
    } finally {
      setCheckingSession(false);
    }
  }

  // Check Whitelist directly
  async function checkWhitelist() {
    const emailToCheck = user?.email || sessionInfo?.data?.session?.user?.email;
    if (!emailToCheck) {
      setWhitelistInfo({ status: 'Fail', data: null, error: 'No active email session to check' });
      return;
    }
    
    setCheckingWhitelist(true);
    try {
      const res = await supabase
        .from('admin_users')
        .select('*')
        .eq('email', emailToCheck)
        .single();
      
      if (res.error) {
        setWhitelistInfo({ status: 'Fail', data: null, error: res.error });
      } else {
        setWhitelistInfo({ status: 'Success', data: res.data, error: null });
      }
      toast.success('Whitelist query completed');
    } catch (err) {
      setWhitelistInfo({ status: 'Fail', data: null, error: err.message });
      toast.error('Whitelist query exception');
    } finally {
      setCheckingWhitelist(false);
    }
  }

  // Test logout directly
  async function handleLogout() {
    try {
      await signOut();
      toast.success('Logged out successfully');
      setSessionInfo(null);
      setWhitelistInfo({ status: 'Idle', data: null, error: null });
    } catch (err) {
      toast.error('Logout failed');
    }
  }

  // Copy debug report
  function copyReport() {
    const report = {
      supabase: {
        url: supabaseUrl,
        anonKeyExists
      },
      session: {
        isAuthenticated: !!user,
        userId: user?.id || 'N/A',
        email: user?.email || 'N/A',
        rawSession: sessionInfo
      },
      whitelist: {
        contextProfile: profile,
        contextIsAdmin: isAdmin,
        directQuery: whitelistInfo
      },
      route: {
        loading: authLoading,
        allowed: !!(user && profile && profile.is_active)
      }
    };
    
    navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    toast.success('Debug report copied to clipboard!');
  }

  useEffect(() => {
    refreshSession();
  }, [user]);

  useEffect(() => {
    if (user?.email || sessionInfo?.data?.session?.user?.email) {
      checkWhitelist();
    }
  }, [user, sessionInfo]);

  // Route protection evaluation
  const allowed = !!(user && profile && profile.is_active);
  const redirectReason = !user 
    ? 'No session' 
    : !profile 
      ? 'Not in whitelist' 
      : !profile.is_active 
        ? 'Account inactive' 
        : 'None';

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 text-slate-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <ShieldAlert className="h-8 w-8 text-primary-500" />
            Forensic Auth Audit Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">Diagnostic panel to locate and analyze authentication pipeline failures.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={copyReport}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition duration-200 border border-slate-700"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy Debug Report
          </button>
        </div>
      </div>

      {/* Grid panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Supabase Config */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-white mb-4">Supabase Config</h2>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase tracking-wider mb-1">Active URL</span>
              <span className="font-mono text-emerald-400 text-xs break-all bg-slate-950 p-2 rounded-xl block border border-slate-850">
                {supabaseUrl || 'MISSING'}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase tracking-wider mb-1">Anon Key Status</span>
              {anonKeyExists ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <CheckCircle className="h-3 w-3" /> Available
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-rose-400 text-xs font-bold bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20">
                  <XCircle className="h-3 w-3" /> Missing
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Route Protection Status */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-white mb-4">Route Protection</h2>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 block text-xs font-semibold uppercase">Auth Loading</span>
                <span className="font-semibold text-white">{authLoading ? 'TRUE' : 'FALSE'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs font-semibold uppercase">Allowed Access</span>
                <span className={`font-bold ${allowed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {allowed ? 'YES' : 'NO'}
                </span>
              </div>
            </div>
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase mb-1">Redirect Reason</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 font-mono text-xs border border-slate-850">
                {redirectReason}
              </span>
            </div>
          </div>
        </div>

        {/* Session Status */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-white mb-4">Session Details</h2>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 block text-xs font-semibold uppercase">Authentication</span>
                <span className={`font-semibold ${user ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {user ? 'Authenticated' : 'Unauthenticated'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs font-semibold uppercase">Session Exists</span>
                <span className="font-semibold text-white">
                  {sessionInfo?.data?.session ? 'YES' : 'NO'}
                </span>
              </div>
            </div>
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase">Session Email</span>
              <span className="font-mono text-xs text-white">{user?.email || 'N/A'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase">Session User ID</span>
              <span className="font-mono text-xs text-slate-400 truncate block">{user?.id || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Whitelist Details */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
          <h2 className="text-lg font-bold text-white mb-4">Whitelist Table Verification</h2>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 block text-xs font-semibold uppercase">Query Status</span>
                <span className={`font-semibold ${
                  whitelistInfo.status === 'Success' ? 'text-emerald-400' : 
                  whitelistInfo.status === 'Fail' ? 'text-rose-400' : 'text-slate-400'
                }`}>
                  {whitelistInfo.status}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs font-semibold uppercase">Data Found</span>
                <span className="font-semibold text-white">
                  {whitelistInfo.data ? 'YES' : 'NO'}
                </span>
              </div>
            </div>
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase">Is Active (Admin Table)</span>
              <span className={`font-semibold ${whitelistInfo.data?.is_active ? 'text-emerald-400' : 'text-slate-500'}`}>
                {whitelistInfo.data ? (whitelistInfo.data.is_active ? 'TRUE' : 'FALSE') : 'N/A'}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs font-semibold uppercase">Whitelist Profile Row</span>
              <pre className="text-[11px] font-mono text-slate-400 bg-slate-950 p-2.5 rounded-xl overflow-x-auto max-h-24 border border-slate-850">
                {whitelistInfo.data ? JSON.stringify(whitelistInfo.data, null, 2) : whitelistInfo.error ? `Error: ${JSON.stringify(whitelistInfo.error)}` : 'No whitelist data query run.'}
              </pre>
            </div>
          </div>
        </div>

      </div>

      {/* Action panel */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
        <h2 className="text-lg font-bold text-white mb-4">Forensic Diagnostic Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={refreshSession}
            disabled={checkingSession}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition duration-200 border border-slate-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${checkingSession ? 'animate-spin' : ''}`} />
            Refresh Session
          </button>
          
          <button
            onClick={checkWhitelist}
            disabled={checkingWhitelist}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition duration-200 border border-slate-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${checkingWhitelist ? 'animate-spin' : ''}`} />
            Re-check Whitelist
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl text-xs font-bold transition duration-200 border border-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Test Logout
          </button>
        </div>
      </div>

    </div>
  );
}
