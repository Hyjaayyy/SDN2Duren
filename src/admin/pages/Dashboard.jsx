import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import StatsCard from '../components/StatsCard';
import { Newspaper, Image, BookOpen, Building2, MessageSquare, Users, ArrowRight, Clock, School, Activity } from 'lucide-react';

function formatDate(d) {
  try { return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); }
  catch { return d; }
}

export default function Dashboard() {
  const [counts, setCounts] = useState({ news: 0, gallery: 0, programs: 0, facilities: 0, testimonials: 0, classes: 0, activities: 0 });
  const [recentNews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const [n, g, p, f, t, cl, ac, rn] = await Promise.all([
          supabase.from('news').select('*', { count: 'exact', head: true }),
          supabase.from('gallery').select('*', { count: 'exact', head: true }),
          supabase.from('programs').select('*', { count: 'exact', head: true }),
          supabase.from('facilities').select('*', { count: 'exact', head: true }),
          supabase.from('testimonials').select('*', { count: 'exact', head: true }),
          supabase.from('classes').select('*', { count: 'exact', head: true }),
          supabase.from('activities').select('*', { count: 'exact', head: true }),
          supabase.from('news').select('id, title, published_at, is_published').order('created_at', { ascending: false }).limit(5),
        ]);
        setCounts({
          news: n.count || 0,
          gallery: g.count || 0,
          programs: p.count || 0,
          facilities: f.count || 0,
          testimonials: t.count || 0,
          classes: cl.count || 0,
          activities: ac.count || 0
        });
        setRecentNews(rn.data || []);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    }
    fetch();
  }, []);

  const cards = [
    { label: 'Berita & Artikel', value: counts.news, icon: Newspaper, color: 'primary', to: '/admin/news' },
    { label: 'Galeri Kegiatan', value: counts.gallery, icon: Image, color: 'violet', to: '/admin/gallery' },
    { label: 'Program Unggulan', value: counts.programs, icon: BookOpen, color: 'amber', to: '/admin/programs' },
    { label: 'Fasilitas', value: counts.facilities, icon: Building2, color: 'emerald', to: '/admin/facilities' },
    { label: 'Kelas', value: counts.classes, icon: School, color: 'indigo', to: '/admin/classes' },
    { label: 'Kegiatan Sekolah', value: counts.activities, icon: Activity, color: 'cyan', to: '/admin/activities' },
    { label: 'Testimoni', value: counts.testimonials, icon: MessageSquare, color: 'rose', to: '/admin/testimonials' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Ringkasan konten website SD Negeri 2 Duren</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 animate-pulse h-28" />
          ))
          : cards.map((c) => (
            <Link key={c.to} to={c.to} className="block hover:scale-[1.02] transition-transform duration-200">
              <StatsCard label={c.label} value={c.value} icon={c.icon} color={c.color} />
            </Link>
          ))
        }
      </div>

      {/* Recent News */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-primary-400" />
            <h2 className="font-bold text-white text-sm">Berita Terbaru</h2>
          </div>
          <Link to="/admin/news" className="flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 font-semibold transition-colors">
            Kelola Semua <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="divide-y divide-slate-800">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="px-6 py-4 flex items-center gap-4 animate-pulse">
                <div className="h-4 bg-slate-800 rounded-full flex-1" />
                <div className="h-4 bg-slate-800 rounded-full w-24" />
              </div>
            ))
            : recentNews.length === 0 ? (
              <div className="px-6 py-8 text-center text-slate-500 text-sm">
                Belum ada berita. <Link to="/admin/news" className="text-primary-400 hover:underline">Buat sekarang →</Link>
              </div>
            ) : recentNews.map((item) => (
              <div key={item.id} className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`flex-shrink-0 inline-flex h-2 w-2 rounded-full ${item.is_published ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                  <p className="text-sm text-slate-300 truncate">{item.title}</p>
                </div>
                <p className="text-xs text-slate-500 flex-shrink-0">{formatDate(item.published_at)}</p>
              </div>
            ))
          }
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/admin/news', label: 'Tambah Berita', icon: Newspaper },
          { to: '/admin/gallery', label: 'Upload Galeri', icon: Image },
          { to: '/admin/settings', label: 'Pengaturan Global', icon: Users },
        ].map((a) => {
          const Icon = a.icon;
          return (
            <Link key={a.to} to={a.to}
              className="flex items-center gap-3 px-5 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-primary-500/30 rounded-2xl text-sm font-semibold text-slate-300 hover:text-white transition-all group">
              <div className="p-2 bg-primary-600/10 text-primary-400 rounded-xl group-hover:bg-primary-600/20 transition-colors">
                <Icon className="h-4 w-4" />
              </div>
              {a.label}
              <ArrowRight className="h-4 w-4 ml-auto text-slate-600 group-hover:text-primary-400 transition-colors" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
