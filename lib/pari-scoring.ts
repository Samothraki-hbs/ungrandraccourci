/**
 * Domaine « pari » : constantes, validation et calcul des points.
 *
 * Ce module est volontairement PUR (aucun accès réseau, base de données ou
 * système de fichiers) pour être importable aussi bien côté serveur que côté
 * client, et testable unitairement sans aucun montage.
 */

export type QuestionKey =
  | "halles_9h"
  | "premier_jour"
  | "premiere_semaine"
  | "total";

export type Question = {
  key: QuestionKey;
  label: string;
  help: string;
  points: number;
  placeholder: string;
};

/** Les 4 paris, dans l’ordre d’affichage. */
export const QUESTIONS: readonly Question[] = [
  {
    key: "halles_9h",
    label: "Entrées à la séance de 9h aux Halles",
    help: "La séance de 9h du jour de la sortie à l’UGC Ciné Cité Les Halles, à Paris. Cette salle compte 410 places, et les films de cette séance font généralement autour de 30 spectateurs. C’est donc un repère très tôt, avant midi, avant la journée de box-office de la sortie.",
    points: 100,
    placeholder: "ex. 42",
  },
  {
    key: "premier_jour",
    label: "Entrées France le premier jour",
    help: "Le nombre total d’entrées en France le mercredi 12 août 2026, jour de la sortie.",
    points: 200,
    placeholder: "ex. 12000",
  },
  {
    key: "premiere_semaine",
    label: "Entrées France la première semaine",
    help: "Le cumul des entrées France sur la première semaine d’exploitation.",
    points: 300,
    placeholder: "ex. 80000",
  },
  {
    key: "total",
    label: "Nombre d’entrées total",
    help: "Le total des entrées France sur toute la carrière du film en salles.",
    points: 400,
    placeholder: "ex. 250000",
  },
] as const;

export const QUESTION_KEYS: readonly QuestionKey[] = QUESTIONS.map(
  (q) => q.key,
);

/* ------------------------------------------------------------------ */
/* Avatars — les quatre personnages principaux                         */
/* ------------------------------------------------------------------ */

export type AvatarKey = "corentin" | "louise" | "maeva" | "gregoire";

export type Avatar = {
  key: AvatarKey;
  /** Le personnage, pas l’acteur : c’est lui qu’on « incarne » en pariant. */
  personnage: string;
  acteur: string;
  img: string;
};

/** Ordre d’affichage identique à celui du casting sur /film. */
export const AVATARS: readonly Avatar[] = [
  {
    key: "corentin",
    personnage: "Corentin",
    acteur: "Jules Porier",
    img: "/jules.png",
  },
  {
    key: "louise",
    personnage: "Louise",
    acteur: "Sara Montpetit",
    img: "/sara.png",
  },
  {
    key: "maeva",
    personnage: "Maeva",
    acteur: "Louise Labèque",
    img: "/louise.png",
  },
  {
    key: "gregoire",
    personnage: "Grégoire",
    acteur: "François Le Bris",
    img: "/francois.png",
  },
] as const;

export const AVATAR_KEYS: readonly AvatarKey[] = AVATARS.map((a) => a.key);

export const DEFAULT_AVATAR: AvatarKey = "corentin";

export function isAvatarKey(value: unknown): value is AvatarKey {
  return typeof value === "string" && AVATAR_KEYS.includes(value as AvatarKey);
}

/**
 * L’avatar correspondant à une clé. Ne lève jamais : une clé inconnue
 * (ligne écrite à la main, personnage renommé…) retombe sur le premier
 * personnage plutôt que de faire planter un rendu.
 */
export function avatarOf(key: unknown): Avatar {
  return (
    AVATARS.find((a) => a.key === key) ??
    (AVATARS.find((a) => a.key === DEFAULT_AVATAR) as Avatar)
  );
}

/** Total des points en jeu (1 100). */
export const MAX_TOTAL_POINTS = QUESTIONS.reduce((sum, q) => sum + q.points, 0);

/* ------------------------------------------------------------------ */
/* Bornes — les mêmes valeurs sont répliquées en CHECK dans la base.    */
/* La clé anon Supabase est publique : la validation applicative ne     */
/* suffit pas, la base doit refuser les données hors bornes elle aussi. */
/* ------------------------------------------------------------------ */

export const PSEUDO_MIN_LENGTH = 2;
export const PSEUDO_MAX_LENGTH = 24;
export const MIN_ENTREES = 0;
export const MAX_ENTREES = 20_000_000;

/** Lettres (accentuées comprises), chiffres, espace, point, tiret, souligné. */
const PSEUDO_CHARSET = /^[\p{L}\p{N} ._-]+$/u;

/** Clôture des paris : minuit heure de Paris, avant la toute première séance. */
export const DEADLINE_ISO = "2026-08-12T00:00:00+02:00";
export const DEADLINE_MS = Date.parse(DEADLINE_ISO);

/**
 * Les paris sont-ils clos ?
 * `now` est injectable pour les tests ; par défaut l’horloge du serveur.
 */
export function parisClosed(now: number = Date.now()): boolean {
  return now >= DEADLINE_MS;
}

