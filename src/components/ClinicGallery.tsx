import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_GALLERY_PHOTOS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function ClinicGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalPhotos = CLINIC_GALLERY_PHOTOS.length;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + totalPhotos) % totalPhotos
    );
  }, [totalPhotos]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % totalPhotos));
  }, [totalPhotos]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    activeIndex !== null ? CLINIC_GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 bg-[#F4F9FF] border-y border-[#E2ECF9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0284C7]">
              Inside TOTAL DENTAL CLINIC · 10 Clinical Spaces
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Designed for Calm, Precision, and Clinical Transparency
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Explore our treatment suites, 3D CBCT diagnostics room, central sterilization center, and patient lounge. Select any photograph to view full screen.
          </p>
        </div>

        {/* Exactly 10 photographs in a balanced responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLINIC_GALLERY_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.04, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`Open photo ${idx + 1} of ${totalPhotos}: ${photo.title}`}
              className={`group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${photo.gridSpan} h-64 sm:h-72`}
            >
              <ClinicImage
                src={photo.src}
                alt={`${photo.title} at TOTAL DENTAL CLINIC — ${photo.caption}`}
                title={photo.title}
                loading={idx < 4 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />

              {/* Measured contrast scrim for legible overlay text */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071529]/85 via-[#071529]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/90 text-[#0B1F3A] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="flex items-center gap-2 text-xs text-[#BAE6FD] font-medium mb-1">
                  <span className="tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / {totalPhotos}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{photo.area}</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold tracking-tight text-white">
                  {photo.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.title} photo viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#071529]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200 bg-white">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-semibold text-[#0284C7] tabular-nums shrink-0">
                    {String(activeIndex + 1).padStart(2, '0')} / {totalPhotos}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs font-medium text-slate-500 truncate">
                    {activePhoto.area}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#0284C7]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#0B1F3A] aspect-[16/10] max-h-[68vh] w-full flex items-center justify-center overflow-hidden">
                <ClinicImage
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  title={activePhoto.title}
                  className="w-full h-full object-contain bg-[#071529]"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous gallery photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#0B1F3A] hover:bg-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#0284C7]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#0B1F3A] hover:bg-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#0284C7]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 sm:px-6 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {activePhoto.caption}
                  </p>
                </div>
                <div className="text-xs text-slate-500 shrink-0">
                  Use arrow keys to browse
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
