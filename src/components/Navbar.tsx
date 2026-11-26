import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowRight, HeartPulse } from 'lucide-react';

const NAV_LINKS = [
  { id: 'accueil', label: 'Accueil', href: '#accueil' },
  { id: 'a-propos', label: 'À propos', href: '#a-propos' },
  { id: 'activites', label: 'Activités', href: '#activites' },
  { id: 'abonnements', label: 'Abonnements', href: '#abonnements' },
  { id: 'galerie', label: 'Galerie', href: '#galerie' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onSelectCta: () => void;
}

export function Navbar({ onSelectCta }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('accueil');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  const indicatorTarget = hoveredId ?? activeId;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
    >
      <div
        className={`pointer-events-auto relative max-w-[1280px] mx-auto rounded-sm transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-white/95 backdrop-blur-xl border border-zinc-200 shadow-[0_14px_35px_rgba(17,24,39,0.12)]'
            : 'bg-white/90 backdrop-blur-md border border-white/80 shadow-[0_8px_24px_rgba(17,24,39,0.08)]'
        }`}
      >
        <div className="px-4 sm:px-7 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1 : Logo Santé + BESTFORME */}
          <a
            href="#accueil"
            onClick={() => handleLinkClick('accueil')}
            className="group inline-flex items-center gap-2.5 font-display text-2xl md:text-[28px] font-bold tracking-wider text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-sm"
          >
            <span className="w-9 h-9 rounded-sm bg-[#FACC15] flex items-center justify-center text-zinc-950 transition-transform duration-200 group-hover:scale-105">
              <HeartPulse className="w-5 h-5" strokeWidth={2.3} aria-hidden="true" />
            </span>
            <span>
              BEST<span className="text-[#CA8A04]">FORME</span>
            </span>
          </a>

          {/* Zone 2 : Liens de navigation animés */}
          <nav
            aria-label="Navigation principale"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_LINKS.map((link) => {
              const isHighlighted = indicatorTarget === link.id;
              const isCurrent = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredId(link.id)}
                  onFocus={() => setHoveredId(link.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-sm ${
                    isCurrent || isHighlighted
                      ? 'text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#FACC15]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3 : Action principale + bouton hamburger animé */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              onClick={() => {
                setMobileOpen(false);
                onSelectCta();
              }}
              className="group hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
            >
              <span>S&apos;inscrire</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden inline-flex flex-col items-center justify-center gap-1.5 w-11 h-11 text-zinc-900 hover:bg-zinc-100 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-[2px] bg-zinc-900 block origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.15 }}
                className="w-5 h-[2px] bg-[#EAB308] block"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-[2px] bg-zinc-900 block origin-center"
              />
            </button>
          </div>
        </div>

        {/* Barre de progression de lecture */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[3px] w-full bg-[#FACC15] origin-left"
        />

        {/* Menu Mobile animé */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Menu mobile"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-white border-t border-zinc-200 px-5 py-6 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link, index) => {
                const isCurrent = activeId === link.id;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.035 }}
                    onClick={() => handleLinkClick(link.id)}
                    className={`py-3 px-2 flex items-center justify-between text-base font-semibold border-b border-zinc-100 transition-colors ${
                      isCurrent ? 'text-zinc-950' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#CA8A04] tabular-nums">
                        0{index + 1}.
                      </span>
                      <span>{link.label}</span>
                    </span>
                    {isCurrent && (
                      <span aria-hidden="true" className="w-5 h-[3px] bg-[#FACC15]" />
                    )}
                  </motion.a>
                );
              })}

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.22 }}
                onClick={() => {
                  setMobileOpen(false);
                  onSelectCta();
                }}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] rounded-sm transition-colors cursor-pointer"
              >
                <span>S&apos;inscrire maintenant</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
