"use client";

import { useMemo, useState } from "react";

export default function SeancesTable({ seances }: { seances: any[] }) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  // villes uniques
  const cities = useMemo(() => {
    return Array.from(new Set(seances.map((s) => s.ville)));
  }, [seances]);

  // séances filtrées
  const filteredSeances = useMemo(() => {
    if (!selectedCity) return [];
    return seances.filter((s) => s.ville === selectedCity);
  }, [selectedCity, seances]);

  return (
    <div className="relative min-h-screen text-white">

      {/* 🖼️ BACKGROUND FLU */}
      <div className="absolute inset-0 z-0 overflow-hidden">

        {/* image floue réelle */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/banniere.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "scale(1.1)",
            filter: "blur(5px)",
          }}
        />

        {/* assombrissement cinéma */}
        <div className="absolute inset-0 bg-black/30" />

        {/* dégradé style cinéma */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
      </div>

      {/* 📦 CONTENU */}
      <div className="relative z-10 p-6">

        {/* 🎬 HEADER CINÉMA AJOUTÉ */}
        <div className="mb-8">

          {/* petit label */}
          <p className="text-xs tracking-[0.3em] uppercase text-white/60 mb-2">
            Film | Comédie dramatique
          </p>

          {/* grand titre */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            AVANT-PREMIÈRE
          </h1>

          {/* sous-titre */}
          <h2 className="text-xl md:text-2xl text-white/70 mt-2">
            SÉANCES
          </h2>

        </div>

        {/* 🎟️ BOUTONS VILLES */}
        <div className="flex flex-wrap gap-2 mb-6">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() =>
                setSelectedCity(selectedCity === city ? null : city)
              }
              className={`px-4 py-2 rounded-full border transition ${
                selectedCity === city
                  ? "bg-white text-black"
                  : "bg-black/40 hover:bg-black/60"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* 📍 CONTENU */}
        {!selectedCity ? (
          <p className="text-white/70">
            Clique sur une ville pour voir les séances
          </p>
        ) : filteredSeances.length === 0 ? (
          <p className="text-white/70">
            Aucune séance pour cette ville
          </p>
        ) : (
          <div className="space-y-4">
            {filteredSeances.map((seance) => (
              <div
                key={seance.id_unique}
                className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-4"
              >
                <div className="text-lg font-bold">
                  {seance.cinema}
                </div>

                <div className="text-sm text-white/70">
                  {new Date(seance.date_seance).toLocaleDateString("fr-FR")} •{" "}
                  {seance.heure_seance}
                </div>

                <div className="mt-2">
                  {seance.complet ? (
                    <span className="text-red-400 font-semibold">
                      Complet
                    </span>
                  ) : (
                    <span className="text-green-400 font-semibold">
                      Disponible
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}