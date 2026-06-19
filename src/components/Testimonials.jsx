import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../data/translations';
import { useTestimonials } from '../hooks/useTestimonials';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

const TestimonialCard = React.memo(function TestimonialCard({ item, idx }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.15 }}
      className="bg-white rounded-3xl p-8 border border-slate-100 hover:border-primary-100 hover:shadow-2xl transition-all duration-300 relative flex flex-col justify-between"
    >
      <div className="absolute top-6 right-8 text-primary-100">
        <Quote className="h-12 w-12 transform rotate-180" />
      </div>
      <div>
        <p className="text-slate-600 italic leading-relaxed text-sm sm:text-base mb-6 relative z-10">
          "{item.quote}"
        </p>
      </div>
      <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
        {item.avatar_url ? (
          <OptimizedImage
            src={item.avatar_url}
            alt={item.name}
            className="h-12 w-12 rounded-full border-2 border-primary-100"
            skeletonClass="h-12 w-12 rounded-full"
          />
        ) : (
          <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-lg">
            {item.name.charAt(0)}
          </div>
        )}
        <div className="text-left">
          <h4 className="font-extrabold text-slate-800 text-sm sm:text-base leading-tight">{item.name}</h4>
          <p className="text-xs font-bold text-primary-600 mt-0.5">{item.role}</p>
        </div>
      </div>
    </motion.div>
  );
});

export default function Testimonials({ lang }) {
  const t = translations[lang].testimonials;
  const { data: testimonials, loading } = useTestimonials();
  const [mobileIndex, setMobileIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setMobileIndex((prev) => (prev + 1) % (testimonials.length || 1));
  }, [testimonials.length]);

  const prevSlide = useCallback(() => {
    setMobileIndex((prev) => (prev - 1 + (testimonials.length || 1)) % (testimonials.length || 1));
  }, [testimonials.length]);

  if (loading) {
    return (
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-slate-100 animate-pulse">
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 rounded-full" />
                  <div className="h-4 bg-slate-200 rounded-full w-5/6" />
                  <div className="h-4 bg-slate-200 rounded-full w-4/6" />
                </div>
                <div className="flex items-center gap-4 mt-6 pt-4 border-t border-slate-100">
                  <div className="h-12 w-12 bg-slate-200 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3 bg-slate-200 rounded-full w-2/3" />
                    <div className="h-3 bg-slate-200 rounded-full w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!testimonials.length) return null;

  const currentItem = testimonials[Math.min(mobileIndex, testimonials.length - 1)];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden dots-pattern-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">{t.title}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.subtitle}</h2>
          <div className="w-16 h-1 bg-accent-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <TestimonialCard key={item.id} item={item} idx={idx} />
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden flex flex-col items-center">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-8 border border-slate-100 shadow-xl overflow-hidden min-h-[250px] flex flex-col justify-between">
            <div className="absolute top-6 right-8 text-primary-500/10">
              <Quote className="h-16 w-16 transform rotate-180" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={mobileIndex}
                initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}
                className="flex-grow flex flex-col justify-between"
              >
                <p className="text-slate-600 italic leading-relaxed text-sm sm:text-base mb-6">
                  "{currentItem.quote}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  {currentItem.avatar_url ? (
                    <OptimizedImage
                      src={currentItem.avatar_url}
                      alt={currentItem.name}
                      className="h-12 w-12 rounded-full border-2 border-primary-100"
                      skeletonClass="h-12 w-12 rounded-full"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-lg">
                      {currentItem.name.charAt(0)}
                    </div>
                  )}
                  <div className="text-left">
                    <h4 className="font-extrabold text-slate-800 text-sm">{currentItem.name}</h4>
                    <p className="text-[11px] font-bold text-primary-600 mt-0.5">{currentItem.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-6 right-6 flex gap-2">
              <button onClick={prevSlide} className="p-1.5 bg-slate-100 hover:bg-primary-100 text-slate-600 hover:text-primary-600 rounded-full transition-colors" aria-label="Previous testimonial">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={nextSlide} className="p-1.5 bg-slate-100 hover:bg-primary-100 text-slate-600 hover:text-primary-600 rounded-full transition-colors" aria-label="Next testimonial">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="flex gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button key={idx} onClick={() => setMobileIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${mobileIndex === idx ? 'bg-primary-600 w-6' : 'bg-slate-300 w-2.5'}`}
                aria-label={`Go to slide ${idx + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
