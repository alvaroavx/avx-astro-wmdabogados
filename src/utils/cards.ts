export type CardRoute = {
  path: string;
  label: string;
  shortLabel: string;
};

export const CARD_ROUTES: CardRoute[] = [
  { path: "/", label: "Inicio", shortLabel: "Inicio" },
  { path: "/nosotros", label: "La firma", shortLabel: "La firma" },
  { path: "/equipo", label: "Equipo", shortLabel: "Equipo" },
  { path: "/areas", label: "Áreas", shortLabel: "Áreas" },
  { path: "/contacto", label: "Contacto", shortLabel: "Contacto" },
];

export const BROCHURE_URL = "/docs/brochure.pdf";
