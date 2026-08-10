"use client";

import { useMemo, useState } from "react";
import Countdown from "../components/Countdown";
import SiteNav from "../components/SiteNav";

type Seance = {
  id_unique: string;
  ville: string;
  cinema: string;
  date_seance: string;
  heure_seance: string;
  complet: boolean;
  site?: string | null;
};

function getCityMarker(city: string): { x: number; y: number; known: boolean } {
  const normalized = city
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const markers: Record<string, { x: number; y: number }> = {
    paris: { x: 287, y: 152 },
    lyon: { x: 332, y: 250 },
    marseille: { x: 387, y: 348 },
    bordeaux: { x: 223, y: 301 },
    lille: { x: 260, y: 104 },
    nantes: { x: 188, y: 233 },
    strasbourg: { x: 366, y: 135 },
    toulouse: { x: 272, y: 347 },
    nice: { x: 401, y: 392 },
    montpellier: { x: 340, y: 354 },
    grenoble: { x: 331, y: 298 },
    dijon: { x: 314, y: 226 },
    reims: { x: 292, y: 149 },
    rouen: { x: 231, y: 132 },
    orleans: { x: 268, y: 189 },
    caen: { x: 207, y: 132 },
    rennes: { x: 191, y: 165 },
    brest: { x: 107, y: 120 },
    limoges: { x: 244, y: 269 },
    clermontferrand: { x: 292, y: 269 },
    ajaccio: { x: 455, y: 429 },
    nancy: { x: 348, y: 161 },
    metz: { x: 357, y: 147 },
    Tours: { x: 239, y: 204 },
  };

  const match = markers[normalized];

  return match ? { ...match, known: true } : { x: 0, y: 0, known: false };
}

