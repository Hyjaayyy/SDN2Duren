import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { useSchoolSettings } from '../contexts/SettingsContext';
import { BookOpen, GraduationCap } from 'lucide-react';
import { SkeletonText } from './ui/Skeleton';
import OptimizedImage from './ui/OptimizedImage';

export default function AboutUs({ lang }) {
  const tStatic = translations[lang].about;
  const { settings, loading } = useSchoolSettings();

  const heading = settings?.about_heading || tStatic.heading;
  const desc = settings?.about_desc || tStatic.desc;
  const aboutImage = settings?.about_image_url || '/about-school.png';
  const vision = settings?.vision || 'Mewujudkan generasi penerus bangsa yang unggul dalam ilmu pengetahuan, berkarakter mulia, kreatif, dan mandiri.';
  const mission = settings?.mission || '';

  const missionList = useMemo(() => {
    if (!mission) return [];
    return mission.split('\n').filter(line => line.trim().length > 0);
  }, [mission]);

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden dots-pattern-accent">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-accent-100/40 rounded-full blur-3xl blob-shape pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image */}
          <motion.div className="lg:col-span-6 relative order-last lg:order-first"
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="absolute inset-0 bg-primary-600 rounded-3xl transform -rotate-2 scale-102 opacity-10" />
            <div className="relative bg-white p-3 rounded-3xl shadow-xl border border-slate-200/50">
              <OptimizedImage src={aboutImage} alt="SD Negeri 2 Duren Classroom"
                className="w-full h-[350px] rounded-2xl" skeletonClass="rounded-2xl" />
              <div className="absolute -bottom-6 -right-6 bg-accent-500 text-slate-900 p-6 rounded-2xl shadow-lg border border-white max-w-[200px] hidden sm:block">
                <p className="text-3xl font-black">100%</p>
                <p className="text-xs font-bold uppercase tracking-wider mt-1 text-slate-800">
                  {lang === 'id' ? 'Tingkat Kelulusan' : 'Graduation Rate'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div className="lg:col-span-6 flex flex-col space-y-6"
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div>
              <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/50 px-3 py-1 rounded-full">
                {tStatic.title}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
                {loading ? <SkeletonText lines={1} /> : heading}
              </h2>
            </div>
            <div className="text-slate-600 leading-relaxed text-base sm:text-lg">
              {loading ? <SkeletonText lines={3} /> : desc}
            </div>

            <div className="space-y-4 pt-2">
              {/* Vision Card */}
              <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 h-12 w-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Visi</h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{vision}</p>
                </div>
              </div>
              
              {/* Mission Card */}
              {mission && (
                <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 h-12 w-12 bg-accent-100 text-accent-600 rounded-xl flex items-center justify-center">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">Misi</h4>
                    <ul className="text-sm text-slate-600 mt-1 space-y-1.5 list-none pl-0">
                      {missionList.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
