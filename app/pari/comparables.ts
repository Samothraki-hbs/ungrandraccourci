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
    titre: "L’épreuve du feu",
    entrees: 123000,
    note: "Premier long métrage, sortie limitée",
  },
  {
    // JP Box-Office (fiche 24426). AlloCiné affiche 184 957, son tableau
    // hebdomadaire s’arrêtant avant la fin de l’exploitation.
    titre: "La Pampa",
    entrees: 197961,
    note: "Antoine Chevrollier, 2025 — premier film, Semaine de la critique",
  },
  {
    // AlloCiné (fiche 311910), cumul arrêté en octobre 2025.
    titre: "Vingt Dieux",
    entrees: 955519,
    note: "Louise Courvoisier, 2024 — César du meilleur premier film",
  },
  {
    // JP Box-Office et AlloCiné concordent.
    titre: "Le sens de la fête",
    entrees: 3020694,
    note: "Nakache & Toledano, 2017 — grosse comédie française",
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
    note: "Philippe Lacheau, 2026 — carton de l’année, encore en salles",
  },
];

/** Les repères réellement publiables, du plus petit au plus grand. */
export function comparablesPublies(): Array<Comparable & { entrees: number }> {
  return comparables
    .filter(
      (c): c is Comparable & { entrees: number } =>
        typeof c.entrees === "number" && Number.isFinite(c.entrees) && c.entrees > 0
    )
    .sort((a, b) => a.entrees - b.entrees);
}
