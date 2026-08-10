"use client";

import { useMemo, useState } from "react";
import Countdown from "../components/Countdown";
import SiteNav from "../components/SiteNav";

type Seance = {
  id_unique: string;
  ville: string;
  cinema: string;
  date_seance?: string | null;
  heure_seance?: string | null;
  complet: boolean;
  site?: string | null;
};

function getSeanceDate(seance: Seance) {
  if (!seance.date_seance || !seance.heure_seance) {
    return null;
  }

  const date = new Date(`${seance.date_seance}T${seance.heure_seance}`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatSeanceDate(dateValue?: string | null) {
  if (!dateValue) {
    return "Au cinéma dès le 12 août";
  }

  const date = new Date(dateValue);
  return Number.isNaN(date.getTime())
    ? "Au cinéma dès le 12 août"
    : date.toLocaleDateString("fr-FR");
}

function formatSeanceTime(timeValue?: string | null) {
  return timeValue || "Prenez votre place vite !";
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
      const date = getSeanceDate(s);
      return date ? date >= now : true;
    });
  }, [seances]);

  const cities = useMemo(() => {
    return [...new Set(upcomingSeances.map((s) => s.ville))]
      .sort()
      .filter((city) => city.toLowerCase().includes(search.toLowerCase()));
  }, [upcomingSeances, search]);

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
        className="relative h-[340px] md:h-[470px] bg-cover bg-center"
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
                  {formatSeanceDate(seance.date_seance)}
                </p>

                <p className="text-gray-600">
                  {formatSeanceTime(seance.heure_seance)}
                </p>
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
