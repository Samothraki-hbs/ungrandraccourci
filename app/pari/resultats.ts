import type { Resultats } from "@/lib/pari-scoring";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LES VRAIS CHIFFRES DU BOX-OFFICE
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Chaque ligne vaut `null` tant que le résultat n’est pas connu.
 *
 *  ➜ POUR PUBLIER UN RÉSULTAT : remplacez `null` par le nombre d’entrées.
 *    Exemple :  halles_9h: 47,
 *
 *  Dès qu’une ligne porte un nombre, la page /pari publie automatiquement
 *  le classement de cette question (pseudo, pronostic, points gagnés) et
 *  ajoute ces points au classement général. Rien d’autre à faire.
 *
 *  ⚠️ Écrivez le nombre sans espace ni séparateur de milliers :
 *     250000  ✅        250 000  ❌        "250000"  ❌
 *
 *  Même principe que app/presse/data.ts : ce fichier est fait pour être
 *  modifié à la main, sans toucher au reste du code.
 */
export const resultats: Resultats = {
  /** Séance de 9h à l’UGC Ciné Cité Les Halles, le jour de la sortie. */
  halles_9h: null,

  /** Entrées France le mercredi 12 août 2026. */
  premier_jour: null,

  /** Entrées France cumulées sur la première semaine. */
  premiere_semaine: null,

  /** Entrées France sur toute la carrière du film en salles. */
  total: null,
};
