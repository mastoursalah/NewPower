import { useState, useEffect, FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { GYM_CONFIG, MEMBERSHIPS } from '../data/gymConfig';

interface ContactSectionProps {
  selectedSubject: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ selectedSubject }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    subject: selectedSubject || 'Renseignement général',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [mapQuery, setMapQuery] = useState(GYM_CONFIG.contact.mapsQuery);
  const [showEmbedMap, setShowEmbedMap] = useState(true);

  useEffect(() => {
    if (selectedSubject) {
      setValues((prev) => ({
        ...prev,
        subject: selectedSubject,
      }));
      setSubmitted(false);
    }
  }, [selectedSubject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Veuillez saisir votre nom complet (2 caractères minimum).';
    }

    const cleanedPhone = values.phone.replace(/[\s\-().]/g, '');
    if (!cleanedPhone || !/^\+?[0-9]{8,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide.';
    }

    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Veuillez rédiger un message d’au moins 10 caractères.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const encodedQuery = encodeURIComponent(mapQuery.trim() || 'Casablanca, Maroc');
  const dynamicEmbedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  const whatsappDirectHref = GYM_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${GYM_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        `Bonjour BESTFORME,\nNom : ${values.name}\nTéléphone : ${values.phone}\nObjet : ${values.subject}\nMessage : ${values.message}`
      )}`
    : null;

  const subjectOptions = [
    'Renseignement général',
    ...MEMBERSHIPS.map((m) => m.name),
    'Coaching personnalisé',
    'Visite du club à Casablanca',
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-white border-t border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold tracking-widest text-[#CA8A04] uppercase mb-3">
            Contact &amp; Inscription
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-950 mb-4 leading-[1.02]">
            Rejoignez BESTFORME à Casablanca
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            Une question sur nos formules, nos disciplines ou une visite des installations ?
            Écrivez-nous directement via le formulaire ci-dessous.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Colonne gauche : Coordonnées & Carte Google Maps configurable */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF9F5] border border-zinc-200 rounded-sm p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#CA8A04] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Adresse
                  </h3>
                  <p className="text-sm text-zinc-900 leading-relaxed">
                    {GYM_CONFIG.contact.address}
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#CA8A04] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Téléphone
                  </h3>
                  {GYM_CONFIG.contact.phone ? (
                    <a
                      href={`tel:${GYM_CONFIG.contact.phone}`}
                      className="text-sm text-zinc-900 hover:text-[#CA8A04] transition-colors tabular-nums"
                    >
                      {GYM_CONFIG.contact.phone}
                    </a>
                  ) : (
                    <p className="text-sm text-zinc-700">{GYM_CONFIG.contact.phoneDisplay}</p>
                  )}
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#CA8A04] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    E-mail
                  </h3>
                  {GYM_CONFIG.contact.email ? (
                    <a
                      href={`mailto:${GYM_CONFIG.contact.email}`}
                      className="text-sm text-zinc-900 hover:text-[#CA8A04] transition-colors"
                    >
                      {GYM_CONFIG.contact.email}
                    </a>
                  ) : (
                    <p className="text-sm text-zinc-700">{GYM_CONFIG.contact.emailDisplay}</p>
                  )}
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#CA8A04] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    Horaires d&apos;ouverture
                  </h3>
                  <dl className="space-y-1.5 text-sm">
                    {GYM_CONFIG.contact.hours.map((slot) => (
                      <div key={slot.days} className="flex justify-between gap-4">
                        <dt className="text-zinc-800 font-medium">{slot.days}</dt>
                        <dd className="text-zinc-600 tabular-nums text-right">{slot.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Carte Google Maps à emplacement configurable */}
            <div className="bg-[#FAF9F5] border border-zinc-200 rounded-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-zinc-200 flex flex-wrap items-center justify-between gap-3 bg-white">
                <div>
                  <h3 className="text-sm font-bold text-zinc-950">Localisation Casablanca</h3>
                  <p className="text-xs text-zinc-500">Emplacement configurable sur Google Maps</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowEmbedMap((prev) => !prev)}
                    className="px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-[#FAF9F5] hover:bg-zinc-100 border border-zinc-300 rounded-sm transition-colors cursor-pointer"
                  >
                    {showEmbedMap ? 'Masquer la carte' : 'Afficher la carte'}
                  </button>
                  <a
                    href={externalMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <span>Ouvrir</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="px-5 py-3 border-b border-zinc-200 bg-[#FAF9F5]">
                <label htmlFor="map-location-input" className="sr-only">
                  Rechercher un quartier ou une adresse à Casablanca
                </label>
                <input
                  id="map-location-input"
                  type="text"
                  value={mapQuery}
                  onChange={(e) => setMapQuery(e.target.value)}
                  placeholder="Ex. Maarif, Casablanca, Maroc"
                  className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 focus:border-[#EAB308] text-zinc-900 placeholder:text-zinc-400 rounded-sm focus:outline-none"
                />
              </div>

              {showEmbedMap ? (
                <div className="relative h-64 w-full bg-zinc-100">
                  <iframe
                    title="Carte Google Maps — BESTFORME Casablanca"
                    src={dynamicEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="p-6 text-center bg-[#FAF9F5]">
                  <MapPin className="w-6 h-6 text-[#CA8A04] mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm text-zinc-700 mb-3">{mapQuery || GYM_CONFIG.city}</p>
                  <a
                    href={externalMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#CA8A04] hover:underline"
                  >
                    <span>Voir l&apos;itinéraire sur Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Colonne droite : Formulaire de contact validé */}
          <div className="lg:col-span-7 bg-[#FAF9F5] border border-zinc-200 rounded-sm p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-12 h-12 text-emerald-600 mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-3xl font-bold uppercase text-zinc-950 mb-3">
                  Demande enregistrée
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed mb-6">
                  Merci <strong className="text-zinc-950">{values.name}</strong>. Votre demande
                  concernant <strong className="text-zinc-950">{values.subject}</strong> a bien été
                  prise en compte par notre formulaire.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  {whatsappDirectHref && (
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-sm transition-colors"
                    >
                      <span>Envoyer aussi via WhatsApp</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setValues({
                        name: '',
                        phone: '',
                        email: '',
                        subject: 'Renseignement général',
                        message: '',
                      });
                    }}
                    className="w-full sm:w-auto px-5 py-3 text-sm font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] rounded-sm transition-colors cursor-pointer"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                      placeholder="Votre nom et prénom"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-600'
                          : 'border-zinc-300 focus:border-[#EAB308]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2"
                    >
                      Téléphone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      placeholder="+212 6 XX XX XX XX"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-600'
                          : 'border-zinc-300 focus:border-[#EAB308]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2"
                    >
                      Adresse e-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      placeholder="vous@exemple.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-600'
                          : 'border-zinc-300 focus:border-[#EAB308]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2"
                    >
                      Formule ou discipline
                    </label>
                    <select
                      id="contact-subject"
                      value={values.subject}
                      onChange={(e) => setValues({ ...values, subject: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-white border border-zinc-300 focus:border-[#EAB308] rounded-sm text-zinc-950 focus:outline-none transition-colors"
                    >
                      {!subjectOptions.includes(values.subject) && (
                        <option value={values.subject}>{values.subject}</option>
                      )}
                      {subjectOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="Précisez vos objectifs, vos disponibilités ou vos questions sur nos abonnements..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-600'
                        : 'border-zinc-300 focus:border-[#EAB308]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-zinc-500">
                    * Champs obligatoires. Réponse rapide par notre équipe à Casablanca.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-zinc-950 bg-[#FACC15] hover:bg-[#EAB308] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                  >
                    <span>Envoyer la demande</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
