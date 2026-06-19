import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { useSchoolSettings } from '../contexts/SettingsContext';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function PPDB({ lang }) {
  const t = translations[lang].ppdb;
  const { ppdbSettings } = useSchoolSettings();

  const title = ppdbSettings?.title || t.title;
  const desc = ppdbSettings?.description || t.desc;
  const formUrl = ppdbSettings?.form_url || 'https://forms.google.com';
  const isOpen = ppdbSettings?.is_open !== false; // default true

  return (
    <section id="ppdb" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-to-r from-primary-700 via-primary-600 to-primary-800 rounded-3xl sm:rounded-[40px] px-8 py-12 sm:p-16 overflow-hidden shadow-2xl border border-primary-500/20 text-center"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent-400/10 rounded-full blur-3xl blob-shape pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl blob-shape pointer-events-none" />
          <div className="absolute top-10 left-10 w-6 h-6 text-accent-300 animate-pulse">
            <Sparkles className="w-full h-full" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center space-y-6">
            <span className="px-4 py-1.5 bg-accent-500/20 text-accent-300 border border-accent-400/30 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              {isOpen
                ? `★ ${lang === 'id' ? 'Pendaftaran Dibuka' : 'Admissions Open'}`
                : `🔒 ${lang === 'id' ? 'Pendaftaran Ditutup' : 'Admissions Closed'}`
              }
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">{title}</h2>
            <p className="text-primary-100 text-base sm:text-lg leading-relaxed max-w-2xl">{desc}</p>

            {isOpen && (
              <div className="pt-4">
                <a
                  href={formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 hover:text-black text-slate-900 font-extrabold rounded-full text-base sm:text-lg transition-all duration-300 hover:shadow-xl hover:shadow-accent-500/30 transform hover:-translate-y-1 active:translate-y-0"
                >
                  <span>{t.cta}</span>
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-6 pt-6 text-xs text-primary-200 font-semibold border-t border-primary-500/30 w-full">
              <span>✓ {lang === 'id' ? 'Proses Cepat & Online' : 'Fast & Online Process'}</span>
              <span>✓ {lang === 'id' ? 'Kuota Terbatas' : 'Limited Seats Available'}</span>
              <span>✓ {lang === 'id' ? 'Layanan Konsultasi 24/7' : '24/7 Consultations'}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
