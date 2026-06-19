import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/translations';
import { useNews } from '../hooks/useNews';
import { SkeletonNewsCard } from './ui/Skeleton';
import { Calendar, ArrowRight } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

function formatDate(dateStr, lang) {
  try {
    return new Date(dateStr).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  } catch { return dateStr; }
}

const NewsCard = React.memo(function NewsCard({ news, index, lang, readMoreText }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="flex flex-col bg-slate-50 border border-slate-100 hover:border-primary-100 hover:bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group h-full">
      {news.image_url && (
        <div className="relative h-52 w-full overflow-hidden">
          <OptimizedImage
            src={news.image_url}
            alt={news.title}
            className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
            skeletonClass="w-full h-full"
          />
        </div>
      )}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold mb-3 uppercase tracking-wider">
            <Calendar className="h-4 w-4 text-primary-500" />
            <span>{formatDate(news.published_at, lang)}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 leading-snug mb-2 group-hover:text-primary-600 transition-colors">{news.title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{news.summary}</p>
        </div>
        <div className="pt-6">
          <button className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-primary-600 hover:text-primary-700 tracking-wider group/btn">
            <span>{readMoreText}</span>
            <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.article>
  );
});

export default function News({ lang }) {
  const t = translations[lang].news;
  const { data: newsItems, loading } = useNews(3);

  return (
    <section id="news" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">{t.title}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.subtitle}</h2>
          <div className="w-16 h-1 bg-accent-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonNewsCard key={i} />)
            : newsItems.map((news, index) => (
              <NewsCard key={news.id} news={news} index={index} lang={lang} readMoreText={t.readMore} />
            ))
          }
        </div>

        <div className="flex justify-center">
          <button className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-bold shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2">
            <span>{t.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
