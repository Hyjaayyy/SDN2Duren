import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../data/translations';
import { useGallery } from '../hooks/useGallery';
import { SkeletonGalleryCard } from './ui/Skeleton';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import OptimizedImage from './ui/OptimizedImage';

const GalleryCard = React.memo(function GalleryCard({ item, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={() => onClick(index)}
      className="relative aspect-video sm:aspect-square bg-white rounded-3xl overflow-hidden border border-slate-200/40 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer group"
    >
      <OptimizedImage
        src={item.image_url}
        alt={item.title}
        className="w-full h-full transform group-hover:scale-105 transition-transform duration-700"
        skeletonClass="w-full h-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between gap-4">
          <div className="text-left text-white">
            <h4 className="font-extrabold text-lg sm:text-xl text-accent-300 leading-tight">{item.title}</h4>
            {item.description && (
              <p className="text-xs text-slate-200 mt-1 leading-snug line-clamp-2">{item.description}</p>
            )}
          </div>
          <div className="p-3 bg-white/20 backdrop-blur-md text-white rounded-full flex-shrink-0">
            <ZoomIn className="h-5 w-5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function Gallery({ lang }) {
  const t = translations[lang].gallery;
  const { data: galleryItems, loading } = useGallery();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = useCallback((index) => {
    setCurrentIndex(index);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  }, []);

  const nextImage = useCallback((e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  }, [galleryItems.length]);

  const prevImage = useCallback((e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  }, [galleryItems.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setCurrentIndex((p) => (p + 1) % galleryItems.length);
      if (e.key === 'ArrowLeft') setCurrentIndex((p) => (p - 1 + galleryItems.length) % galleryItems.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, galleryItems.length, closeLightbox]);

  const currentItem = galleryItems[currentIndex];

  return (
    <section id="gallery" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-primary-600 uppercase bg-primary-100/60 px-3.5 py-1.5 rounded-full">{t.title}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">{t.subtitle}</h2>
          <div className="w-16 h-1 bg-accent-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonGalleryCard key={i} />)
            : galleryItems.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
                onClick={openLightbox}
              />
            ))
          }
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && currentItem && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-slate-950/95 z-[100] flex flex-col items-center justify-center p-4 sm:p-6"
          >
            <button onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all duration-300"
              aria-label="Close Lightbox">
              <X className="h-6 w-6" />
            </button>

            <div className="relative max-w-5xl w-full flex items-center justify-center flex-grow">
              <button onClick={prevImage}
                className="absolute left-0 sm:left-4 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all duration-300"
                aria-label="Previous Image">
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-2 sm:p-3 overflow-hidden shadow-2xl flex flex-col max-h-[80vh] w-fit"
              >
                <OptimizedImage
                  src={currentItem.image_url}
                  alt={currentItem.title}
                  className="max-h-[60vh] md:max-h-[65vh] w-auto max-w-full rounded-2xl"
                  skeletonClass="max-h-[60vh] w-96 h-96"
                />
                <div className="p-4 text-left text-white max-w-xl">
                  <h4 className="font-extrabold text-lg text-accent-300">{currentItem.title}</h4>
                  {currentItem.description && (
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">{currentItem.description}</p>
                  )}
                </div>
              </motion.div>

              <button onClick={nextImage}
                className="absolute right-0 sm:right-4 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all duration-300"
                aria-label="Next Image">
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
