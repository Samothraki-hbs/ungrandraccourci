"use client";

import Image from "next/image";
import Link from "next/link";

export default function Coulisses() {
  return (
    <div className="bg-white text-black font-sans">

        <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/"
          className="font-extrabold italic tracking-tighter text-xl uppercase leading-none text-center sm:text-left hover:text-gray-500 transition"
        >
          Un Grand <br /> Raccourci
        </Link>
        </nav>

      {/* HERO */}
      <section className="relative h-[70vh] w-full">
        <Image
          src="/coulisse5.JPG"
          alt="Coulisses du film"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wide">
            Les Coulisses
          </h1>
          <p className="mt-4 text-sm md:text-base max-w-xl text-white/80">
            Ce qui se cache derrière le film
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-5xl mx-auto py-16 px-6 md:px-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Une immersion dans la création du film
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Quelques images et infos sur le tournage du film.  
          Des images et souvenirs de tournage.
        </p>
      </section>

      {/* 🔥 BLOC EDITORIAL (NOIR + IMAGE COLLÉE) */}
      <section className="w-full flex flex-col md:flex-row bg-black text-white">

        {/* IMAGE GAUCHE */}
        <div className="md:w-1/2 w-full h-[60vh] md:h-auto relative">
          <Image
            src="/coulisse4.JPG"
            alt="Aventure du film"
            fill
            className="object-cover"
          />
        </div>

        {/* TEXTE DROITE */}
        <div className="md:w-1/2 w-full flex items-center justify-center px-6 md:px-16 py-16">
          <div className="max-w-xl space-y-6 text-sm md:text-base leading-relaxed text-white/90">

            <p>
              L’aventure commence en octobre 2024. On avait un scénario, et surtout l’intuition qu’on pouvait le produire autrement : en trouvant les bons partenaires, en inventant nos solutions, en rendant cette histoire à la fois artistiquement fidèle et économiquement possible.
            </p>

            <p>
              Ce travail en amont a structuré notre manière de faire du cinéma : plus directe, plus ouverte, plus adaptée à une génération qui doit construire ses propres chemins.
            </p>

            <p>
              À l’été 2025, nous avons tourné <span className="font-semibold">À Bientôt Quelque Part</span> en Bretagne. Le tournage nous a confirmé une conviction : raconter notre aventure fait partie du projet.
            </p>

            <p>
              Ces coulisses existent pour partager ce chemin : nos choix, nos contraintes, nos solutions.
            </p>

            <p className="font-semibold text-white">
              Pour montrer qu’on peut faire du cinéma autrement, ensemble.
            </p>

          </div>
        </div>

      </section>
      {/* PETITE BANDE BLANCHE */}
    <div className="h-[2px] w-full bg-white" />

      {/* 🖼️ IMAGE FINALE (REMPLACE LES 4 IMAGES) */}
      <section className="relative w-full h-[80vh]">
        <Image
          src="/coulisse1.JPG"
          alt="Derniers instants du tournage"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute bottom-0 left-0 p-6 md:p-12 text-white max-w-xl">
          <p className="text-sm md:text-base">
            Repérages - Mai 2025
          </p>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <p className="text-xl md:text-2xl italic max-w-3xl mx-auto">
          “On se lance dans la création d'un long métrage entre meilleurs potes”
        </p>
        <div className="mt-6 text-sm text-white/60">
          — Armand et Clément 
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <h2 className="text-xl font-bold mb-4">
          Découvrez les avant-premières
        </h2>

        <Link
          href="/billets"
          className="inline-block bg-yellow-300 text-black px-6 py-3 font-bold uppercase tracking-wide hover:bg-yellow-400 transition"
        >
          Réserver
        </Link>
      </section>
                  {/* =========================
          SECTION 7 : NEWSLETTER (COMPACTE & SANS BANDE JAUNE)
      ========================== */}
      <section className="bg-white text-black font-sans border-t border-gray-100 py-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Texte calqué sur l'image Capture d’écran 2026-06-25 à 12.27.32.png */}
          <p className="text-base font-normal leading-tight mb-6 max-w-2xl">
            Recevez nos emails. Des messages, annonces, exclusivités... Et bien plus !
          </p>
          
          <div className="flex flex-col sm:flex-row border border-black overflow-hidden group max-w-md">
            <div className="flex-1 relative">
              <label className="absolute top-1.5 left-3 text-[9px] font-bold text-black uppercase tracking-widest">
                Email
              </label>
              <input 
                type="email" 
                className="w-full pt-5 pb-2 px-3 outline-none text-sm"
                placeholder="votre@email.com"
              />
            </div>
            <button className="bg-black text-white px-6 py-3 font-bold text-xs tracking-widest uppercase hover:bg-gray-800 transition shadow-none rounded-none">
              Sign Up
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER SIMPLE */}
      <footer className="bg-white text-center py-10 text-[10px] text-gray-400 uppercase tracking-widest">
        © 2026 Andromaque Films
      </footer>

    </div>
  );
}