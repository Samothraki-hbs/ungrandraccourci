"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function SeancesTable({ seances }: { seances: any[] }) {
  console.log("SEANCES:", seances);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(seances.map((s) => s.ville)));

    return uniqueCities.filter((city) =>
      city.toLowerCase().includes(search.toLowerCase())
    );
  }, [seances, search]);

  const filteredSeances = useMemo(() => {
    if (!selectedCity) return [];
    return seances.filter((s) => s.ville === selectedCity);
  }, [selectedCity, seances]);

  return (
    <div className="relative min-h-screen text-white">

      {/* 🔝 HEADER / RETOUR ACCUEIL */}
      <div className="relative z-10 p-6">
        <Link href="/" className="inline-block">
          <h1 className="text-lg md:text-xl font-semibold tracking-wide uppercase hover:opacity-70 transition">
            Un Grand Raccourci
          </h1>
        </Link>
      </div>

      {/* 🌅 BACKGROUND LUMINEUX */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/banniere.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "scale(1.1)",
            filter: "blur(6px) brightness(1.35) contrast(1.05)",
          }}
        />

        <div className="absolute inset-0 bg-white/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-black/10 to-black/40" />
      </div>

      {/* 📦 CONTENU */}
      <div className="relative z-10 p-6">

        {/* 🎬 HEADER */}
        <div className="mb-8">
          <p className="text-xs tracking-[0.3em] uppercase text-white/80 mb-2">
            Film | Comédie dramatique
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            AVANT-PREMIÈRE
          </h1>

          <h2 className="text-xl md:text-2xl text-white/80 mt-2">
            SÉANCES
          </h2>
        </div>

        {/* 🔍 SEARCH */}
        <div className="mb-4 max-w-md">
          <input
            type="text"
            placeholder="🔍 Rechercher votre ville..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full px-4 py-3 rounded-xl
              bg-white/15 backdrop-blur-md
              border border-white/20
              text-white placeholder:text-white/60
              focus:outline-none focus:border-white/60
            "
          />
        </div>

        {/* 🎟️ VILLES */}
        <div className="flex flex-wrap gap-2 mb-6">
          {cities.map((city) => {
            const isActive = selectedCity === city;

            return (
              <button
                key={city}
                onClick={() =>
                  setSelectedCity(selectedCity === city ? null : city)
                }
                className={`
                  px-5 py-2 rounded-full text-sm font-semibold
                  border transition-all duration-200
                  backdrop-blur-md

                  ${
                    isActive
                      ? `
                        bg-white text-black
                        border-white
                        shadow-lg shadow-white/30
                        scale-105
                      `
                      : `
                        bg-white/25 text-white
                        border-white/40
                        hover:bg-white/35
                        hover:border-white/70
                        hover:scale-105
                      `
                  }
                `}
              >
                {city}
              </button>
            );
          })}
        </div>

        {/* 📍 CONTENU */}
        {!selectedCity ? (
          <p className="text-white/80">
            Clique sur une ville pour voir les séances
          </p>
        ) : filteredSeances.length === 0 ? (
          <p className="text-white/80">
            Aucune séance pour cette ville
          </p>
        ) : (
          <div className="space-y-4">
            {filteredSeances.map((seance) => (
              <div
                key={seance.id_unique}
                className="
                  bg-white/10 backdrop-blur-md
                  border border-white/15
                  rounded-xl p-4
                  hover:bg-white/15 transition
                "
              >
                <div className="text-lg font-bold">
                  {seance.cinema}
                </div>

                <div className="text-sm text-white/80">
                  {new Date(seance.date_seance).toLocaleDateString("fr-FR")} •{" "}
                  {seance.heure_seance}
                </div>

                <div className="mt-2">
                  {seance.complet ? (
                    <span className="text-red-300 font-semibold">
                      Complet
                    </span>
                  ) : (
                    <span className="text-green-300 font-semibold">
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