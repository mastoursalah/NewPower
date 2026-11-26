import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { MEMBERSHIPS } from '../data/gymConfig';

interface MembershipsSectionProps {
  onChoosePlan: (planName: string) => void;
}

export function MembershipsSection({ onChoosePlan }: MembershipsSectionProps) {
  return (
    <section id="abonnements" className="py-20 md:py-28 bg-[#FAF9F5] border-t border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold tracking-widest text-[#CA8A04] uppercase mb-3">
            Abonnements &amp; Formules
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-950 mb-4 leading-[1.02]">
            Choisissez le rythme adapté à vos ambitions
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            Des formules transparentes, modulables selon votre durée d’engagement. Contactez notre
            équipe à Casablanca pour obtenir le détail des tarifs en vigueur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {MEMBERSHIPS.map((plan, index) => {
            const isRecommended = Boolean(plan.recommended);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col justify-between p-7 rounded-sm transition-colors duration-200 ${
                  isRecommended
                    ? 'bg-[#FEFCE8] border-2 border-[#EAB308] shadow-md'
                    : 'bg-white border border-zinc-200 hover:border-[#EAB308]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 min-h-[20px]">
                    <span className="text-xs font-medium text-zinc-600 tabular-nums">
                      Durée : {plan.duration}
                    </span>
                    {isRecommended && (
                      <span className="text-xs font-bold tracking-wider uppercase text-zinc-950 bg-[#FACC15] px-2 py-0.5 rounded-sm">
                        Recommandée
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-zinc-950 mb-3">
                    {plan.name}
                  </h3>

                  <div
                    className={`py-4 mb-5 border-y ${
                      isRecommended ? 'border-[#EAB308]/40' : 'border-zinc-200'
                    }`}
                  >
                    {plan.price ? (
                      <p className="font-display text-3xl font-bold text-zinc-950 tabular-nums">
                        {plan.price}
                      </p>
                    ) : (
                      <p className="text-sm font-semibold text-zinc-800 leading-snug">
                        Contactez-nous pour connaître nos tarifs
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed mb-6">{plan.summary}</p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-zinc-700">
                        <Check
                          className="w-4 h-4 text-[#CA8A04] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onChoosePlan(plan.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                    isRecommended
                      ? 'bg-[#FACC15] hover:bg-[#EAB308] text-zinc-950'
                      : 'bg-[#FAF9F5] hover:bg-[#FACC15] text-zinc-950 border border-zinc-300 hover:border-[#FACC15]'
                  }`}
                >
                  <span>Choisir cette formule</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
