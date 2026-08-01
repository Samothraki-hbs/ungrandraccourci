/**
 * Accès aux données du pari.
 *
 * Source principale : la table Supabase « pari ».
 * Repli (développement local uniquement) : un fichier JSON dans `.data/`,
 * pour que la page reste utilisable sans accès à Supabase.
 *
 * ── Lecture / écriture ────────────────────────────────────────────────────
 * La lecture passe par la clé anon (publique, RLS `select` ouverte).
 * L’ÉCRITURE passe obligatoirement par `SUPABASE_SERVICE_ROLE_KEY`, une
 * variable strictement serveur (jamais `NEXT_PUBLIC_*`, jamais livrée au
 * navigateur). La migration retire le droit d’insertion au rôle anon : le
 * seul chemin d’écriture est donc `app/api/pari/route.ts`, qui vérifie la
 * date de clôture. Sans cela, la clé anon publique permettrait d’insérer un
 * pari gagnant après la publication des vrais chiffres.
 *
 * ── Volume ────────────────────────────────────────────────────────────────
 * Les lectures sont plafonnées (`MAX_PARIS`) : la page est rendue à chaque
 * requête, une table qui gonfle ne doit pas produire une réponse de plusieurs
 * mégaoctets.
 *
 * IMPORTANT — les clients Supabase sont créés PARESSEUSEMENT, à l’intérieur
 * d’une fonction et sous try/catch. Un `createClient(process.env.X!)` au
 * niveau du module fait échouer `next build` du site ENTIER dès qu’une
 * variable d’environnement manque (c’est le cas de `lib/supabase.ts`, que ce
 * module n’importe volontairement pas).
 *
 * Ce module touche au système de fichiers : il ne doit être importé que depuis
 * du code serveur (Server Component ou Route Handler), jamais depuis un
 * composant client.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  DEADLINE_ISO,
  DEADLINE_MS,
  DEFAULT_AVATAR,
  QUESTIONS,
  isAvatarKey,
  type AvatarKey,
  type PariInput,
} from "./pari-scoring";

export type Pari = {
  id: string;
  pseudo: string;
  /** Personnage choisi par le parieur (photo de profil). */
  avatar: AvatarKey;
  halles_9h: number;
  premier_jour: number;
  premiere_semaine: number;
  total: number;
  created_at: string;
};

export type CreatePariResult =
  | { ok: true; pari: Pari }
  | { ok: false; reason: "pseudo_taken" | "invalid" | "unavailable" };

/** Paris chargés au plus par requête. Les plus anciens sont prioritaires. */
export const MAX_PARIS = 1_000;

export type ParisSnapshot = {
  /** Les `MAX_PARIS` premiers paris, du plus ancien au plus récent. */
  paris: Pari[];
  /** Nombre total de paris déposés (peut dépasser `paris.length`). */
  total: number;
};

const TABLE = "pari";

/* ------------------------------------------------------------------ */
/* Clients Supabase paresseux                                          */
/* ------------------------------------------------------------------ */

// `undefined` = pas encore tenté ; `null` = indisponible (env manquant/invalide).
let cachedReadClient: SupabaseClient | null | undefined;
let cachedWriteClient: SupabaseClient | null | undefined;

function supabaseUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  // Variable absente ou manifestement fictive : on n’essaie même pas.
  if (!url || !/^https?:\/\/[^\s]+$/.test(url)) return null;
  return url;
}

