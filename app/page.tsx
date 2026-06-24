import Link from "next/link";
import Image from "next/image";
import Countdown from "./components/Countdown";

export default function Home() {
  return (
    <div className="relative min-h-screen">

      {/* 🖼️ BACKGROUND */}
      <Image
        src="/banniere.jpg"
        alt="Un Grand Raccourci"
        fill
        priority
        className="object-cover"
      />

      {/* 🌫️ OVERLAY */}
      <div className="absolute inset-0 bg-black/30" />

      {/* 📦 CONTENT */}
      <div className="relative z-10 min-h-screen flex flex-col">

        {/* HEADER */}
        <header className="flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-4 md:py-8 text-white gap-6">

          <div
            style={{ fontFamily: "Bodoni Moda" }}
            className="text-2xl md:text-4xl font-bold"
          >
            ANDROMAQUE
          </div>

          <nav className="flex flex-wrap justify-center gap-4 md:gap-10 text-sm md:text-xl font-semibold">
            <Link href="/histoire" className="hover:underline">HISTOIRE</Link>
            <Link href="/film" className="hover:underline">FILM</Link>
            <Link href="/merch" className="hover:underline">MERCH</Link>
            <Link href="/contact" className="hover:underline">CONTACT</Link>
          </nav>

          <Link
            href="/billets"
            className="bg-white text-black px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold text-sm md:text-base"
          >
            Voir les Avant-Premières
          </Link>

        </header>

        {/* 🎬 HERO (inchangé) */}
        <main className="flex-1 flex flex-col items-center justify-center text-white text-center px-4">

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
            UN GRAND RACCOURCI
          </h1>

          <div className="space-y-1">

            <div className="text-base md:text-lg font-medium">
              Sortie : 12 août 2026
            </div>

            <div className="text-xs md:text-sm text-white/80">
              Un film d’Armand Foëx et Clément Devilliers
            </div>

            <div className="text-xs md:text-sm text-white/70">
              Produit par Hector Belgodère-Soria
            </div>

          </div>

        </main>

      </div>

      {/* ⏳ COUNTDOWN BAS GAUCHE */}
      <div className="absolute left-6 md:left-10 bottom-10 md:bottom-16 z-20">
        <div className="scale-90 md:scale-100 origin-bottom-left">
          <Countdown />
        </div>
      </div>

    </div>
  );
}