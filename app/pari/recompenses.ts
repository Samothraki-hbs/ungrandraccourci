/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LES RÉCOMPENSES DES DIX PREMIERS
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  ➜ POUR MODIFIER LES LOTS : éditez la liste ci-dessous.
 *  ➜ POUR MASQUER TOUTE LA SECTION : videz la liste (`export const
 *    recompenses: Recompense[] = [];`). Rien ne s’affichera sur /pari.
 *
 *  `rang` sert uniquement de libellé (« 1ᵉʳ », « 2ᵉ–3ᵉ »…) : la répartition
 *  exacte reste une décision humaine, elle n’est pas calculée par le code.
 */

export type Recompense = {
  rang: string;
  lot: string;
};

export const recompenses: Recompense[] = [
  { rang: "1ᵉʳ", lot: "Une visio ou un verre avec toi !" },
  { rang: "2ᵉ – 5ᵉ", lot: "Un t-shirt du film et une affiche dédicacée" },
  { rang: "4ᵉ – 10ᵉ", lot: "Une carte postale du film décicadée" },
];

/**
 * Nombre de parieurs récompensés. Sert à mettre en avant le haut du
 * classement général.
 */
export const NB_RECOMPENSES = 10;