function makeClient(url: string, key: string): SupabaseClient | null {
  try {
    return createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch {
    // createClient lève si l’URL est malformée — jamais au chargement du module.
    return null;
  }
}

/** Client de LECTURE : clé anon, publique, en select seul. */
function getReadClient(): SupabaseClient | null {
  if (cachedReadClient !== undefined) return cachedReadClient;

  const url = supabaseUrl();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  cachedReadClient = url && key ? makeClient(url, key) : null;
  return cachedReadClient;
}

/**
 * Client d’ÉCRITURE : clé de service, jamais exposée au navigateur.
 * Absente → aucune écriture possible (et surtout : pas de repli sur la clé
 * anon, qui n’a plus le droit d’insérer de toute façon).
 */
function getWriteClient(): SupabaseClient | null {
  if (cachedWriteClient !== undefined) return cachedWriteClient;

  const url = supabaseUrl();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  cachedWriteClient = url && key ? makeClient(url, key) : null;
  return cachedWriteClient;
}

/** Le repli local n’est JAMAIS actif en production. */
function fallbackEnabled(): boolean {
  return process.env.NODE_ENV !== "production";
}

/* ------------------------------------------------------------------ */
/* Magasin JSON local (développement)                                  */
/* ------------------------------------------------------------------ */

const FALLBACK_DIR = path.join(process.cwd(), ".data");
const FALLBACK_FILE = path.join(FALLBACK_DIR, "paris.json");

// Sérialise les écritures dans le processus pour éviter qu’une lecture-
// modification-écriture concurrente ne perde un pari.
let writeChain: Promise<unknown> = Promise.resolve();

function serialize<T>(task: () => Promise<T>): Promise<T> {
  const run = writeChain.then(task, task);
  writeChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function isPari(value: unknown): value is Pari {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
  if (typeof row.id !== "string" || typeof row.pseudo !== "string") return false;
  return QUESTIONS.every((q) => typeof row[q.key] === "number");
}

async function readFallback(): Promise<Pari[]> {
  try {
    const raw = await fs.readFile(FALLBACK_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isPari);
  } catch {
    // Fichier absent ou JSON corrompu : on repart d’une liste vide.
    return [];
  }
}

async function writeFallback(paris: Pari[]): Promise<void> {
  await fs.mkdir(FALLBACK_DIR, { recursive: true });
  await fs.writeFile(FALLBACK_FILE, JSON.stringify(paris, null, 2), "utf8");
}

/* ------------------------------------------------------------------ */
/* Normalisation                                                        */
/* ------------------------------------------------------------------ */

function normalizeRow(row: Record<string, unknown>): Pari {
  return {
    id: String(row.id ?? ""),
    pseudo: String(row.pseudo ?? ""),
    // Une ligne écrite avant l’ajout des avatars (ou à la main) n’a pas de
    // personnage valide : on retombe sur le premier plutôt que de rendre
    // une image cassée.
    avatar: isAvatarKey(row.avatar) ? row.avatar : DEFAULT_AVATAR,
    halles_9h: Number(row.halles_9h ?? 0),
    premier_jour: Number(row.premier_jour ?? 0),
    premiere_semaine: Number(row.premiere_semaine ?? 0),
    total: Number(row.total ?? 0),
    created_at: String(row.created_at ?? new Date().toISOString()),
  };
}

/**
 * Un pari déposé après la clôture ne compte pas. La base l’interdit déjà
 * (contrainte CHECK sur `created_at`) ; on refiltre ici pour que même une
 * base modifiée à la main ne puisse pas fausser un classement.
 */
function beforeDeadline(pari: Pari): boolean {
  const at = Date.parse(pari.created_at);
  return Number.isFinite(at) && at < DEADLINE_MS;
}

/* ------------------------------------------------------------------ */
/* API publique                                                         */
/* ------------------------------------------------------------------ */

/**
 * Les paris de la communauté, du plus ancien au plus récent, plafonnés à
 * `MAX_PARIS`, plus le compte total.
 *
 * Ne lève jamais : en cas de panne, retourne le repli local (hors production)
 * ou une liste vide. La page ne doit jamais afficher de trace d’erreur.
 */
export async function listParis(): Promise<ParisSnapshot> {
  const client = getReadClient();

  if (client) {
    try {
      const { data, error, count } = await client
        .from(TABLE)
        .select("*", { count: "exact" })
        .lt("created_at", DEADLINE_ISO)
        .order("created_at", { ascending: true })
        .limit(MAX_PARIS);

      if (error) throw new Error(error.message);

      const paris = (data ?? []).map((row) =>
        normalizeRow(row as Record<string, unknown>)
      );

      return { paris, total: count ?? paris.length };
    } catch (error) {
      if (!fallbackEnabled()) {
        console.error("[pari] Lecture Supabase impossible :", error);
        return { paris: [], total: 0 };
      }
      console.warn(
        "[pari] Supabase injoignable — bascule sur le magasin local .data/paris.json"
      );
    }
  } else if (!fallbackEnabled()) {
    console.error("[pari] Supabase n’est pas configuré en production.");
    return { paris: [], total: 0 };
  }

  const stored = (await readFallback()).filter(beforeDeadline);
  return { paris: stored.slice(0, MAX_PARIS), total: stored.length };
}

/**
 * Enregistre un pari. Le pseudo est unique sans tenir compte de la casse :
 * côté Supabase c’est l’index unique sur `lower(pseudo)` qui fait foi
 * (violation 23505), côté repli local une comparaison en minuscules.
 *
 * L’entrée doit avoir été validée en amont (`validatePariInput`), et la date
 * de clôture vérifiée par l’appelant (`app/api/pari/route.ts`).
 */
export async function createPari(input: PariInput): Promise<CreatePariResult> {
  const client = getWriteClient();

  if (client) {
    try {
      const { data, error } = await client
        .from(TABLE)
        .insert({
          pseudo: input.pseudo,
          avatar: input.avatar,
          halles_9h: input.halles_9h,
          premier_jour: input.premier_jour,
          premiere_semaine: input.premiere_semaine,
          total: input.total,
        })
        .select()
        .single();

      if (error) {
        // 23505 = violation d’unicité → pseudo déjà pris.
        if (error.code === "23505") return { ok: false, reason: "pseudo_taken" };
        // 23514 = violation de CHECK → données hors bornes ou paris clos.
        if (error.code === "23514") return { ok: false, reason: "invalid" };
        throw new Error(error.message);
      }

      return { ok: true, pari: normalizeRow(data as Record<string, unknown>) };
    } catch (error) {
      if (!fallbackEnabled()) {
        console.error("[pari] Écriture Supabase impossible :", error);
        return { ok: false, reason: "unavailable" };
      }
      console.warn(
        "[pari] Supabase injoignable — écriture dans le magasin local .data/paris.json"
      );
    }
  } else if (!fallbackEnabled()) {
    console.error(
      "[pari] Écriture impossible : SUPABASE_SERVICE_ROLE_KEY (ou NEXT_PUBLIC_SUPABASE_URL) manque en production."
    );
    return { ok: false, reason: "unavailable" };
  }

  return serialize(async () => {
    const paris = await readFallback();

    const taken = paris.some(
      (p) => p.pseudo.toLowerCase() === input.pseudo.toLowerCase()
    );
    if (taken) return { ok: false, reason: "pseudo_taken" } as const;

    const pari: Pari = {
      id: crypto.randomUUID(),
      pseudo: input.pseudo,
      avatar: input.avatar,
      halles_9h: input.halles_9h,
      premier_jour: input.premier_jour,
      premiere_semaine: input.premiere_semaine,
      total: input.total,
      created_at: new Date().toISOString(),
    };

    await writeFallback([...paris, pari]);

    return { ok: true, pari } as const;
  });
}
