"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Seance = {
  id_unique: string;
  ville: string;
  cinema: string;
  date_seance: string;
  heure_seance: string;
  complet: boolean;
  site?: string | null;
};

export default function SeancesTable({
  seances,
}: {
  seances: Seance[];
}) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const upcomingSeances = useMemo(() => {
  const now = new Date();

  return seances.filter((s) => {
    const date = new Date(`${s.date_seance}T${s.heure_seance}`);
    return date >= now;
  });
}, [seances])

const cities = useMemo(() => {
  return [...new Set(upcomingSeances.map((s) => s.ville))]
    .sort()
    .filter((city) =>
      city.toLowerCase().includes(search.toLowerCase())
    );
}, [upcomingSeances, search]);

const filteredSeances = useMemo(() => {
  if (!selectedCity) return [];

  return upcomingSeances.filter(
    (s) => s.ville === selectedCity
  );
}, [selectedCity, upcomingSeances]);



  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      {/* 🧭 NAVIGATION */}
      <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
<Link
  href="/"
  className="flex items-center gap-2 font-extrabold italic tracking-tighter text-xl uppercase leading-none hover:text-gray-500 transition"
>
    <Image
    src="/icons/icon4.png"
    alt="Icône"
    width={60}
    height={60}
    className="object-contain"
  />
  <span>
    Un Grand <br /> Raccourci
  </span>

</Link>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-xs font-bold tracking-wider uppercase text-gray-800">
          <Link
            href="/histoire"
            className="hover:text-gray-500 transition"
          >
            NOTRE HISTOIRE
          </Link>

          <Link
            href="/film"
            className="hover:text-gray-500 transition"
          >
            LE FILM
          </Link>

          <Link
            href="/coulisses"
            className="hover:text-gray-500 transition"
          >
            LES COULISSES
          </Link>

          <Link href="/presse" className="hover:text-gray-500 transition">PRESSE</Link>

          <Link
            href="/billets"
            className="underline decoration-2 underline-offset-4"
          >
            AVANT-PREMIÈRES
          </Link>

          <Link
            href="/contact"
            className="text-yellow-400 hover:text-yellow-500 transition"
          >
            NOUS REJOINDRE
          </Link>
        </div>
      </nav>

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

            <h1 className="text-5xl md:text-7xl font-black">
              AVANT-PREMIÈRES
            </h1>

            <p className="mt-3 text-lg md:text-2xl text-white/90 max-w-xl">
              Retrouvez toutes les projections près de chez vous.
            </p>
          </div>
        </div>
      </section>

      {/* 📦 CONTENU */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* RECHERCHE */}
        <div className="mb-10 max-w-md">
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
                onClick={() =>
                  setSelectedCity(active ? null : city)
                }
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

        {!selectedCity && (
          <div className="text-gray-500 text-lg">
            Sélectionnez une ville pour afficher les séances.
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
                <h3 className="text-xl font-bold">
                  {seance.cinema}
                </h3>

                <p className="mt-3 text-gray-600">
                  {new Date(
                    seance.date_seance
                  ).toLocaleDateString("fr-FR")}
                </p>

                <p className="text-gray-600">
                  {seance.heure_seance}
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