/**
 * Limiteur de débit en mémoire, volontairement minimal.
 *
 * Il sert à empêcher qu’un seul client remplisse la table des paris en
 * quelques secondes. Ce n’est PAS une protection de sécurité forte :
 * l’état vit dans le processus, donc chaque instance serverless a son
 * propre compteur et un redéploiement le remet à zéro. La vraie borne
 * dure est côté base (contraintes + droits d’écriture), voir
 * `supabase/migrations/0001_pari.sql`.
 *
 * Aucune dépendance, aucune E/S : le module reste importable partout.
 */

export type RateLimitOptions = {
  /** Nombre d’appels autorisés dans la fenêtre. */
  limit: number;
  /** Longueur de la fenêtre glissante, en millisecondes. */
  windowMs: number;
};

export type RateLimitResult =
  | { ok: true; remaining: number }
  | { ok: false; retryAfterSeconds: number };

/** Horodatages des appels récents, par clé (adresse IP en pratique). */
const hitsByKey = new Map<string, number[]>();

/** Garde-fou mémoire : au-delà, on purge les clés devenues inactives. */
const MAX_KEYS = 10_000;

function prune(cutoff: number): void {
  for (const [key, hits] of hitsByKey) {
    if (hits.length === 0 || hits[hits.length - 1] <= cutoff) {
      hitsByKey.delete(key);
    }
  }
}

/**
 * Consomme un jeton pour `key`. `now` est injectable pour les tests.
 * Retourne `ok: false` avec le délai d’attente si le quota est atteint.
 */
export function rateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions,
  now: number = Date.now()
): RateLimitResult {
  const cutoff = now - windowMs;
  const hits = (hitsByKey.get(key) ?? []).filter(
    (timestamp) => timestamp > cutoff
  );

  if (hits.length >= limit) {
    hitsByKey.set(key, hits);
    const oldest = hits[0];
    return {
      ok: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((oldest + windowMs - now) / 1000)
      ),
    };
  }

  hits.push(now);
  hitsByKey.set(key, hits);

  if (hitsByKey.size > MAX_KEYS) prune(cutoff);

  return { ok: true, remaining: limit - hits.length };
}

/** Réinitialise le compteur (tests). */
export function resetRateLimit(): void {
  hitsByKey.clear();
}
