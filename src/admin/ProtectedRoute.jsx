import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, profile, loading, isAdmin } = useAuth();
  const location = useLocation();
  const admin = profile;

  console.log({
    loading,
    user,
    admin,
    pathname: location.pathname,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm font-medium">Memeriksa autentikasi...</p>
        </div>
      </div>
    );
  }

  // Not logged in → go to login
  if (!user || !profile) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Inactive account
  if (!profile.is_active) {
    return <Navigate to="/admin/login" state={{ error: 'Akun Anda tidak aktif.' }} replace />;
  }

  // First login enforcement: if must_change_password is true, force redirect to change-password
  if (user.user_metadata?.must_change_password && location.pathname !== '/admin/change-password') {
    return <Navigate to="/admin/change-password" replace />;
  }

  return children;
}
