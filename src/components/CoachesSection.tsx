import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COACHES } from '../data/gymConfig';
import { SmartImage } from './SmartImage';

interface CoachesSectionProps {
  onContactCoach: (coachSpecialty: string) => void;
}

export function CoachesSection({ onContactCoach }: CoachesSectionProps) {
  return (
    <section id="coachs" className="py-20 md:py-28 bg-[#FAF9F5] border-t border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#CA8A04] uppercase mb-3">
              Équipe d&apos;encadrement
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-950 leading-[1.02]">
              Des coachs dédiés à votre progression
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
            Chaque membre bénéficie de l’attention d’une équipe technique pour progresser en toute
            sécurité, de la prise en main des machines au suivi personnalisé.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COACHES.map((coach, index) => (
            <motion.article
              key={coach.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-zinc-200 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#EAB308] transition-colors duration-200 shadow-xs"
            >
              <div>
                <div className="relative aspect-[3/4] max-h-[380px] w-full overflow-hidden bg-zinc-100">
                  <SmartImage
                    src={coach.image}
                    alt={coach.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#CA8A04] mb-1.5">
                    {coach.specialty}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-wide text-zinc-950 mb-3">
                    {coach.name}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{coach.bio}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onContactCoach(`Coaching — ${coach.specialty}`)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:text-[#CA8A04] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-sm"
                >
                  <span>Demander un accompagnement</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
