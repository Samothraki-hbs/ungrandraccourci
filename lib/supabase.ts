/**
 * Client Supabase partagé (lecture publique, clé anon).
 *
 * IMPORTANT — le client est créé PARESSEUSEMENT.
 *
 * Ce module faisait auparavant `createClient(process.env.X!, process.env.Y!)`
 * au niveau du module. Conséquence : dès qu’une variable d’environnement
 * manquait, l’import du module levait « supabaseUrl is required » et
 * `next build` échouait pour le site ENTIER (« Failed to collect page data
 * for /billets »), pas seulement pour les pages qui parlent à Supabase. Un
 * oubli de variable dans le tableau de bord de déploiement cassait donc la
 * mise en ligne de tout le site.
 *
 * Désormais :
 *   - rien n’est construit au chargement du module ;
 *   - `getSupabase()` renvoie `null` quand la configuration manque, ce qui
 *     permet aux nouveaux appelants de dégrader proprement ;
 *   - l’export `supabase` reste disponible pour le code existant : il délègue
 *     au vrai client s’il existe, sinon à un client de repli dont chaque
 *     requête se résout en `{ data: null, error }`. Les pages affichent alors
 *     leur message d’erreur habituel au lieu de faire tomber le build.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** `undefined` = pas encore tenté ; `null` = indisponible. */
let cached: SupabaseClient | null | undefined;

/**
 * Le client Supabase, ou `null` si les variables d’environnement manquent ou
 * sont invalides. Ne lève jamais. À préférer à l’export `supabase` : il rend
 * l’absence de configuration visible et forçe l’appelant à la traiter.
 */
export function getSupabase(): SupabaseClient | null {
  if (cached !== undefined) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    cached = null;
    return cached;
  }

  try {
    cached = createClient(url, key);
  } catch {
    // URL malformée : createClient lève — mais à l’appel, jamais à l’import.
    cached = null;
  }

  return cached;
}

/* ------------------------------------------------------------------ */
/* Client de repli : toute requête échoue proprement                   */
/* ------------------------------------------------------------------ */

const UNCONFIGURED_ERROR = {
  message:
    "Le service de données n’est pas configuré. Merci de réessayer plus tard.",
  details: "NEXT_PUBLIC_SUPABASE_URL ou NEXT_PUBLIC_SUPABASE_ANON_KEY manque.",
  hint: "",
  // Volontairement différent de « 23505 » : ce n’est pas un doublon.
  code: "supabase_unconfigured",
  name: "SupabaseUnconfiguredError",
};

/**
 * Objet chaînable : n’importe quelle suite d’appels (`.from().select()
 * .order()`, `.from().insert()`, …) renvoie le même objet, et l’attendre
 * donne `{ data: null, error }` — exactement la forme qu’un appelant
 * Supabase sait déjà traiter.
 */
function makeUnconfiguredClient(): SupabaseClient {
  const result = { data: null, error: UNCONFIGURED_ERROR };

  const chain: unknown = new Proxy(function unconfigured() {} as object, {
    get(_target, prop) {
      // `await` sur le maillon courant → { data: null, error }.
      if (prop === "then") {
        return (
          onFulfilled?: ((value: typeof result) => unknown) | null,
          onRejected?: ((reason: unknown) => unknown) | null
        ) => Promise.resolve(result).then(onFulfilled, onRejected);
      }
      // Les symboles (inspection, itération…) ne doivent pas renvoyer le
      // proxy : cela ferait boucler console.log ou un spread.
      if (typeof prop === "symbol") return undefined;
      return chain;
    },
    apply() {
      return chain;
    },
  });

  return chain as SupabaseClient;
}

let unconfiguredClient: SupabaseClient | undefined;

/* ------------------------------------------------------------------ */
/* Export historique                                                    */
/* ------------------------------------------------------------------ */

/**
 * Façade paresseuse conservée pour le code existant
 * (`app/billets/page.tsx`, `app/components/Newsletter.tsx`).
 *
 * Le vrai client n’est construit qu’au premier accès à une propriété, donc
 * jamais pendant la collecte des pages par `next build`.
 */
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client =
      getSupabase() ?? (unconfiguredClient ??= makeUnconfiguredClient());

    // `client` (et non le proxy) sert de receveur : les accesseurs internes
    // de supabase-js doivent voir le vrai objet.
    const value = Reflect.get(client as object, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
