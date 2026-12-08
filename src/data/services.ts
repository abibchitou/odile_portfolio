import { getWork, type Category } from "./portfolio";

export const services: { id: Category; title: string; text: string; items: string[]; work: string }[] = [
  {
    id: "graphisme",
    title: "Graphisme",
    text: "Nous créons des visuels numériques prêts pour l'impression, adaptés à votre activité.",
    items: ["Logos d'entreprise", "Cartes de visite", "Cartes de tontine", "Flyers", "Visuels publicitaires", "Supports de communication"],
    work: "colombe",
  },
  {
    id: "serigraphie",
    title: "Sérigraphie",
    text: "Nous personnalisons vos objets et vêtements, à votre nom ou à vos couleurs.",
    items: ["Habits et vêtements", "Casquettes", "Tasses", "Gourdes", "Bics", "Autres supports personnalisables"],
    work: "atelier",
  },
  {
    id: "imprimerie",
    title: "Imprimerie",
    text: "Nous imprimons vos supports de communication. Précisez-nous le format et la quantité souhaités.",
    items: ["Supports de communication", "Bâches et banderoles", "Kakémonos", "Badges"],
    work: "rollups",
  },
].map((s) => ({ ...s, id: s.id as Category }));

export const serviceImage = (id: string) => getWork(id);