export default function SeancesTable({
  seances,
  indisponible = false,
}: {
  seances: Seance[];
  /**
   * Vrai quand les séances n’ont pas pu être chargées (Supabase injoignable,
   * variables d’environnement manquantes…). La page s’affiche alors
   * normalement — navigation, hero, pied de page — avec un message d’attente
   * à la place de la liste, plutôt que de renvoyer l’erreur technique brute.
   */
  indisponible?: boolean;
}) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const upcomingSeances = useMemo(() => {
    const now = new Date();

    return seances.filter((s) => {
      const date = new Date(`${s.date_seance}T${s.heure_seance}`);
      return date >= now;
    });
  }, [seances]);

  const cities = useMemo(() => {
    return [...new Set(upcomingSeances.map((s) => s.ville))]
      .sort()
      .filter((city) => city.toLowerCase().includes(search.toLowerCase()));
  }, [upcomingSeances, search]);

  const cityCounts = useMemo(() => {
    const counts = new Map<string, number>();

    upcomingSeances.forEach((seance) => {
      counts.set(seance.ville, (counts.get(seance.ville) ?? 0) + 1);
    });

    return counts;
  }, [upcomingSeances]);

  const mapCities = useMemo(() => {
    return cities.filter((city) => getCityMarker(city).known);
  }, [cities]);

  const filteredSeances = useMemo(() => {
    if (!selectedCity) return [];

    return upcomingSeances.filter((s) => s.ville === selectedCity);
  }, [selectedCity, upcomingSeances]);

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      {/* 🧭 NAVIGATION */}
      <SiteNav active="/billets" />

      {/* 🌄 HERO */}
      <section
        className="relative h-85 md:h-117.5 bg-cover bg-center"
        style={{
          backgroundImage: "url('/banniere.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 h-full flex items-end">
          <div className="max-w-6xl mx-auto w-full px-6 pb-14 text-white">
            <p className="uppercase tracking-[0.3em] text-xs mb-3 opacity-90">
              Film • Comédie dramatique
            </p>

            <h1 className="text-5xl md:text-7xl font-black">SEANCES DU FILM</h1>

            <p className="mt-3 text-lg md:text-2xl text-white/90 max-w-xl">
              Retrouvez toutes les projections près de chez vous.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0b0d10] px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-black/30 px-4 py-6 shadow-lg backdrop-blur-sm">
          <Countdown />
        </div>
      </section>

      {/* 📦 CONTENU */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {indisponible && (
          <div className="rounded-2xl border border-yellow-300 bg-yellow-50 px-6 py-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              Séances momentanément indisponibles
            </p>
            <p className="mt-2 text-gray-800">
              La liste des séances ne peut pas être affichée pour le moment.
              Merci de réessayer dans quelques minutes.
            </p>
          </div>
        )}

        {!indisponible && mapCities.length > 0 && (
          <div className="mb-10 rounded-3xl border border-gray-200 bg-[#f7f7f3] p-4 md:p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                  Carte de France
                </p>
                <h2 className="text-2xl font-bold text-gray-900">
                  Cliquez sur une ville pour voir les séances
                </h2>
              </div>
              <p className="text-sm text-gray-600">
                {selectedCity
                  ? `Sélection : ${selectedCity}`
                  : "Choisissez un point sur la carte"}
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4">
              <svg
                viewBox="0 0 560 460"
                className="h-auto w-full"
                role="img"
                aria-label="Carte de France avec les villes proposant des séances"
              >
                <rect
                  x="0"
                  y="0"
                  width="560"
                  height="460"
                  rx="24"
                  fill="#f8fafc"
                />
                <path
                  d="M98 103L115 78L132 74L152 87L173 90L189 105L186 125L205 143L215 139L229 151L242 145L257 155L268 152L278 168L292 171L301 182L297 198L312 221L323 214L337 221L352 214L359 224L370 222L381 236L381 284L372 309L342 323L327 336L312 349L289 353L275 365L258 358L240 366L220 360L205 372L185 367L170 350L154 344L139 329L125 316L107 289L92 275L87 251L91 234L84 217L90 176L93 156L98 103Z"
                  fill="#f0e9df"
                  stroke="#c5b7a1"
                  strokeWidth="2"
                />
                <path
                  d="M145 165L162 160L176 169L179 188L168 205L154 201L138 190L145 165Z"
                  fill="#e9dfcf"
                  stroke="#d4c3a6"
                  strokeWidth="1"
                />

                {mapCities.map((city) => {
                  const marker = getCityMarker(city);
                  const isActive = selectedCity === city;

                  return (
                    <g
                      key={city}
                      onClick={() => setSelectedCity(isActive ? null : city)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedCity(isActive ? null : city);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="cursor-pointer outline-none"
                    >
                      <circle
                        cx={marker.x}
                        cy={marker.y}
                        r={isActive ? 18 : 13}
                        fill={isActive ? "#111827" : "#e11d48"}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <circle
                        cx={marker.x}
                        cy={marker.y}
                        r={isActive ? 7 : 5}
                        fill="#ffffff"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        )}

        {/* RECHERCHE */}
        <div className={indisponible ? "hidden" : "mb-10 max-w-md"}>
          <input
            type="text"
            placeholder="Rechercher votre ville..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              rounded-xl
              border
              border-gray-300
              px-4
              py-3
              focus:outline-none
              focus:ring-2
              focus:ring-black
            "
          />
        </div>

        {/* LISTE DES VILLES */}
        <div className="flex flex-wrap gap-3 mb-10">
          {cities.map((city) => {
            const active = selectedCity === city;

            return (
              <button
                key={city}
                onClick={() => setSelectedCity(active ? null : city)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all
                  ${
                    active
                      ? "bg-black text-white"
                      : "border border-gray-300 bg-white hover:border-black hover:bg-gray-100"
                  }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        {!indisponible && !selectedCity && (
          <div className="text-gray-500 text-lg">
            {cities.length === 0
              ? "Aucune séance annoncée pour le moment. Revenez bientôt."
              : "Sélectionnez une ville pour afficher les séances."}
          </div>
        )}

        {selectedCity && filteredSeances.length === 0 && (
          <div className="text-gray-500">
            Aucune séance disponible pour cette ville.
          </div>
        )}

        {filteredSeances.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredSeances.map((seance) => (
              <div
                key={seance.id_unique}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-xl font-bold">{seance.cinema}</h3>

                <p className="mt-3 text-gray-600">
                  {new Date(seance.date_seance).toLocaleDateString("fr-FR")}
                </p>

                <p className="text-gray-600">{seance.heure_seance}</p>
                {seance.site && (
                  <div className="mt-5">
                    <a
                      href={seance.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg bg-black px-5 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                    >
                      Réserver une place →
                    </a>
                  </div>
                )}
                <div className="mt-6">
                  {seance.complet ? (
                    <span className="inline-flex rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
                      Complet
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
                      Disponible
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
