import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import {
  GraduationCap, LayoutDashboard, Newspaper, Image, BookOpen,
  Building2, MessageSquare, Settings, Users, LogOut, Menu, X,
  ChevronRight, Globe, ExternalLink, School, Activity, Award, Sparkles,
  ShieldAlert
} from 'lucide-react';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/settings', icon: Settings, label: 'Pengaturan Global' },
  { to: '/admin/logo-management', icon: Award, label: 'Kelola Logo' },
  { to: '/admin/hero-editor', icon: Sparkles, label: 'Edit Hero Section' },
  { to: '/admin/news', icon: Newspaper, label: 'Berita & Artikel' },
  { to: '/admin/gallery', icon: Image, label: 'Galeri' },
  { to: '/admin/programs', icon: BookOpen, label: 'Program Unggulan' },
  { to: '/admin/facilities', icon: Building2, label: 'Fasilitas' },
  { to: '/admin/classes', icon: School, label: 'Kelola Kelas' },
  { to: '/admin/activities', icon: Activity, label: 'Kegiatan Sekolah' },
  { to: '/admin/testimonials', icon: MessageSquare, label: 'Testimoni' },
  { to: '/admin/ppdb', icon: Globe, label: 'PPDB Settings' },
  { to: '/admin/debug-auth', icon: ShieldAlert, label: 'Debug Auth' },
];

export default function AdminLayout() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleSignOut() {
    await signOut();
    toast.success('Berhasil logout.');
    navigate('/admin/login');
  }

  const allNavItems = navItems;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-800 flex items-center gap-3">
        <div className="p-2 bg-primary-600 text-white rounded-xl flex-shrink-0">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-white font-extrabold text-sm truncate">SD Negeri</p>
          <p className="text-primary-400 text-xs font-bold truncate">Admin Panel</p>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-slate-800">
        <div className="flex items-center gap-3 px-3 py-3 bg-slate-800/60 rounded-2xl">
          <div className="h-9 w-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {profile?.full_name?.charAt(0) || profile?.email?.charAt(0) || 'A'}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate">{profile?.full_name || profile?.email}</p>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-400">
              Admin
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {allNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                  isActive
                    ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`h-4.5 w-4.5 flex-shrink-0 ${isActive ? 'text-primary-400' : 'text-slate-500 group-hover:text-slate-300'}`} style={{height:'18px',width:'18px'}} />
                  <span className="truncate">{item.label}</span>
                  {isActive && <ChevronRight className="h-3 w-3 ml-auto text-primary-400" />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-slate-800 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
        >
          <ExternalLink className="h-4 w-4 flex-shrink-0" style={{height:'18px',width:'18px'}} />
          <span>Lihat Website</span>
        </a>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" style={{height:'18px',width:'18px'}} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 flex-shrink-0 fixed top-0 left-0 h-full z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 bg-slate-900 border-r border-slate-800 flex flex-col z-50">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 sm:px-6 h-14">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="lg:hidden flex items-center gap-2">
            <div className="p-1.5 bg-primary-600 rounded-lg">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <span className="text-white font-bold text-sm">Admin Panel</span>
          </div>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xs">
              {profile?.full_name?.charAt(0) || 'A'}
            </div>
            <button
              onClick={handleSignOut}
              className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 transition-colors font-medium"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
