import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { DataProvider } from './contexts/DataContext';
import ProtectedRoute from './admin/ProtectedRoute';

// Public site components (eager)
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import AboutUs from './components/AboutUs';
import Classes from './components/Classes';
import Programs from './components/Programs';
import Facilities from './components/Facilities';
import Activities from './components/Activities';
import News from './components/News';
import Gallery from './components/Gallery';
import PPDB from './components/PPDB';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

// Admin pages (lazy loaded for code splitting)
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./admin/pages/Dashboard'));
const SettingsAdmin = lazy(() => import('./admin/pages/SettingsAdmin'));
const LogoManagementAdmin = lazy(() => import('./admin/pages/LogoManagementAdmin'));
const HeroEditorAdmin = lazy(() => import('./admin/pages/HeroEditorAdmin'));
const NewsAdmin = lazy(() => import('./admin/pages/NewsAdmin'));
const GalleryAdmin = lazy(() => import('./admin/pages/GalleryAdmin'));
const ProgramsAdmin = lazy(() => import('./admin/pages/ProgramsAdmin'));
const FacilitiesAdmin = lazy(() => import('./admin/pages/FacilitiesAdmin'));
const TestimonialsAdmin = lazy(() => import('./admin/pages/TestimonialsAdmin'));
const ClassesAdmin = lazy(() => import('./admin/pages/ClassesAdmin'));
const ActivitiesAdmin = lazy(() => import('./admin/pages/ActivitiesAdmin'));
const PPDBAdmin = lazy(() => import('./admin/pages/PPDBAdmin'));
const ChangePassword = lazy(() => import('./admin/pages/ChangePassword'));
const DebugAuth = lazy(() => import('./admin/pages/DebugAuth'));

// Full-screen loading fallback for lazy admin pages
function AdminFallback() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 text-sm font-medium">Memuat dashboard...</p>
      </div>
    </div>
  );
}

// Public landing page
function PublicSite({ lang, setLang }) {
  useEffect(() => {
    document.title = lang === 'id'
      ? 'SD Negeri 2 Duren - Cerdas, Kreatif, Berkarakter'
      : 'SD Negeri 2 Duren - Smart, Creative, Character-driven';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', lang === 'id'
        ? 'Website resmi SD Negeri 2 Duren. Membentuk generasi cerdas, kreatif, dan berkarakter.'
        : 'Official website of SD Negeri 2 Duren. Shaping smart, creative, character-driven generation.');
    }
  }, [lang]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <Stats lang={lang} />
        <AboutUs lang={lang} />
        <Classes lang={lang} />
        <Programs lang={lang} />
        <Facilities lang={lang} />
        <Activities lang={lang} />
        <News lang={lang} />
        <Gallery lang={lang} />
        <PPDB lang={lang} />
        <Testimonials lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('id');

  return (
    <BrowserRouter>
      <SettingsProvider>
        <DataProvider>
          <AuthProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#1e293b',
                  color: '#f1f5f9',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '500',
                },
                success: { iconTheme: { primary: '#0ea5e9', secondary: '#fff' } },
                error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
              }}
            />

            <Routes>
              {/* ─── Public Site ─── */}
              <Route path="/" element={<PublicSite lang={lang} setLang={setLang} />} />

              {/* ─── Admin: Login (public) ─── */}
              <Route path="/admin/login" element={
                <Suspense fallback={<AdminFallback />}>
                  <AdminLogin />
                </Suspense>
              } />

              {/* ─── Admin: Debug Auth (Public for forensics) ─── */}
              <Route path="/admin/debug-auth" element={
                <Suspense fallback={<AdminFallback />}>
                  <DebugAuth />
                </Suspense>
              } />

              {/* ─── Admin: Protected Routes inside AdminLayout ─── */}
              <Route path="/admin" element={
                <ProtectedRoute>
                  <Suspense fallback={<AdminFallback />}>
                    <AdminLayout />
                  </Suspense>
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<Suspense fallback={<AdminFallback />}><AdminDashboard /></Suspense>} />
                <Route path="settings" element={<Suspense fallback={<AdminFallback />}><SettingsAdmin /></Suspense>} />
                <Route path="logo-management" element={<Suspense fallback={<AdminFallback />}><LogoManagementAdmin /></Suspense>} />
                <Route path="hero-editor" element={<Suspense fallback={<AdminFallback />}><HeroEditorAdmin /></Suspense>} />
                <Route path="news" element={<Suspense fallback={<AdminFallback />}><NewsAdmin /></Suspense>} />
                <Route path="gallery" element={<Suspense fallback={<AdminFallback />}><GalleryAdmin /></Suspense>} />
                <Route path="programs" element={<Suspense fallback={<AdminFallback />}><ProgramsAdmin /></Suspense>} />
                <Route path="facilities" element={<Suspense fallback={<AdminFallback />}><FacilitiesAdmin /></Suspense>} />
                <Route path="testimonials" element={<Suspense fallback={<AdminFallback />}><TestimonialsAdmin /></Suspense>} />
                <Route path="classes" element={<Suspense fallback={<AdminFallback />}><ClassesAdmin /></Suspense>} />
                <Route path="activities" element={<Suspense fallback={<AdminFallback />}><ActivitiesAdmin /></Suspense>} />
                <Route path="ppdb" element={<Suspense fallback={<AdminFallback />}><PPDBAdmin /></Suspense>} />
              </Route>

              {/* ─── Admin: Standalone Change Password (protected) ─── */}
              <Route path="/admin/change-password" element={
                <ProtectedRoute>
                  <Suspense fallback={<AdminFallback />}>
                    <ChangePassword />
                  </Suspense>
                </ProtectedRoute>
              } />

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AuthProvider>
        </DataProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}
