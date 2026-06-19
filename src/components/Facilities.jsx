import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { useFacilities } from '../hooks/useFacilities';
import { SkeletonCard } from './ui/Skeleton';
import { ArrowRight } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

const FacilityCard = React.memo(function FacilityCard({ fac, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-primary-100 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col h-full">
      {fac.image_url && (
        <div className="relative h-60 w-full overflow-hidden">
          <OptimizedImage
            src={fac.image_url}
            alt={fac.title}
            className="w-full h-full transform group-hover:scale-110 transition-transform duration-700"
            skeletonClass="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
      )}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">{fac.title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{fac.description}</p>
        </div>
        <div className="w-12 h-1 bg-primary-500 group-hover:w-full transition-all duration-500 mt-6 rounded-full" />
      </div>
    </motion.div>
  );
});

export default function Facilities({ lang }) {
  const t = translations[lang].facilities;
  const { data: facilities, loading } = useFacilities();

  return (
    <section id="facilities" className="py-20 bg-slate-50 relative overflow-hidden dots-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">{t.title}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.subtitle}</h2>
          </div>
          <button className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold group transition-all w-fit">
            <span>{t.viewAll}</span>
            <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} className="h-80" />)
            : facilities.map((fac, index) => (
              <FacilityCard key={fac.id} fac={fac} index={index} />
            ))
          }
        </div>
      </div>
    </section>
  );
}
