import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { useClasses } from '../hooks/useClasses';
import { SkeletonNewsCard } from './ui/Skeleton';
import { User, BookOpen } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

const ClassCard = React.memo(function ClassCard({ classItem, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col bg-slate-50 border border-slate-100 hover:border-primary-100 hover:bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group h-full"
    >
      {classItem.image_url ? (
        <div className="relative h-52 w-full overflow-hidden bg-slate-200">
          <OptimizedImage
            src={classItem.image_url}
            alt={classItem.name}
            className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
            skeletonClass="w-full h-full"
          />
        </div>
      ) : (
        <div className="relative h-52 w-full bg-gradient-to-tr from-primary-100 to-primary-50 flex items-center justify-center text-primary-400">
          <BookOpen className="h-16 w-16" />
        </div>
      )}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800 leading-snug mb-2 group-hover:text-primary-600 transition-colors">
            {classItem.name}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            {classItem.description}
          </p>
        </div>
        
        <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
            <User className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider leading-none">Wali Kelas</p>
            <p className="text-xs font-bold text-slate-700 mt-1">{classItem.teacher_name}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function Classes({ lang }) {
  const t = translations[lang].classes;
  const { data: classesList, loading } = useClasses();

  return (
    <section id="classes" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">
            {lang === 'id' ? 'Daftar Kelas' : 'Classroom List'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.title}</h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">{t.subtitle}</p>
          <div className="w-16 h-1 bg-accent-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonNewsCard key={i} />)
            : classesList.map((classItem, index) => (
              <ClassCard key={classItem.id} classItem={classItem} index={index} />
            ))
          }
        </div>
      </div>
    </section>
  );
}
