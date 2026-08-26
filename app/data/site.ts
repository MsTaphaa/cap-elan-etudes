export const WHATSAPP_NUMBER = "212606602326";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type PackOffer = {
  id: "essentiel" | "serenite" | "vip";
  name: string;
  price: string;
  priceValue: number;
  description: string;
  detail: string;
  features: string[];
  featured?: boolean;
};

export const packOffers: PackOffer[] = [
  {
    id: "essentiel",
    name: "Essentiel",
    price: "900",
    priceValue: 900,
    description: "Pour définir votre stratégie et organiser le dossier à partir de documents que vous préparez.",
    detail: "Stratégie, checklist et paramétrage du dossier. La création du CV, des motivations et des autres documents n’est pas incluse.",
    features: [
      "Audit du dossier et des relevés",
      "Stratégie de 7 choix de formation",
      "Checklist des documents à préparer",
      "Paramétrage Études en France",
    ],
  },
  {
    id: "serenite",
    name: "Sérénité",
    price: "1 500",
    priceValue: 1500,
    description: "Un suivi renforcé pour sécuriser chaque étape jusqu’aux réponses.",
    detail: "Accompagnement incluant la création du CV, des lettres de motivation et des autres documents de candidature nécessaires.",
    features: [
      "Tout le Pack Essentiel",
      "Création du CV et des motivations",
      "Préparation des documents requis",
      "Relecture finale avant soumission",
      "Suivi des pièces et des échéances",
      "Support WhatsApp prioritaire",
    ],
    featured: true,
  },
  {
    id: "vip",
    name: "Excellence VIP",
    price: "2 500",
    priceValue: 2500,
    description: "Un suivi de bout en bout, de la candidature jusqu’au départ.",
    detail: "Accompagnement complet incluant la création du CV, des motivations et des documents nécessaires, jusqu’au départ.",
    features: [
      "Tout le Pack Sérénité",
      "Suivi personnalisé jusqu’au départ",
      "Dossier France-Visas et rendez-vous",
      "Audit financier et aide au logement",
    ],
  },
];
