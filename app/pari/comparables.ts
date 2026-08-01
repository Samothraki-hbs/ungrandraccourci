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
    note: "Premier long métrage français, sortie limitée",
  },
  {
    titre: "La Pampa",
    entrees: null,
    note: "",
  },
  {
    titre: "Vingt Dieux",
    entrees: null,
    note: "",
  },
  {
    titre: "Le sens de la fête",
    entrees: null,
    note: "Grosse comédie française",
  },
  {
    titre: "Marsupilami",
    entrees: null,
    note: "Blockbuster familial",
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
