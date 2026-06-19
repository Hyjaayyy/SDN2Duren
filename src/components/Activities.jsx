import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../data/translations';
import { useActivities } from '../hooks/useActivities';
import { SkeletonNewsCard } from './ui/Skeleton';
import { Star } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

const ActivityCard = React.memo(function ActivityCard({ activity }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group h-full"
    >
      {activity.image_url ? (
        <div className="relative h-52 w-full overflow-hidden bg-slate-100">
          <OptimizedImage
            src={activity.image_url}
            alt={activity.title}
            className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
            skeletonClass="w-full h-full"
          />
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm text-[10px] font-extrabold uppercase text-primary-600 tracking-wider">
            {activity.category}
          </div>
        </div>
      ) : (
        <div className="relative h-52 w-full bg-gradient-to-tr from-accent-100 to-accent-200 flex items-center justify-center text-accent-500">
          <Star className="h-16 w-16" />
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm text-[10px] font-extrabold uppercase text-primary-600 tracking-wider">
            {activity.category}
          </div>
        </div>
      )}

      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 leading-snug mb-2 group-hover:text-primary-600 transition-colors">
            {activity.title}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            {activity.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
});

export default function Activities({ lang }) {
  const t = translations[lang].activities;
  const { data: activitiesList, loading } = useActivities();
  const [activeTab, setActiveTab] = useState('all');

  const categories = useMemo(() => [
    { id: 'all', label: lang === 'id' ? 'Semua Kegiatan' : 'All Activities' },
    { id: 'akademik', label: lang === 'id' ? 'Akademik' : 'Academic' },
    { id: 'olahraga', label: lang === 'id' ? 'Olahraga' : 'Sports' },
    { id: 'seni', label: lang === 'id' ? 'Seni & Budaya' : 'Arts & Culture' },
  ], [lang]);

  const filteredActivities = useMemo(() => {
    return activeTab === 'all'
      ? activitiesList
      : activitiesList.filter(act => act.category === activeTab);
  }, [activitiesList, activeTab]);

  return (
    <section id="activities" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">
            {lang === 'id' ? 'Kegiatan Sekolah' : 'School Activities'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.title}</h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">{t.subtitle}</p>
          <div className="w-16 h-1 bg-accent-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 transform hover:-translate-y-0.5 ${
                activeTab === cat.id
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <SkeletonNewsCard key={i} />)
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </AnimatePresence>
          )}

          {!loading && filteredActivities.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-400">
              {lang === 'id' ? 'Tidak ada kegiatan ditemukan.' : 'No activities found.'}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
