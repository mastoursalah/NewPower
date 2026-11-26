import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/gymConfig';
import { SmartImage } from './SmartImage';

type GalleryFilter = 'all' | 'espaces' | 'equipements' | 'entrainements';

const GALLERY_FILTERS: { key: GalleryFilter; label: string }[] = [
  { key: 'all', label: 'Tout voir' },
  { key: 'espaces', label: 'Espaces' },
  { key: 'equipements', label: 'Équipements' },
  { key: 'entrainements', label: 'Entraînements' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items: GalleryItem[] =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section id="galerie" className="py-20 md:py-28 bg-white border-t border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#CA8A04] uppercase mb-3">
              Galerie Photos
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-950 leading-[1.02]">
              Découvrez l’atmosphère et les équipements de BESTFORME
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer la galerie"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F5] border border-zinc-200 rounded-sm self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.key);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] ${
                    active
                      ? 'bg-[#FACC15] text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Agrandir la photo : ${item.title}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-zinc-200 bg-zinc-100 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]"
            >
              <SmartImage
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
              />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-[#FACC15] text-zinc-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs font-semibold text-[#FACC15] mb-1">{item.categoryLabel}</p>
                <p className="font-display text-lg font-bold tracking-wide text-white">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox grand format */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            className="relative max-w-5xl w-full bg-white border border-zinc-200 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 bg-white">
              <div>
                <p className="text-xs font-semibold text-[#CA8A04]">{activePhoto.categoryLabel}</p>
                <h3 className="font-display text-xl font-bold text-zinc-950">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fermer l’aperçu"
                className="w-10 h-10 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-zinc-950">
              <SmartImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-full h-full object-cover"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Photo précédente"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-white/90 hover:bg-[#FACC15] text-zinc-950 inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Photo suivante"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-white/90 hover:bg-[#FACC15] text-zinc-950 inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
