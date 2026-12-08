import type { StaticImageData } from "next/image";
import jus from "@/assets/realisations/visuel-jus-gingembre.jpg";
import parfumerie from "@/assets/realisations/affiche-bs-parfumerie.jpg";
import colombe from "@/assets/realisations/affiche-la-colombe.jpg";
import loca from "@/assets/realisations/banniere-loca-creation.jpg";
import tamarin from "@/assets/realisations/etiquette-tamarin.jpg";
import stylos from "@/assets/realisations/stylos.jpg";
import banniere from "@/assets/realisations/banniere-publicitaire.jpg";
import casquette from "@/assets/realisations/casquette.jpg";
import badges from "@/assets/realisations/badges.jpg";
import gourde from "@/assets/realisations/gourde-vetements.jpg";
import supports from "@/assets/realisations/supports-photo.jpg";
import carnets from "@/assets/realisations/carnets.jpg";
import trophee from "@/assets/realisations/trophee.jpg";
import vBanderole from "@/assets/realisations/imprimerie-video-01.jpg";
import vMaillot from "@/assets/realisations/imprimerie-video-02.jpg";
import vRollups from "@/assets/realisations/imprimerie-video-04.jpg";
import vTasse from "@/assets/realisations/serigraphie-video-01.jpg";
import vSachets from "@/assets/realisations/serigraphie-video-02.jpg";
import vNoel from "@/assets/realisations/serigraphie-video-04.jpg";
import vAtelier from "@/assets/realisations/serigraphie-video-06.jpg";
import vPorteCles from "@/assets/realisations/serigraphie-video-07.jpg";
import vTrophees from "@/assets/realisations/serigraphie-video-08.jpg";

export type Category = "graphisme" | "serigraphie" | "imprimerie";

export const categoryLabels: Record<Category, string> = {
  graphisme: "Graphisme",
  serigraphie: "Sérigraphie",
  imprimerie: "Imprimerie",
};

export type Work = {
  id: string;
  title: string;
  category: Category;
  /** Image affichée (ou vignette si c'est une vidéo). */
  image: StaticImageData;
  alt: string;
  video?: string;
  description?: string;
};

const v = (name: string) => `/videos/${name}.mp4`;

/** L'ordre de ce tableau est l'ordre d'affichage. Les titres sont descriptifs : à valider avec la cliente. */
export const works: Work[] = [
  { id: "parfumerie", title: "Affiche BS Parfumerie", category: "graphisme", image: parfumerie, alt: "Affiche violette de BS Parfumerie avec une femme se parfumant et des flacons" },
  { id: "badges", title: "Badges scolaires", category: "imprimerie", image: badges, alt: "Écussons ronds bleus et orange d'une école bilingue, tenus en main" },
  { id: "casquette", title: "Casquette personnalisée", category: "serigraphie", image: casquette, alt: "Casquette grise avec un prénom en lettres jaunes" },
  { id: "noel", title: "Tee-shirts de Noël", category: "serigraphie", image: vNoel, video: v("serigraphie-video-04"), alt: "Tee-shirts blancs avec un Père Noël et des prénoms" },
  { id: "jus", title: "Visuel jus de gingembre", category: "graphisme", image: jus, alt: "Étiquette ronde B'Nette Foods pour un jus de gingembre" },
  { id: "maillot", title: "Encadrement d'un maillot", category: "imprimerie", image: vMaillot, video: v("imprimerie-video-02"), alt: "Maillot de football encadré sous verre" },
  { id: "trophee", title: "Trophée Miss Talent", category: "serigraphie", image: trophee, alt: "Trophée imprimé Miss Talent Abomey-Calavi 2026" },
  { id: "colombe", title: "Affiche salon La Colombe", category: "graphisme", image: colombe, alt: "Affiche du salon de beauté La Colombe avec modèles de coiffures" },
  { id: "stylos", title: "Bics personnalisés", category: "serigraphie", image: stylos, alt: "Stylos blancs et verts marqués au logo d'une structure" },
  { id: "atelier", title: "Impression de tee-shirts à l'atelier", category: "serigraphie", image: vAtelier, video: v("serigraphie-video-06"), alt: "Deux personnes impriment des tee-shirts bleus avec un écran de sérigraphie" },
  { id: "tamarin", title: "Étiquette boisson de tamarin", category: "graphisme", image: tamarin, alt: "Étiquette ronde orange pour une boisson de tamarin" },
  { id: "rollups", title: "Kakémonos IMeN", category: "imprimerie", image: vRollups, video: v("imprimerie-video-04"), alt: "Plusieurs kakémonos imprimés pour l'école IMeN" },
  { id: "gourde", title: "Gourde et vêtements nominatifs", category: "serigraphie", image: gourde, alt: "Gourde bleue et vêtements sombres marqués de prénoms" },
  { id: "tasse", title: "Tasse avec photo et message", category: "serigraphie", image: vTasse, video: v("serigraphie-video-01"), alt: "Tasse blanche personnalisée avec une photo et un message d'anniversaire" },
  { id: "supports", title: "Cadres photo personnalisés", category: "imprimerie", image: supports, alt: "Supports rigides à bord doré imprimés avec des photos" },
  { id: "carnets", title: "Carnets nominatifs", category: "serigraphie", image: carnets, alt: "Carnets rouge et jaune personnalisés avec des noms" },
  { id: "banniere", title: "Bâche publicitaire", category: "imprimerie", image: banniere, alt: "Grande bâche rose et blanche d'un centre de beauté" },
  { id: "trophees-video", title: "Série de trophées", category: "serigraphie", image: vTrophees, video: v("serigraphie-video-08"), alt: "Plusieurs trophées imprimés pour un concours" },
  { id: "banderole", title: "Banderole de salon de coiffure", category: "imprimerie", image: vBanderole, video: v("imprimerie-video-01"), alt: "Longue banderole d'un salon de tresse et coiffure" },
  { id: "loca", title: "Bannière Loca Creation", category: "graphisme", image: loca, alt: "Bannière horizontale Loca Creation présentant ses articles" },
  { id: "sachets", title: "Sachets imprimés", category: "serigraphie", image: vSachets, video: v("serigraphie-video-02"), alt: "Sachets blancs imprimés en doré" },
  { id: "porte-cles", title: "Porte-clés souvenirs", category: "serigraphie", image: vPorteCles, video: v("serigraphie-video-07"), alt: "Nombreux porte-clés ronds imprimés" },
];

export const getWork = (id: string) => works.find((w) => w.id === id)!;
