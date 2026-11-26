export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  category: 'force' | 'cardio' | 'coaching';
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string | null; // Laisser null pour afficher « Contactez-nous pour connaître nos tarifs »
  recommended?: boolean;
  summary: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'espaces' | 'equipements' | 'entrainements';
  categoryLabel: string;
  image: string;
  alt: string;
}

export interface CoachItem {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  alt: string;
}

/**
 * CONFIGURATION CENTRALE DE BESTFORME (CASABLANCA)
 * Modifiez librement les coordonnées, tarifs, coachs et liens ci-dessous.
 */
export const GYM_CONFIG = {
  brandName: 'BESTFORME',
  city: 'Casablanca',
  country: 'Maroc',
  hero: {
    title: 'Repousse tes limites. Deviens plus fort.',
    subtitle: 'Bienvenue chez BESTFORME, votre destination fitness à Casablanca.',
    slides: [
      {
        image: '/src/assets/images/hero_new_power_1795705778551.jpg',
        alt: 'Intérieur moderne et équipé de la salle de sport BESTFORME à Casablanca',
        label: 'Plateau principal & Racks olympiques',
      },
      {
        image: '/src/assets/images/hero_strength_floor_1795706543412.jpg',
        alt: 'Zone de musculation et charges libres chez BESTFORME',
        label: 'Espace musculation & charges libres',
      },
      {
        image: '/src/assets/images/hero_cardio_rig_1795706543672.jpg',
        alt: 'Studio cardio training et piste fonctionnelle BESTFORME',
        label: 'Zone cardio & entraînement fonctionnel',
      },
    ],
  },
  about: {
    image: '/src/assets/images/about_new_power_1795705783537.jpg',
    imageAlt: 'Espace de musculation et entraînement fonctionnel chez BESTFORME',
    values: [
      {
        title: 'Performance durable',
        description:
          'Des zones d’entraînement pensées pour progresser étape par étape, quel que soit votre niveau de départ.',
      },
      {
        title: 'Matériel professionnel',
        description:
          'Des machines guidées, charges libres calibrées et espaces cardio sélectionnés pour leur précision et leur sécurité.',
      },
      {
        title: 'Suivi humain',
        description:
          'Une équipe attentive présente sur le plateau pour corriger les postures, structurer vos séances et entretenir votre motivation.',
      },
    ],
  },
  contact: {
    // Renseignez ici les coordonnées réelles de la salle
    address: 'Adresse à renseigner — Casablanca, Maroc',
    phone: '', // Exemple : '+212 6 00 00 00 00'
    phoneDisplay: 'Numéro de téléphone à renseigner',
    email: '', // Exemple : 'contact@newpower-casablanca.ma'
    emailDisplay: 'Adresse e-mail à renseigner',
    hours: [
      { days: 'Lundi – Vendredi', time: 'Horaires à renseigner' },
      { days: 'Samedi', time: 'Horaires à renseigner' },
      { days: 'Dimanche', time: 'Horaires à renseigner' },
    ],
    // Format international sans "+" ni espaces pour wa.me (ex. '212600000000')
    whatsappNumber: '',
    whatsappDefaultMessage:
      'Bonjour BESTFORME, je souhaite obtenir des renseignements sur vos abonnements à Casablanca.',
    // Emplacement Google Maps configurable (requête ou lien d'intégration)
    mapsQuery: 'Casablanca, Maroc',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=Casablanca,+Maroc&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/',
  },
};

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01.',
    title: 'Équipements modernes',
    description: 'Machines biomécaniques, haltères calibrés et zones cardio nouvelle génération.',
  },
  {
    number: '02.',
    title: 'Coachs professionnels',
    description: 'Encadrement technique rigoureux pour sécuriser vos mouvements et vos progrès.',
  },
  {
    number: '03.',
    title: 'Ambiance motivante',
    description: 'Un club structuré, propre et énergique conçu pour rester concentré sur vos objectifs.',
  },
  {
    number: '04.',
    title: 'Accompagnement personnalisé',
    description: 'Des programmes adaptés à votre rythme, votre morphologie et votre niveau.',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'musculation',
    title: 'Musculation',
    category: 'force',
    categoryLabel: 'Force & Hypertrophie',
    description:
      'Plateau complet de charges libres, barres olympiques et machines guidées pour développer force, volume et symétrie.',
    image: '/src/assets/images/activity_musculation_1795705779742.jpg',
    alt: 'Zone de musculation avec poids et haltères chez BESTFORME',
  },
  {
    id: 'cardio-training',
    title: 'Cardio Training',
    category: 'cardio',
    categoryLabel: 'Endurance & Souffle',
    description:
      'Tapis de course, rameurs et appareils cardiovasculaires pour améliorer votre capacité respiratoire et votre dépense énergétique.',
    image: '/src/assets/images/activity_cardio_1795705780888.jpg',
    alt: 'Espace cardio training équipé de tapis et rameurs chez BESTFORME',
  },
  {
    id: 'fitness',
    title: 'Fitness',
    category: 'cardio',
    categoryLabel: 'Mobilité & Tonus',
    description:
      'Séances dynamiques axées sur l’agilité, la posture et la condition physique générale dans un studio dédié.',
    image: '/src/assets/images/activity_fitness_1795705779834.jpg',
    alt: 'Studio fitness et mobilité chez BESTFORME à Casablanca',
  },
  {
    id: 'renforcement-musculaire',
    title: 'Renforcement musculaire',
    category: 'force',
    categoryLabel: 'Gainage & Stabilité',
    description:
      'Travail ciblé des chaînes musculaires profondes pour prévenir les blessures, gagner en tonicité et renforcer le dos.',
    image: '/src/assets/images/about_new_power_1795705783537.jpg',
    alt: 'Espace de renforcement musculaire et racks chez BESTFORME',
  },
  {
    id: 'coaching-personnalise',
    title: 'Coaching personnalisé',
    category: 'coaching',
    categoryLabel: 'Suivi individuel',
    description:
      'Accompagnement sur mesure avec un coach dédié : bilan initial, planification des séances et correction technique continue.',
    image: '/src/assets/images/activity_coaching_1795705781817.jpg',
    alt: 'Séance de coaching sportif personnalisé chez BESTFORME',
  },
  {
    id: 'entrainement-fonctionnel',
    title: 'Entraînement fonctionnel',
    category: 'coaching',
    categoryLabel: 'Puissance & Athlétisme',
    description:
      'Circuits complets avec kettlebells, cordes ondulatoires, traîneaux et anneaux pour développer explosivité et endurance.',
    image: '/src/assets/images/activity_functional_1795705781247.jpg',
    alt: 'Zone d’entraînement fonctionnel avec rack et piste chez BESTFORME',
  },
];

