import { NextResponse } from "next/server";
import { createPari } from "@/lib/pari";
import { rateLimit } from "@/lib/rate-limit";
import { parisClosed, validatePariInput } from "@/lib/pari-scoring";

// Jamais mis en cache : chaque soumission doit être traitée à la réception.
export const dynamic = "force-dynamic";

const CLOSED_MESSAGE =
  "Les paris sont clos : la première séance a commencé. Rendez-vous en salle pour découvrir les résultats.";

/**
 * Un pari par pseudo, et un joueur ne dépose pas dix pronostics d’affilée :
 * 3 enregistrements par quart d’heure suffisent largement, tout en rendant
 * pénible le remplissage automatique de la table.
 */
const RATE_LIMIT = { limit: 3, windowMs: 15 * 60 * 1000 };

/**
 * Adresse du client derrière le proxy Vercel ; `inconnu` en dernier recours.
 * `x-real-ip` d’abord : c’est le proxy qui l’écrit. `x-forwarded-for` est une
 * liste à laquelle un client peut préfixer ce qu’il veut, on ne s’en sert
 * qu’à défaut.
 */
function clientKey(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  return "inconnu";
}

export async function POST(request: Request) {
  // Re-vérification côté serveur : l’horloge du navigateur ne fait pas foi.
  // (La base pose la même borne en contrainte CHECK, voir la migration.)
  if (parisClosed()) {
    return NextResponse.json({ error: CLOSED_MESSAGE }, { status: 403 });
  }

  const limited = rateLimit(clientKey(request), RATE_LIMIT);
  if (!limited.ok) {
    return NextResponse.json(
      {
        error:
          "Trop de paris envoyés depuis cette connexion. Patientez quelques minutes avant de réessayer.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Requête illisible." },
      { status: 400 }
    );
  }

  const parsed = validatePariInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const result = await createPari(parsed.value);

  if (!result.ok) {
    switch (result.reason) {
      case "pseudo_taken":
        return NextResponse.json(
          {
            error: `Le pseudo « ${parsed.value.pseudo} » a déjà déposé son pari. Choisissez-en un autre pour jouer.`,
          },
          { status: 409 }
        );
      case "invalid":
        return NextResponse.json(
          {
            error:
              "Pari refusé : valeurs hors limites, ou paris déjà clos.",
          },
          { status: 400 }
        );
      default:
        return NextResponse.json(
          {
            error:
              "Impossible d’enregistrer votre pari pour le moment. Réessayez dans quelques instants.",
          },
          { status: 503 }
        );
    }
  }

  return NextResponse.json({ pari: result.pari }, { status: 201 });
}
