export const company = {
  name: "ODIA SERVICES PLUS",
  slogan: "Donnez vie à vos idées.",
  city: "Abomey-Calavi",
  country: "Bénin",
  email: "odilegns@gmail.com",
  phones: ["0160060287", "0149209528", "0150901809"],
};

/** Numéro WhatsApp officiel, au format international sans « + ». À modifier ici uniquement. */
export const WHATSAPP_NUMBER = "2290160060287";

/** Réseaux sociaux : à remplir quand les comptes officiels seront fournis. */
export const socials: { label: string; href: string }[] = [];

export const formatPhone = (p: string) => p.replace(/(\d{2})(?=\d)/g, "$1 ");
export const telHref = (p: string) => `tel:+229${p}`;
export const whatsappHref = (message = "Bonjour ODIA SERVICES PLUS, je souhaite parler d'un projet.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const nav = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "services", label: "Services" },
  { id: "realisations", label: "Réalisations" },
  { id: "contact", label: "Contact" },
];
