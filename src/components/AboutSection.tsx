import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymConfig';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export function AboutSection({ onLearnMoreClick }: AboutSectionProps) {
  return (
    <section id="a-propos" className="py-20 md:py-28 bg-[#FAF9F5]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Photographie des installations */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative overflow-hidden rounded-sm border border-zinc-200 min-h-[340px] lg:min-h-full shadow-sm"
          >
            <SmartImage
              src={GYM_CONFIG.about.image}
              alt={GYM_CONFIG.about.imageAlt}
              className="w-full h-full lg:h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs font-medium tracking-wider text-white">
                Installations &amp; Plateau technique <span aria-hidden="true">·</span> Casablanca
              </p>
            </div>
          </motion.div>

          {/* Présentation & philosophie */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs font-bold tracking-widest text-[#CA8A04] uppercase mb-3">
                À propos du club
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-950 mb-6 leading-[1.02]">
                Un espace dédié à la performance et au dépassement de soi
              </h2>
              <p className="text-base text-zinc-700 leading-relaxed mb-5">
                Implantée à Casablanca, la salle{' '}
                <strong className="text-zinc-950 font-semibold">BESTFORME</strong> a été conçue
                pour offrir aux sportifs exigeants comme aux débutants un environnement structuré,
                moderne et motivant.
              </p>
              <p className="text-base text-zinc-600 leading-relaxed mb-10">
                Notre philosophie repose sur la régularité, la maîtrise technique et la qualité de
                l’encadrement. Chaque zone d’entraînement réunit des équipements fiables et un
                accompagnement humain pour transformer vos efforts en résultats concrets.
              </p>

              <div className="border-t border-zinc-200 divide-y divide-zinc-200">
                {GYM_CONFIG.about.values.map((val, index) => (
                  <div key={val.title} className="py-5 flex gap-5 items-start">
                    <span className="text-xs font-bold text-zinc-950 bg-[#FACC15] px-2 py-0.5 rounded-sm tabular-nums mt-0.5 shrink-0">
                      0{index + 1}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-wide text-zinc-950 mb-1">
                        {val.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">{val.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <button
                type="button"
                onClick={onLearnMoreClick}
                className="inline-flex items-center gap-2 text-sm font-bold text-zinc-950 hover:text-[#CA8A04] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-sm"
              >
                <span>Découvrir nos disciplines</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