/* ------------------------------------------------------------------ */
/* Calcul des points                                                    */
/* ------------------------------------------------------------------ */

/**
 * Points gagnés pour une réponse, en fonction de l’écart au résultat réel.
 *
 *   écart = |guess - actual| / max(guess, actual)
 *   points = round(maxPoints * max(0, 1 - écart))
 *
 * Pile poil sur le résultat → tous les points. 100 % d’écart ou plus → 0.
 * Retourne 0 si le résultat réel est nul ou négatif, ou si le pronostic est négatif.
 */
export function computePoints(
  guess: number,
  actual: number,
  maxPoints: number,
): number {
  if (!Number.isFinite(actual) || actual <= 0) return 0;
  if (!Number.isFinite(guess) || guess < 0) return 0;
  if (!Number.isFinite(maxPoints) || maxPoints <= 0) return 0;

  const denominator = Math.max(guess, actual);
  const ecart = Math.abs(guess - actual) / denominator;
  return Math.round(maxPoints * Math.max(0, 1 - ecart));
}

/* ------------------------------------------------------------------ */
/* Types partagés                                                       */
/* ------------------------------------------------------------------ */

export type PariAnswers = Record<QuestionKey, number>;

export type PariInput = PariAnswers & { pseudo: string; avatar: AvatarKey };

/** Résultats réels publiés : `null` tant que le chiffre n’est pas connu. */
export type Resultats = Record<QuestionKey, number | null>;

/** Une question est « publiée » dès qu’elle porte un nombre positif. */
export function isPublished(resultats: Resultats, key: QuestionKey): boolean {
  const value = resultats[key];
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export function publishedKeys(resultats: Resultats): QuestionKey[] {
  return QUESTIONS.filter((q) => isPublished(resultats, q.key)).map(
    (q) => q.key,
  );
}

/** Points obtenus sur une question, ou `null` si le résultat n’est pas publié. */
export function scoreQuestion(
  answers: PariAnswers,
  key: QuestionKey,
  resultats: Resultats,
): number | null {
  if (!isPublished(resultats, key)) return null;

  const question = QUESTIONS.find((q) => q.key === key);
  if (!question) return null;

  return computePoints(answers[key], resultats[key] as number, question.points);
}

/** Somme des points sur l’ensemble des questions déjà publiées. */
export function scoreTotal(answers: PariAnswers, resultats: Resultats): number {
  return QUESTIONS.reduce((sum, question) => {
    const points = scoreQuestion(answers, question.key, resultats);
    return sum + (points ?? 0);
  }, 0);
}

/* ------------------------------------------------------------------ */
/* Validation                                                           */
/* ------------------------------------------------------------------ */

export type ValidationResult =
  | { ok: true; value: PariInput }
  | { ok: false; error: string };

/** Normalise un pseudo : espaces rognés et espaces internes compactés. */
export function normalizePseudo(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

function validateNumber(raw: unknown, label: string): number | string {
  const value =
    typeof raw === "string" && raw.trim() !== "" ? Number(raw) : raw;

  if (typeof value !== "number" || !Number.isFinite(value)) {
    return `« ${label} » doit être un nombre.`;
  }
  if (!Number.isInteger(value)) {
    return `« ${label} » doit être un nombre entier.`;
  }
  if (value < MIN_ENTREES || value > MAX_ENTREES) {
    return `« ${label} » doit être compris entre ${MIN_ENTREES} et ${MAX_ENTREES}.`;
  }
  return value;
}

/**
 * Valide une charge utile arbitraire (corps de requête, formulaire…).
 * Utilisée côté serveur par la route API, et côté client pour un retour
 * immédiat. Ne fait jamais confiance à l’entrée.
 */
export function validatePariInput(raw: unknown): ValidationResult {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, error: "Données du pari illisibles." };
  }

  const body = raw as Record<string, unknown>;

  if (typeof body.pseudo !== "string") {
    return { ok: false, error: "Indiquez un pseudo pour valider votre pari." };
  }

  const pseudo = normalizePseudo(body.pseudo);

  if (pseudo.length < PSEUDO_MIN_LENGTH || pseudo.length > PSEUDO_MAX_LENGTH) {
    return {
      ok: false,
      error: `Le pseudo doit faire entre ${PSEUDO_MIN_LENGTH} et ${PSEUDO_MAX_LENGTH} caractères.`,
    };
  }

  if (!PSEUDO_CHARSET.test(pseudo)) {
    return {
      ok: false,
      error:
        "Le pseudo ne peut contenir que des lettres, des chiffres, des espaces, des points, des tirets ou des soulignés.",
    };
  }

  if (!isAvatarKey(body.avatar)) {
    return {
      ok: false,
      error: "Choisissez le personnage qui vous représente.",
    };
  }

  const answers = {} as PariAnswers;

  for (const question of QUESTIONS) {
    const result = validateNumber(body[question.key], question.label);
    if (typeof result === "string") {
      return { ok: false, error: result };
    }
    answers[question.key] = result;
  }

  return { ok: true, value: { pseudo, avatar: body.avatar, ...answers } };
}
