export type GaleriePhoto = {
  /** Fichiers /images/centre/galerie/{slug}-m.webp (mosaïque) et {slug}-l.webp (agrandissement) */
  slug: string;
  alt: string;
};

// Ordre des photos dans la mosaïque : 1 et 3 en hauteur, 2 en largeur, 4 et 5 plus petites.
export const galeries: Record<"accueil" | "specialites" | "equipes" | "infos" | "rendezVous", GaleriePhoto[]> = {
  accueil: [
    { slug: "entree", alt: "Porte d'entrée du centre Orthopole et son jardin" },
    { slug: "accueil", alt: "Comptoir d'accueil du centre" },
    { slug: "salle-attente", alt: "Salle d'attente" },
    { slug: "salle-attente-oeuvre", alt: "Salle d'attente et son œuvre murale" },
    { slug: "salle-reathletisation", alt: "Salle de réathlétisation" },
  ],
  specialites: [
    { slug: "espalier", alt: "Espalier et rack de la salle de réathlétisation" },
    { slug: "plateau-sport", alt: "Plateau de réathlétisation" },
    { slug: "salle-de-soins", alt: "Salle de soins lumineuse" },
    { slug: "halteres", alt: "Haltères de la salle de réathlétisation" },
    { slug: "kettlebells", alt: "Kettlebells de la salle de réathlétisation" },
  ],
  equipes: [
    { slug: "couloir", alt: "Couloir menant à l'entrée du centre" },
    { slug: "salle-attente-verriere", alt: "Salle d'attente derrière la verrière" },
    { slug: "fauteuils", alt: "Fauteuils de la salle d'attente" },
    { slug: "accueil-verriere", alt: "Accueil vu à travers la verrière" },
    { slug: "decoration", alt: "Décoration de la salle d'attente" },
  ],
  infos: [
    { slug: "totem", alt: "Totem Orthopole à l'entrée, Drève Richelle 33" },
    { slug: "facade-jardin", alt: "Façade du centre et son jardin" },
    { slug: "porte-entree", alt: "Porte d'entrée du centre" },
    { slug: "facade", alt: "Façade du centre Orthopole" },
    { slug: "signaletique", alt: "Signalétique intérieure du centre" },
  ],
  rendezVous: [
    { slug: "comptoir-accueil", alt: "Comptoir d'accueil" },
    { slug: "accueil-portes", alt: "Accueil vu depuis l'entrée" },
    { slug: "fauteuil", alt: "Fauteuil de la salle d'attente" },
    { slug: "luminaires", alt: "Luminaires de l'accueil" },
    { slug: "comptoir", alt: "Comptoir d'accueil et sa plante" },
  ],
};
