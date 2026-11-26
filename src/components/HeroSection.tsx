import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ADVANTAGES, GYM_CONFIG } from '../data/gymConfig';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onExplorePlans: () => void;
  onContactClick: () => void;
}

const SLIDE_INTERVAL_MS = 6000;

export function HeroSection({ onExplorePlans, onContactClick }: HeroSectionProps) {
  const slides = GYM_CONFIG.hero.slides;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide, slides.length]);

  const activeSlide = slides[currentIndex];

  return (
    <section id="accueil" className="relative bg-white">
      {/* Carrousel visuel principal plein écran */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="Présentation en images de la salle BESTFORME"
        className="relative min-h-[84vh] lg:min-h-[90vh] flex items-end pb-14 md:pb-20 pt-32 overflow-hidden bg-zinc-950"
      >
        <div className="absolute inset-0">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={activeSlide.image}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 6, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <SmartImage
                src={activeSlide.image}
                alt={activeSlide.alt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/65 to-zinc-950/35 z-[1]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-zinc-950/35 to-transparent z-[1]"
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#FACC15] mb-4">
              {GYM_CONFIG.city} <span aria-hidden="true">·</span> {GYM_CONFIG.country}
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.98] text-white mb-6">
              {GYM_CONFIG.hero.title}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-zinc-100 max-w-2xl leading-relaxed mb-9">
              {GYM_CONFIG.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplorePlans}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Découvrir nos abonnements</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-semibold text-zinc-950 bg-white hover:bg-[#FEF08A] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                Nous contacter
              </button>
            </div>
          </div>

          {/* Contrôles du carrousel (3 vues) */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
            <div className="text-left lg:text-right">
              <p className="text-xs font-bold text-[#FACC15] tabular-nums mb-0.5">
                0{currentIndex + 1} / 0{slides.length}
              </p>
              <p className="text-xs sm:text-sm font-medium text-white">{activeSlide.label}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choisir une image">
                {slides.map((slide, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={slide.image}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Afficher l'image ${idx + 1} : ${slide.label}`}
                      onClick={() => setCurrentIndex(idx)}
                      className="py-2 px-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-sm"
                    >
                      <span
                        className={`block h-[3px] transition-all duration-300 ${
                          active ? 'w-9 bg-[#FACC15]' : 'w-5 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 ml-1">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Image précédente"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-sm bg-white/15 hover:bg-[#FACC15] hover:text-zinc-950 border border-white/25 text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Image suivante"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-sm bg-white/15 hover:bg-[#FACC15] hover:text-zinc-950 border border-white/25 text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau des 4 avantages clés sur fond blanc et accents jaunes */}
      <div className="border-y border-zinc-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            {ADVANTAGES.map((item) => (
              <div key={item.title} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="inline-block text-xs font-bold text-zinc-950 bg-[#FACC15] px-2 py-0.5 rounded-sm mb-3 tabular-nums">
                  {item.number}
                </p>
                <h2 className="font-display text-xl font-bold tracking-wide text-zinc-900 mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
