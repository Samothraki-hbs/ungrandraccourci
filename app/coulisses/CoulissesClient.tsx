"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Metadata } from "next";
import Script from "next/script";


export default function Coulisses() {
  const coulissesPhotos = [
    "/coulisse1.JPG",
    "/coulisse7.JPG",
    "/coulisse2.JPG",
    "/coulisse6.JPG",
  ];
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActiveSlide(index);
  };

  const goToSlide = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

return (
    <div className="bg-white text-black font-sans">
    <Script
      id="coulisses-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",

          "headline":
            "Les coulisses du film Un Grand Raccourci",

          "description":
            "Découvrez la fabrication du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers.",

          "image":
            "https://www.ungrandraccourci.fr/coulisse5.JPG",

          "author": [
            {
              "@type": "Person",
              "name": "Armand Foëx"
            },
            {
              "@type": "Person",
              "name": "Clément Devilliers"
            }
          ],

          "publisher": {
            "@type": "Organization",
            "name":
              "Andromaque Films"
          },

          "about": {
            "@type": "Movie",
            "name":
              "Un Grand Raccourci"
          },

          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id":
              "https://www.ungrandraccourci.fr/coulisses"
          }
        }),
      }}
    />

    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",

          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Accueil",
              "item":
                "https://www.ungrandraccourci.fr"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Les coulisses",
              "item":
                "https://www.ungrandraccourci.fr/coulisses"
            }
          ]
        }),
      }}
    />


      {/* 🧭 NAVIGATION BAR (Calquée sur Capture d’écran 2026-06-25 à 12.55.01.png) */}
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
          <Link href="/histoire" className="hover:text-gray-500 transition">NOTRE HISTOIRE</Link>  
          <Link href="/film" className="hover:text-gray-500 transition">LE FILM </Link>
          <Link href="/coulisses" className="underline decoration-2 underline-offset-4">LES COULISSES </Link>
          <Link href="/presse" className="hover:text-gray-500 transition">PRESSE</Link>
          <Link href="/billets" className="hover:text-gray-500 transition">AVANT-PREMIÈRES</Link>
          <Link href="/contact" className="text-yellow-300 transition">NOUS REJOINDRE</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[70vh] w-full">
        <Image
          src="/coulisse5.JPG"
          alt="Coulisses du tournage de Un Grand Raccourci en Bretagne"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wide">
          Les coulisses du film Un Grand Raccourci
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
           alt="Équipe du film Un Grand Raccourci pendant le tournage"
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
{/* 🖼️ CARROUSEL PHOTOS (STYLE INSTAGRAM) */}
      <section className="relative w-full h-[80vh] overflow-hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {coulissesPhotos.map((src, i) => (
            <div
              key={src}
              className="relative w-full h-full flex-shrink-0 snap-center"
            >
              <Image
                src={src}
                alt={`Tournage du film Un Grand Raccourci - photo ${i + 1}`}
                fill
                className="object-cover"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          ))}
        </div>

        {/* Points de pagination */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {coulissesPhotos.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              aria-label={`Aller à la photo ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                activeSlide === i ? "w-6 bg-white" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 p-6 md:p-12 text-white max-w-xl z-20">
          <p className="text-sm md:text-base">
            Repérages et Tournage du film Mai - Août 2025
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

    </div>
  );
}