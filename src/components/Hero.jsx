import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { useSchoolSettings } from '../contexts/SettingsContext';
import { ArrowRight, BookOpen, Star, Sparkles } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

export default function Hero({ lang }) {
  const tStatic = translations[lang].hero;
  const { settings } = useSchoolSettings();

  const heroTitle = settings?.hero_title || tStatic.title;
  const heroSubtitle = settings?.hero_subtitle || tStatic.subtitle;
  const heroImage = settings?.hero_image_url || '/hero-students.png';

  const t = {
    ctaPrimary: tStatic.ctaPrimary,
    ctaSecondary: tStatic.ctaSecondary,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const handleScrollTo = useCallback((id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const renderTitle = (text) => {
    if (text.includes('SD Negeri 2 Duren')) {
      const parts = text.split('SD Negeri 2 Duren');
      return (
        <>
          {parts[0]}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-500">
            SD Negeri 2 Duren
          </span>
          {parts[1]}
        </>
      );
    }
    return text;
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white dots-pattern">
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 -left-12 w-64 h-64 bg-accent-200/40 rounded-full blur-3xl blob-shape pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-primary-200/40 rounded-full blur-3xl blob-shape pointer-events-none"></div>
      <div className="absolute top-20 right-1/4 w-12 h-12 text-accent-300 animate-float pointer-events-none">
        <Star className="w-full h-full fill-accent-300" />
      </div>
      <div className="absolute bottom-1/4 left-1/3 w-8 h-8 text-primary-300 animate-pulse pointer-events-none">
        <Sparkles className="w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-100/80 border border-primary-200/50 rounded-full text-primary-700 w-fit">
              <BookOpen className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {lang === 'id' ? 'Pendidikan Dasar Berkualitas' : 'Quality Elementary Education'}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight"
            >
              {renderTitle(heroTitle)}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              {heroSubtitle}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => handleScrollTo('#ppdb')}
                className="btn-accent text-center flex items-center justify-center space-x-2 shadow-lg shadow-accent-500/20"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleScrollTo('#about')}
                className="btn-outline text-center hover:shadow-lg hover:shadow-primary-100"
              >
                {t.ctaSecondary}
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Playful background frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-200 to-accent-100 rounded-3xl transform rotate-3 scale-102 opacity-70 blur-xs"></div>
            
            {/* Image card */}
            <div className="relative bg-white p-3 rounded-3xl shadow-2xl border border-slate-100 transform -rotate-1 hover:rotate-0 transition-transform duration-500 overflow-hidden">
              <OptimizedImage
                src={heroImage}
                alt="SD Negeri 2 Duren Students"
                className="w-full h-auto rounded-2xl"
                loading="eager"
                skeletonClass="aspect-[4/3] rounded-2xl"
              />
              {/* Overlapping badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-100/50 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Akreditasi</p>
                  <p className="text-lg font-extrabold text-slate-800">Grade A (Unggul)</p>
                </div>
                <div className="h-10 w-10 bg-accent-500 text-slate-900 font-black rounded-full flex items-center justify-center text-sm shadow-md">
                  ★
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px]" fill="#ffffff">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,88.43,26.88,168.06,48.86,243.38,68.79,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
