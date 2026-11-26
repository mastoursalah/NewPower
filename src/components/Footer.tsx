import { Instagram, Facebook, HeartPulse } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymConfig';

const FOOTER_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Activités', href: '#activites' },
  { label: 'Abonnements', href: '#abonnements' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
];

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#FAF9F5] border-t border-zinc-200 pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-200">
          {/* Présentation & Logo Santé BESTFORME */}
          <div className="lg:col-span-5">
            <a
              href="#accueil"
              className="inline-flex items-center gap-2.5 font-display text-3xl font-bold tracking-wider text-zinc-950 mb-4"
            >
              <span className="w-9 h-9 rounded-sm bg-[#FACC15] flex items-center justify-center text-zinc-950">
                <HeartPulse className="w-5 h-5" strokeWidth={2.3} aria-hidden="true" />
              </span>
              <span>
                BEST<span className="text-[#CA8A04]">FORME</span>
              </span>
            </a>
            <p className="text-sm text-zinc-600 leading-relaxed max-w-sm mb-6">
              Votre salle de sport, santé et fitness à Casablanca dédiée à la musculation, au
              cardio training, à l’entraînement fonctionnel et au coaching personnalisé.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={GYM_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BESTFORME sur Instagram"
                className="w-10 h-10 rounded-sm bg-white border border-zinc-200 hover:bg-[#FACC15] hover:border-[#FACC15] text-zinc-700 hover:text-zinc-950 inline-flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={GYM_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BESTFORME sur Facebook"
                className="w-10 h-10 rounded-sm bg-white border border-zinc-200 hover:bg-[#FACC15] hover:border-[#FACC15] text-zinc-700 hover:text-zinc-950 inline-flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={GYM_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BESTFORME sur TikTok"
                className="w-10 h-10 rounded-sm bg-white border border-zinc-200 hover:bg-[#FACC15] hover:border-[#FACC15] text-zinc-700 hover:text-zinc-950 inline-flex items-center justify-center transition-colors"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-600 hover:text-[#CA8A04] transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordonnées */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950 mb-4">
              Coordonnées
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li>{GYM_CONFIG.contact.address}</li>
              <li>
                {GYM_CONFIG.contact.phone ? (
                  <a
                    href={`tel:${GYM_CONFIG.contact.phone}`}
                    className="hover:text-zinc-950 transition-colors"
                  >
                    {GYM_CONFIG.contact.phone}
                  </a>
                ) : (
                  <span>{GYM_CONFIG.contact.phoneDisplay}</span>
                )}
              </li>
              <li>
                {GYM_CONFIG.contact.email ? (
                  <a
                    href={`mailto:${GYM_CONFIG.contact.email}`}
                    className="hover:text-zinc-950 transition-colors"
                  >
                    {GYM_CONFIG.contact.email}
                  </a>
                ) : (
                  <span>{GYM_CONFIG.contact.emailDisplay}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; 2026 BESTFORME. Tous droits réservés.</p>
          <p>Casablanca, Maroc</p>
        </div>
      </div>
    </footer>
  );
}