export const MEMBERSHIPS: MembershipPlan[] = [
  {
    id: 'mensuel',
    name: 'Abonnement Mensuel',
    duration: '1 mois',
    price: null, // Renseigner par ex. '450 MAD / mois' une fois les tarifs confirmés
    summary: 'Liberté totale pour découvrir le club ou s’entraîner sans engagement long.',
    features: [
      'Accès illimité au plateau musculation et cardio',
      'Accès aux espaces fonctionnel et fitness',
      'Vestiaires et casiers sécurisés',
      'Accueil et orientation initiale',
    ],
  },
  {
    id: 'trimestriel',
    name: 'Abonnement Trimestriel',
    duration: '3 mois',
    price: null,
    summary: 'Le format idéal pour installer une routine régulière et observer de premiers résultats.',
    features: [
      'Accès illimité à toutes les zones d’entraînement',
      'Bilan physique de départ avec un coach',
      'Programme d’entraînement structuré',
      'Accès vestiaires et douches privatives',
    ],
  },
  {
    id: 'semestriel',
    name: 'Abonnement Semestriel',
    duration: '6 mois',
    price: null,
    recommended: true,
    summary: 'L’équilibre optimal entre régularité, progression mesurable et accompagnement continu.',
    features: [
      'Accès complet 7j/7 selon les horaires du club',
      'Bilan initial et réévaluation intermédiaire',
      'Plan d’entraînement personnalisé évolutif',
      'Priorité sur les créneaux de coaching',
    ],
  },
  {
    id: 'annuel',
    name: 'Abonnement Annuel',
    duration: '12 mois',
    price: null,
    summary: 'Engagement sur une année complète pour une transformation durable et encadrée.',
    features: [
      'Accès illimité à l’ensemble des installations',
      'Suivi périodique avec notre équipe de coachs',
      'Programmes adaptés à chaque cycle d’entraînement',
      'Tarif préférentiel sur le coaching individuel',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Vue d’ensemble du plateau principal',
    category: 'espaces',
    categoryLabel: 'Espaces',
    image: '/src/assets/images/hero_new_power_1795705778551.jpg',
    alt: 'Plateau principal de musculation et cardio BESTFORME',
  },
  {
    id: 'gal-2',
    title: 'Racks olympiques et piste athlétique',
    category: 'espaces',
    categoryLabel: 'Espaces',
    image: '/src/assets/images/about_new_power_1795705783537.jpg',
    alt: 'Racks de squat en acier brossé et piste d’entraînement',
  },
  {
    id: 'gal-3',
    title: 'Haltères et disques calibrés',
    category: 'equipements',
    categoryLabel: 'Équipements',
    image: '/src/assets/images/activity_musculation_1795705779742.jpg',
    alt: 'Râtelier d’haltères et disques calibrés BESTFORME',
  },
  {
    id: 'gal-4',
    title: 'Zone endurance et ergomètres',
    category: 'equipements',
    categoryLabel: 'Équipements',
    image: '/src/assets/images/activity_cardio_1795705780888.jpg',
    alt: 'Rangée de tapis de course et rameurs modernes',
  },
  {
    id: 'gal-5',
    title: 'Zone d’entraînement fonctionnel',
    category: 'entrainements',
    categoryLabel: 'Entraînements',
    image: '/src/assets/images/activity_functional_1795705781247.jpg',
    alt: 'Athlètes en séance sur la structure fonctionnelle et piste turf',
  },
  {
    id: 'gal-6',
    title: 'Studio fitness et mobilité',
    category: 'entrainements',
    categoryLabel: 'Entraînements',
    image: '/src/assets/images/activity_fitness_1795705779834.jpg',
    alt: 'Espace fitness lumineux avec kettlebells et caissons pliométriques',
  },
];

export const COACHES: CoachItem[] = [
  {
    id: 'coach-1',
    name: 'Nom du coach à renseigner',
    specialty: 'Musculation & Préparation Physique',
    bio: 'Profil, parcours et certifications à compléter selon les informations réelles de votre équipe BESTFORME.',
    image: '/src/assets/images/activity_coaching_1795705781817.jpg',
    alt: 'Coach sportif BESTFORME en studio de musculation',
  },
  {
    id: 'coach-2',
    name: 'Nom du coach à renseigner',
    specialty: 'Fitness, Mobilité & Renforcement',
    bio: 'Spécialité, expérience et approche pédagogique à personnaliser dans le fichier de configuration du club.',
    image: '/src/assets/images/coach_portrait_studio_1795705782161.jpg',
    alt: 'Portrait studio d’une coach fitness BESTFORME',
  },
  {
    id: 'coach-3',
    name: 'Nom du coach à renseigner',
    specialty: 'Entraînement Fonctionnel & Cardio',
    bio: 'Biographie et créneaux de coaching individuel à renseigner avant la mise en ligne finale.',
    image: '/src/assets/images/activity_functional_1795705781247.jpg',
    alt: 'Séance encadrée dans la zone fonctionnelle BESTFORME',
  },
];
