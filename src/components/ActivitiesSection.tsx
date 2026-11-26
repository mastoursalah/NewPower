import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ACTIVITIES, ActivityItem } from '../data/gymConfig';
import { SmartImage } from './SmartImage';

interface ActivitiesSectionProps {
  onSelectActivity: (activityTitle: string) => void;
}

type FilterKey = 'all' | 'force' | 'cardio' | 'coaching';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Toutes les disciplines' },
  { key: 'force', label: 'Force & Musculation' },
  { key: 'cardio', label: 'Cardio & Fitness' },
  { key: 'coaching', label: 'Coaching & Fonctionnel' },
];

export function ActivitiesSection({ onSelectActivity }: ActivitiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleActivities: ActivityItem[] =
    activeFilter === 'all'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeFilter);

  return (
    <section id="activites" className="py-20 md:py-28 bg-white border-t border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#CA8A04] uppercase mb-3">
              Nos activités
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-950 leading-[1.02]">
              Six disciplines complémentaires pour atteindre vos objectifs
            </h2>
          </div>

          {/* Contrôles de filtrage interactifs */}
          <div
            role="tablist"
            aria-label="Filtrer les disciplines"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F5] border border-zinc-200 rounded-sm self-start lg:self-auto"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] ${
                    active
                      ? 'bg-[#FACC15] text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleActivities.map((activity, index) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-zinc-200 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#EAB308] transition-colors duration-200 shadow-xs"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <SmartImage
                    src={activity.image}
                    alt={activity.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold text-[#CA8A04] mb-2">
                    {activity.categoryLabel}
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-zinc-950 mb-3">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{activity.description}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectActivity(activity.title)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:text-[#CA8A04] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-sm"
                >
                  <span>Me renseigner sur cette discipline</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
