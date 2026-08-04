/**
 * ─────────────────────────────────────────────────────────────────────────
 *  POINTS DE COMPARAISON — combien d’entrées fait un film en France ?
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Personne ne sait spontanément si 100 000 entrées, c’est beaucoup ou peu.
 *  Ces repères donnent une échelle avant de parier.
 *
 *  ➜ POUR AJOUTER UN FILM : ajoutez une ligne avec son nombre d’entrées
 *    France. Écrivez le nombre sans espace ni séparateur de milliers.
 *
 *      { titre: "La Pampa", entrees: 250000, note: "Premier film, 2025" },
 *
 *  ➜ Les films dont `entrees` vaut `null` ne sont PAS affichés : la ligne
 *    reste ici en attente du vrai chiffre. On préfère afficher trois repères
 *    exacts que cinq dont deux sont inventés.
 *
 *  Les films sont triés automatiquement du plus petit au plus grand.
 */

export type Comparable = {
  titre: string;
  /** Entrées France, ou `null` tant que le chiffre n’est pas confirmé. */
  entrees: number | null;
  /** Une ligne de contexte : année, genre, ce qu’il faut retenir. */
  note: string;
};

export const comparables: Comparable[] = [
  {
    titre: "Falcon Lake",
    entrees: 30434,
    note: "Premier long-métrage de Charlotte Le Bon, sélection à la Quizaine des cinéastes 2022",
  },

  {
    titre: "Baise-en-ville",
    entrees: 92244,
    note: "Long-métrage de Martin Jauvat, séléction à la Semaine de la critique 2025",
  },
  {
    titre: "L’épreuve du feu",
    entrees: 126000,
    note: "Premier long-métrage d'Aurélien Peyre, avec Anja Verderosa, Félix Levebvre",
  },

  {
    // AlloCiné (fiche 311910), cumul arrêté en octobre 2025.
    titre: "Vingt Dieux",
    entrees: 955519,
    note: "Premier long-métrage de Louise Courvoisier, César du meilleur premier film 2025",
  },
  {
    // JP Box-Office et AlloCiné concordent.
    titre: "Le sens de la fête",
    entrees: 3020694,
    note: "Film d'Olivier Nakache et Éric Toledano, grande comédie française",
  },
  {
    // Marsupilami de Philippe Lacheau, sorti le 4 février 2026 — celui que
    // tout le monde a en tête cet été. Chiffre AlloCiné (fiche 317669) au
    // 22 juillet 2026 : le film est ENCORE EN SALLES, le total continue de
    // monter. À rafraîchir, ou à figer une fois l’exploitation terminée.
    //
    // S’il s’agissait du Marsupilami d’Alain Chabat (2012), le chiffre est
    // de 5 304 366 entrées (JP Box-Office, fiche 11794).
    titre: "Marsupilami",
    entrees: 6146396,
    note: "Film de Philippe Lacheau, comédie familiale, plus gros succès de 2026 à jour",
  },
];

/** Les repères réellement publiables, du plus petit au plus grand. */
export function comparablesPublies(): Array<Comparable & { entrees: number }> {
  return comparables
    .filter(
      (c): c is Comparable & { entrees: number } =>
        typeof c.entrees === "number" &&
        Number.isFinite(c.entrees) &&
        c.entrees > 0,
    )
    .sort((a, b) => a.entrees - b.entrees);
}
