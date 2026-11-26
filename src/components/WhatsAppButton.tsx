import { useState } from 'react';
import { MessageCircle, X, ExternalLink, ArrowRight } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymConfig';

interface WhatsAppButtonProps {
  onFallbackContact: () => void;
}

export function WhatsAppButton({ onFallbackContact }: WhatsAppButtonProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(GYM_CONFIG.contact.whatsappDefaultMessage);

  const hasNumber = Boolean(GYM_CONFIG.contact.whatsappNumber.trim());
  const waHref = hasNumber
    ? `https://wa.me/${GYM_CONFIG.contact.whatsappNumber.trim()}?text=${encodeURIComponent(draft)}`
    : undefined;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Contacter BESTFORME sur WhatsApp"
          className="w-80 bg-white border border-zinc-200 rounded-sm shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#FEFCE8] border-b border-zinc-200 flex items-center justify-between">
            <div>
              <p className="font-display text-lg font-bold tracking-wide text-zinc-950">
                BEST<span className="text-[#CA8A04]">FORME</span> WhatsApp
              </p>
              <p className="text-xs text-zinc-600">Casablanca, Maroc</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer la fenêtre WhatsApp"
              className="w-8 h-8 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-950 rounded-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            <label htmlFor="wa-message-draft" className="block text-xs font-medium text-zinc-600">
              Votre message rapide :
            </label>
            <textarea
              id="wa-message-draft"
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF9F5] border border-zinc-300 focus:border-[#EAB308] rounded-sm text-zinc-900 focus:outline-none resize-none"
            />

            {hasNumber && waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-sm transition-colors"
              >
                <span>Démarrer la discussion</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-zinc-600 leading-relaxed">
                  La messagerie WhatsApp directe n&apos;est pas encore configurée. Utilisez notre
                  formulaire de contact pour joindre l&apos;équipe BESTFORME rapidement.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onFallbackContact();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] rounded-sm transition-colors cursor-pointer"
                >
                  <span>Aller au formulaire de contact</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Contacter BESTFORME via WhatsApp"
        className="inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-sm bg-[#FACC15] hover:bg-[#EAB308] text-zinc-950 shadow-lg border border-[#CA8A04]/30 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
