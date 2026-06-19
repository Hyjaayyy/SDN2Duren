import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { usePrograms } from '../hooks/usePrograms';
import { SkeletonProgramCard } from './ui/Skeleton';
import { BookOpen, Globe, Laptop, Palette, Music, Dumbbell, Microscope, Star } from 'lucide-react';

const iconMap = {
  BookOpen, Globe, Laptop, Palette, Music, Dumbbell, Microscope, Star
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const ProgramCard = React.memo(function ProgramCard({ prog }) {
  const IconComponent = iconMap[prog.icon_name] || BookOpen;
  return (
    <motion.div variants={cardVariants}
      className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-100 hover:border-primary-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center transform hover:-translate-y-1.5">
      <div className="p-4 bg-white group-hover:bg-primary-600 group-hover:text-white text-primary-600 rounded-2xl shadow-sm group-hover:shadow-lg transition-all duration-300 mb-6">
        <IconComponent className="h-7 w-7" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary-700 transition-colors">{prog.title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{prog.description}</p>
    </motion.div>
  );
});

export default function Programs({ lang }) {
  const t = translations[lang].programs;
  const { data: programs, loading } = usePrograms();

  return (
    <section id="programs" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">{t.title}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.subtitle}</h2>
          <div className="w-16 h-1 bg-accent-500 mx-auto mt-4 rounded-full" />
        </div>

        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonProgramCard key={i} />)
            : programs.map((prog) => (
              <ProgramCard key={prog.id} prog={prog} />
            ))
          }
        </motion.div>
      </div>
    </section>
  );
}
