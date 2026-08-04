import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import Reveal from "../components/Reveal";
import SiteNav from "../components/SiteNav";
import PariForm from "./PariForm";
import { comparablesPublies } from "./comparables";
import { NB_RECOMPENSES, recompenses } from "./recompenses";
import { resultats } from "./resultats";
import { listParis, type Pari } from "@/lib/pari";
import {
  MAX_TOTAL_POINTS,
  QUESTIONS,
  avatarOf,
  isPublished,
  parisClosed,
  publishedKeys,
  scoreQuestion,
  scoreTotal,
  type QuestionKey,
} from "@/lib/pari-scoring";

// Rendu à chaque requête : les paris, la date de clôture et les résultats
// doivent être frais. Sans cela, la page serait figée au moment du build.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Le défi du grand raccourci : pariez sur les entrées du film !",

  description:
    "Pariez sur les entrées du film Un Grand Raccourci : la séance de 9h aux Halles, le premier jour, la première semaine et le total des entrées. Sans inscription, jusqu’au 12 août 2026.",

  alternates: {
    canonical: "https://www.ungrandraccourci.fr/pari",
  },

  openGraph: {
    title: "Le défi du grand raccourci | Un Grand Raccourci",
    description:
      "4 pronostics, 1 000 points en jeu. Pariez sur les entrées du film Un Grand Raccourci et comparez-vous à la communauté.",
    url: "https://www.ungrandraccourci.fr/pari",
    siteName: "Un Grand Raccourci",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Le défi du grand raccourci — box-office du film Un Grand Raccourci",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Le défi du grand raccourci | Un Grand Raccourci",
    description:
      "Pariez sur les entrées du film Un Grand Raccourci. 1 000 points en jeu.",
    images: ["/opengraph-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const nf = new Intl.NumberFormat("fr-FR");

/**
 * Aucun extrait : TOUS les paris chargés sont affichés.
 *
 * Une version précédente n’en gardait que les 50 plus élevés par question.
 * Le tri étant décroissant, c’étaient systématiquement les petits pronostics
 * — et, une fois les résultats publiés, les derniers du classement — qui
 * disparaissaient : un participant pouvait lire « votre pronostic rejoint
 * ceux de la communauté » puis ne se trouver nulle part sur la page. Une
 * liste publique ne doit jamais pouvoir escamoter un participant.
 *
 * Le volume reste borné en amont, par `MAX_PARIS` (1 000) dans `lib/pari.ts` :
 * c’est la requête qui plafonne, pas l’affichage. Au-delà, chaque section le
 * dit explicitement au lieu de faire disparaître des gens en silence.
 */

export default async function PariPage() {
  const { paris, total: nbParticipants } = await listParis();
  const closed = parisClosed();
  const published = publishedKeys(resultats);
  const hasResults = published.length > 0;
  const reperes = comparablesPublies();

  const classementGeneral = hasResults
    ? [...paris]
        .map((pari) => ({ pari, points: scoreTotal(pari, resultats) }))
        .sort(
          (a, b) =>
            b.points - a.points ||
            a.pari.pseudo.localeCompare(b.pari.pseudo, "fr"),
        )
    : [];

  return (
    <>
      <Script
        id="pari-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Le défi du grand raccourci — Un Grand Raccourci",
            description:
              "Jeu de pronostics sur les entrées du film Un Grand Raccourci.",
            url: "https://www.ungrandraccourci.fr/pari",
            isPartOf: {
              "@type": "WebSite",
              name: "Un Grand Raccourci",
              url: "https://www.ungrandraccourci.fr",
            },
          }),
        }}
      />

      <div className="min-h-screen bg-white text-black font-sans antialiased">
        <SiteNav active="/pari" />

        {/* ======================= HERO ======================= */}
        <section
          className="relative h-[340px] md:h-[470px] bg-cover bg-center"
          style={{ backgroundImage: "url('/banniere.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/45" />

          <div className="relative z-10 h-full flex items-end">
            <div className="max-w-6xl mx-auto w-full px-6 pb-12 md:pb-14 text-white">
              <p className="uppercase tracking-[0.3em] text-xs mb-3 opacity-90">
                Jeu • Pronostics box-office
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase leading-none">
                Le défi du grand raccourci
              </h1>

              <p className="mt-4 text-base sm:text-lg md:text-2xl text-white/90 max-w-2xl">
                Quatre paris à placer, {nf.format(MAX_TOTAL_POINTS)} points en
                jeu. Plus vous tombez juste, plus vous marquez.
              </p>
            </div>
          </div>
        </section>

        <div className="h-2 bg-yellow-300 w-full" />

        <main className="max-w-4xl mx-auto px-6 py-14 md:py-20">
          {/* =================== RÈGLES DU JEU =================== */}
          <section aria-labelledby="regles">
            <p className="text-yellow-500 uppercase tracking-[0.35em] text-xs font-bold">
              La règle
            </p>

            <h2
              id="regles"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
            >
              Comment ça marche
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Un pseudo",
                  text: "Aucun compte, aucun mot de passe. Vous choisissez un pseudo, il est retenu pour votre prochaine visite.",
                },
                {
                  step: "02",
                  title: "Quatre paris",
                  text: "Vous pronostiquez les entrées sur les quatre jalons du film. Un seul pari par pseudo, définitif.",
                },
                {
                  step: "03",
                  title: "Des points",
                  text: "À chaque résultat publié, vous marquez d’autant plus de points que vous êtes proche du vrai chiffre.",
                },
              ].map((item, i) => (
                <Reveal
                  key={item.step}
                  delay={i * 6}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <span className="text-xs font-black tracking-widest text-gray-400">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Barème */}
            <Reveal className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-extrabold uppercase tracking-tight">
                Le barème
              </h3>

              <ul className="mt-5 divide-y divide-gray-100">
                {QUESTIONS.map((question) => (
                  <li
                    key={question.key}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <span className="text-sm sm:text-base font-semibold">
                      {question.label}
                    </span>
                    <span className="shrink-0 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-widest">
                      {question.points} pts
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-gray-600 leading-relaxed">
                On compare votre pronostic au vrai résultat. Plus vous êtes
                proche, plus vous gagnez de points. L’écart est mesuré par
                rapport au plus grand des deux nombres, ce qui évite qu’un
                pronostic trop haut soit pénalisé plus durement qu’un pronostic
                trop bas. Si vous êtes pile au juste, vous obtenez tous les
                points. Si l’écart atteint 100 % ou plus, la question ne
                rapporte rien. En formule, cela donne :{" "}
                <code className="rounded bg-gray-100 px-2 py-1 text-xs font-mono">
                  écart = |pronostic − résultat| / max(pronostic, résultat)
                  <br />
                  points = max(0, 1 − écart) × points de la question
                </code>
              </p>
            </Reveal>

            {/* Ordre de grandeur : à quoi ressemble un score au box-office */}
            {reperes.length > 0 && (
              <Reveal className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-extrabold uppercase tracking-tight">
                  Pour situer
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  Difficile de savoir si 100 000 entrées, c’est beaucoup ou peu.
                  Quelques repères, en entrées France :
                </p>

                <ul className="mt-5 divide-y divide-gray-100">
                  {reperes.map((film) => (
                    <li
                      key={film.titre}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm sm:text-base font-semibold">
                          {film.titre}
                        </span>
                        {film.note && (
                          <span className="mt-0.5 block text-xs text-gray-500">
                            {film.note}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 text-sm sm:text-base font-black tabular-nums">
                        {nf.format(film.entrees)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {/* La séance de 9h aux Halles, pour les non-Parisiens */}
            <Reveal className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
              <h3 className="text-lg font-extrabold uppercase tracking-tight">
                C’est quoi, la séance de 9h aux Halles&nbsp;?
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                Le jour de la sortie, l’UGC Ciné Cité Les Halles — le plus gros
                cinéma de Paris — programme une séance à 9h du matin. Comme
                c’est l’une des toutes premières projections publiques du pays,
                le métier regarde ce chiffre pour se faire une idée de la
                journée qui commence. Il tombe avant midi, bien avant les
                résultats nationaux du soir.
              </p>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                L’ordre de grandeur n’a rien à voir avec les autres paris : on
                parle de{" "}
                <strong className="text-black">
                  quelques dizaines de spectateurs
                </strong>{" "}
                dans une salle, pas de milliers d’entrées dans toute la France.
              </p>
            </Reveal>

            {/* Date limite */}
            <div
              className={`mt-8 rounded-2xl border-2 p-6 ${
                closed
                  ? "border-gray-200 bg-gray-50"
                  : "border-yellow-300 bg-yellow-50"
              }`}
            >
              <p className="text-xs font-black uppercase tracking-widest text-gray-500">
                {closed ? "Paris clos" : "Date limite"}
              </p>
              <p className="mt-2 text-base sm:text-lg font-bold">
                {closed
                  ? "Les paris ont fermé le 12 août 2026 à 00h00, avant la toute première séance."
                  : "Les paris ferment le 12 août 2026 à 00h00 (heure de Paris), avant la toute première séance."}
              </p>
            </div>
          </section>

          {/* ===================== FORMULAIRE ===================== */}
          <section aria-labelledby="formulaire" className="mt-16 md:mt-20">
            <p className="text-yellow-500 uppercase tracking-[0.35em] text-xs font-bold">
              À vous de jouer
            </p>

            <h2
              id="formulaire"
              className="mt-4 mb-8 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
            >
              Déposez votre pari
            </h2>

            <PariForm closed={closed} />
          </section>

          {/* ===================== LE BAROMÈTRE ===================== */}
          {paris.length > 0 && (
            <section aria-labelledby="barometre" className="mt-16 md:mt-20">
              <p className="text-yellow-500 uppercase tracking-[0.35em] text-xs font-bold">
                {hasResults
                  ? "Pronostics contre réalité"
                  : "Ce que pense la salle"}
              </p>

              <h2
                id="barometre"
                className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
              >
                Le baromètre
              </h2>

              <p className="mt-4 text-gray-600">
                {hasResults
                  ? "Chaque jauge se remplit au fil des chiffres publiés : le repère jaune est le résultat réel, la barre grise l’étendue des pronostics."
                  : "L’étendue des pronostics déposés, question par question. Le trait sombre marque la médiane de la communauté."}
              </p>

              <div className="mt-8 space-y-4">
                {QUESTIONS.map((question, i) => (
                  <Reveal key={question.key} delay={i * 5}>
                    <Jauge
                      label={question.label}
                      points={question.points}
                      values={paris.map((p) => p[question.key])}
                      actual={
                        isPublished(resultats, question.key)
                          ? (resultats[question.key] as number)
                          : null
                      }
                    />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* ===================== RÉCOMPENSES ===================== */}
          {recompenses.length > 0 && (
            <section aria-labelledby="recompenses" className="mt-16 md:mt-20">
              <p className="text-yellow-500 uppercase tracking-[0.35em] text-xs font-bold">
                Ce qu’il y a à gagner
              </p>

              <h2
                id="recompenses"
                className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
              >
                Les récompenses
              </h2>

              <p className="mt-4 text-gray-600">
                Les {NB_RECOMPENSES} meilleurs pronostiqueurs repartent avec un
                morceau du film.
              </p>

              <Reveal className="mt-8 rounded-2xl border-2 border-yellow-300 bg-yellow-50 p-6 sm:p-8">
                <ul className="divide-y divide-yellow-200">
                  {recompenses.map((prix) => (
                    <li
                      key={prix.rang}
                      className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <span className="shrink-0 text-sm font-black uppercase tracking-widest sm:w-24">
                        {prix.rang}
                      </span>
                      <span className="text-sm sm:text-base font-semibold">
                        {prix.lot}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          )}

          {/* ===================== CLASSEMENTS ===================== */}
          {hasResults && (
            <section aria-labelledby="classements" className="mt-16 md:mt-20">
              <p className="text-yellow-500 uppercase tracking-[0.35em] text-xs font-bold">
                Les résultats sont tombés
              </p>

              <h2
                id="classements"
                className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
              >
                Le classement
              </h2>

              {/* Classement général */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-extrabold uppercase tracking-tight">
                  Classement général
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Cumul des points sur {published.length}{" "}
                  {published.length > 1
                    ? "questions publiées"
                    : "question publiée"}
                  .
                </p>

                {classementGeneral.length === 0 ? (
                  <p className="mt-6 text-gray-500">
                    Aucun pari n’a encore été déposé.
                  </p>
                ) : (
                  <>
                    <ol className="mt-6 divide-y divide-gray-100">
                      {classementGeneral.map((entry, index) => {
                        const perso = avatarOf(entry.pari.avatar);
                        // Les places récompensées sont visuellement détachées
                        // du reste : c’est l’enjeu du classement.
                        const recompense =
                          recompenses.length > 0 && index < NB_RECOMPENSES;

                        return (
                          <li
                            key={entry.pari.id}
                            className="flex items-center justify-between gap-4 py-3"
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={`w-7 shrink-0 text-sm font-black ${
                                  recompense ? "text-black" : "text-gray-400"
                                }`}
                              >
                                {index + 1}
                              </span>

                              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gray-100">
                                <Image
                                  src={perso.img}
                                  alt=""
                                  fill
                                  sizes="36px"
                                  className="object-cover"
                                />
                              </span>

                              <span className="min-w-0">
                                <span className="block break-words font-semibold">
                                  {entry.pari.pseudo}
                                </span>
                                <span className="mt-0.5 block text-xs text-gray-500">
                                  {perso.personnage}
                                </span>
                              </span>
                            </span>

                            <span className="flex shrink-0 items-center gap-3">
                              {recompense && (
                                <span
                                  title="Place récompensée"
                                  className="rounded-full bg-yellow-300 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest"
                                >
                                  Lot
                                </span>
                              )}
                              <span className="text-sm font-black tabular-nums">
                                {nf.format(entry.points)} pts
                              </span>
                            </span>
                          </li>
                        );
                      })}
                    </ol>

                    {nbParticipants > classementGeneral.length && (
                      <p className="mt-4 text-xs text-gray-500">
                        Classement établi sur les{" "}
                        {nf.format(classementGeneral.length)} premiers paris
                        déposés, sur {nf.format(nbParticipants)}.
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Classement par question publiée */}
              <div className="mt-6 space-y-6">
                {QUESTIONS.filter((question) =>
                  isPublished(resultats, question.key),
                ).map((question) => (
                  <QuestionLeaderboard
                    key={question.key}
                    questionKey={question.key}
                    label={question.label}
                    points={question.points}
                    actual={resultats[question.key] as number}
                    paris={paris}
                    nbParticipants={nbParticipants}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ================= PARIS DE LA COMMUNAUTÉ ================= */}
          <section aria-labelledby="communaute" className="mt-16 md:mt-20">
            <p className="text-yellow-500 uppercase tracking-[0.35em] text-xs font-bold">
              Qui a parié quoi
            </p>

            <h2
              id="communaute"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
            >
              Les paris de la communauté
            </h2>

            <p className="mt-4 text-gray-600">
              {nbParticipants === 0
                ? "Personne n’a encore parié. Soyez le premier."
                : `${nf.format(nbParticipants)} ${
                    nbParticipants > 1 ? "participants ont" : "participant a"
                  } déjà déposé leur pronostic.`}
            </p>

            {/*
              Organisé PAR PARIEUR, et non par question : on veut voir un
              profil — son personnage, ses quatre pronostics, ses points —
              plutôt que quatre colonnes de chiffres anonymes. C’est aussi ce
              qui rend le classement lisible au fur et à mesure des résultats.
            */}
            {paris.length > 0 && (
              <div className="mt-8 space-y-4">
                {[...paris]
                  .sort((a, b) =>
                    hasResults
                      ? scoreTotal(b, resultats) - scoreTotal(a, resultats) ||
                        a.pseudo.localeCompare(b.pseudo, "fr")
                      : a.pseudo.localeCompare(b.pseudo, "fr"),
                  )
                  .map((pari) => {
                    const perso = avatarOf(pari.avatar);
                    const points = hasResults
                      ? scoreTotal(pari, resultats)
                      : null;

                    return (
                      <details
                        key={pari.id}
                        className="group rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
                      >
                        <summary className="flex cursor-pointer items-center justify-between gap-4 p-4 sm:p-5 list-none [&::-webkit-details-marker]:hidden hover:bg-gray-50 transition">
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
                              <Image
                                src={perso.img}
                                alt=""
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </span>

                            <span className="min-w-0">
                              <span className="block break-words font-extrabold">
                                {pari.pseudo}
                              </span>
                              <span className="mt-0.5 block text-xs text-gray-500">
                                {perso.personnage}
                              </span>
                            </span>
                          </span>

                          <span className="flex shrink-0 items-center gap-3">
                            {points !== null && (
                              <span className="rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-widest tabular-nums">
                                {nf.format(points)} pts
                              </span>
                            )}
                            <span
                              aria-hidden="true"
                              className="text-xl font-black text-gray-400 transition-transform group-open:rotate-45"
                            >
                              +
                            </span>
                          </span>
                        </summary>

                        <ul className="divide-y divide-gray-100 border-t border-gray-100">
                          {QUESTIONS.map((question) => {
                            const gagnes = scoreQuestion(
                              pari,
                              question.key,
                              resultats,
                            );

                            return (
                              <li
                                key={question.key}
                                className="flex flex-col gap-1 px-4 sm:px-5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                              >
                                <span className="min-w-0 text-sm text-gray-600">
                                  {question.label}
                                </span>
                                <span className="flex shrink-0 items-baseline gap-4">
                                  <span className="text-sm font-bold tabular-nums">
                                    {nf.format(pari[question.key])}
                                  </span>
                                  {gagnes !== null && (
                                    <span className="w-16 text-right text-sm font-black tabular-nums text-gray-500">
                                      {nf.format(gagnes)} pts
                                    </span>
                                  )}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </details>
                    );
                  })}

                {nbParticipants > paris.length && (
                  <p className="text-xs text-gray-500">
                    Les {nf.format(paris.length)} premiers paris déposés, sur{" "}
                    {nf.format(nbParticipants)}.
                  </p>
                )}
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Jauge — où se situe la communauté, et où tombe le vrai chiffre      */
/* ------------------------------------------------------------------ */

function mediane(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Math.round((sorted[middle - 1] + sorted[middle]) / 2)
    : sorted[middle];
}

/**
 * Une jauge par question.
 *
 * Avant publication : l’étendue des pronostics de la communauté (du plus bas
 * au plus haut) et sa médiane — on voit tout de suite si on parie au-dessus
 * ou en dessous du groupe.
 *
 * Après publication : le vrai chiffre vient se placer sur la même échelle,
 * et l’on compte combien de parieurs l’ont sur-estimé ou sous-estimé.
 */
function Jauge({
  label,
  points,
  values,
  actual,
}: {
  label: string;
  points: number;
  values: number[];
  actual: number | null;
}) {
  if (values.length === 0) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const med = mediane(values);

  // L’échelle englobe toujours le vrai résultat, sinon il sortirait du cadre
  // dès que la communauté se trompe largement.
  const lo = actual !== null ? Math.min(min, actual) : min;
  const hi = actual !== null ? Math.max(max, actual) : max;
  const span = hi - lo;

  // Tous les pronostics identiques (ou un seul parieur) : pas d’étendue, on
  // évite la division par zéro en plaçant tout au centre.
  const pct = (value: number) => (span > 0 ? ((value - lo) / span) * 100 : 50);

  const dessus = actual !== null ? values.filter((v) => v > actual).length : 0;
  const dessous = actual !== null ? values.filter((v) => v < actual).length : 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-tight max-w-md">
          {label}
        </h3>
        <span className="shrink-0 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-widest">
          {points} pts
        </span>
      </div>

      {actual !== null && (
        <>
          <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gray-500">
            Résultat réel
          </p>
          <p className="text-3xl sm:text-4xl font-black tabular-nums">
            {nf.format(actual)}
          </p>
        </>
      )}

      {/* La jauge */}
      <div className="mt-6">
        <div className="relative h-3 rounded-full bg-gray-100">
          {/* Étendue des pronostics — se déploie à l’arrivée à l’écran.
              La largeur passe par une variable CSS pour que l’animation
              puisse aller de 0 jusqu’à elle. */}
          <div
            className="jauge-range absolute inset-y-0 rounded-full bg-gray-300"
            style={
              {
                left: `${pct(min)}%`,
                "--jauge-w": `${Math.max(pct(max) - pct(min), 1.5)}%`,
              } as React.CSSProperties
            }
          />

          {/* Médiane de la communauté */}
          <div
            className="jauge-marker absolute -top-1 h-5 w-0.5 bg-gray-600"
            style={{ left: `${pct(med)}%` }}
            aria-hidden="true"
          />

          {/* Le vrai chiffre */}
          {actual !== null && (
            <div
              className="jauge-marker absolute -top-2 h-7 w-1 rounded-full bg-yellow-400 ring-2 ring-black"
              style={{ left: `${pct(actual)}%` }}
              aria-hidden="true"
            />
          )}
        </div>

        <div className="mt-3 flex justify-between text-xs tabular-nums text-gray-500">
          <span>{nf.format(lo)}</span>
          <span>{nf.format(hi)}</span>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600 leading-relaxed">
        {actual === null ? (
          <>
            La communauté parie entre{" "}
            <strong className="text-black">{nf.format(min)}</strong> et{" "}
            <strong className="text-black">{nf.format(max)}</strong>, avec une
            médiane à <strong className="text-black">{nf.format(med)}</strong>.
          </>
        ) : (
          <>
            <strong className="text-black">{nf.format(dessous)}</strong>{" "}
            {dessous > 1 ? "parieurs ont" : "parieur a"} vu en dessous,{" "}
            <strong className="text-black">{nf.format(dessus)}</strong>{" "}
            au-dessus. Médiane de la communauté :{" "}
            <strong className="text-black">{nf.format(med)}</strong>.
          </>
        )}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Classement d’une question dont le résultat est publié               */
/* ------------------------------------------------------------------ */

function QuestionLeaderboard({
  questionKey,
  label,
  points,
  actual,
  paris,
  nbParticipants,
}: {
  questionKey: QuestionKey;
  label: string;
  points: number;
  actual: number;
  paris: Pari[];
  nbParticipants: number;
}) {
  const classement = paris
    .map((pari) => ({
      pari,
      points: scoreQuestion(pari, questionKey, resultats) ?? 0,
    }))
    .sort(
      (a, b) =>
        b.points - a.points || a.pari.pseudo.localeCompare(b.pari.pseudo, "fr"),
    );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-lg font-extrabold uppercase tracking-tight max-w-md">
          {label}
        </h3>
        <span className="shrink-0 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-widest">
          {points} pts
        </span>
      </div>

      <p className="mt-4 text-sm text-gray-500 uppercase tracking-widest font-bold">
        Résultat réel
      </p>
      <p className="text-3xl sm:text-4xl font-black tabular-nums">
        {nf.format(actual)}
      </p>

      {classement.length === 0 ? (
        <p className="mt-6 text-gray-500">
          Aucun pronostic sur cette question.
        </p>
      ) : (
        <>
          <ol className="mt-6 divide-y divide-gray-100">
            {/*
              Sur mobile la ligne se plie en deux : le pseudo occupe toute la
              largeur (et passe à la ligne plutôt que d’être coupé), le
              pronostic et les points descendent en dessous, alignés sur le
              pseudo. En une seule ligne, un pseudo de 24 caractères — la
              longueur que le formulaire accepte — serait tronqué dès que le
              pronostic dépasse six chiffres.
            */}
            {classement.map((entry, index) => (
              <li
                key={entry.pari.id}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <span className="flex min-w-0 items-baseline gap-3">
                  <span className="w-7 shrink-0 text-sm font-black text-gray-400">
                    {index + 1}
                  </span>
                  <span className="min-w-0 break-words font-semibold">
                    {entry.pari.pseudo}
                  </span>
                </span>

                <span className="flex shrink-0 items-baseline justify-between gap-4 pl-10 sm:justify-end sm:pl-0">
                  <span className="text-sm tabular-nums text-gray-500">
                    {nf.format(entry.pari[questionKey])}
                  </span>
                  <span className="text-right text-sm font-black tabular-nums sm:w-16">
                    {nf.format(entry.points)} pts
                  </span>
                </span>
              </li>
            ))}
          </ol>

          {nbParticipants > classement.length && (
            <p className="mt-4 text-xs text-gray-500">
              Classement établi sur les {nf.format(classement.length)} premiers
              paris déposés, sur {nf.format(nbParticipants)}.
            </p>
          )}
        </>
      )}
    </div>
  );
}
