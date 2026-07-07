import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white border-t border-zinc-800 mt-24">

      <div className="max-w-6xl mx-auto px-6 py-16 text-center">

        {/* CAST */}
        <p className="text-sm sm:text-base text-zinc-200 font-semibold mb-5 tracking-wide">
          SARA MONTPETIT • LOUISE LABÈQUE • JULES PORIER • FRANÇOIS LE BRIS
        </p>

        {/* REAL / PROD */}
        <p className="text-sm text-zinc-300 mb-6 leading-relaxed">
          UN FILM DE <span className="text-white font-bold">ARMAND FOËX</span> ET{" "}
          <span className="text-white font-bold">CLÉMENT DEVILLIERS</span>
          <span className="mx-2 text-zinc-500">•</span>
          PRODUIT PAR{" "}
          <span className="text-white font-bold">HECTOR BELGODÈRE-SORIA</span>
        </p>

        {/* SECOND CAST */}
        <p className="text-sm text-zinc-300 mb-10 tracking-wide leading-relaxed">
          AVEC OLIVIER RABOURDIN • ANJA VERDEROSA • SABRINA SEYVECOU • ÉRIC FREY •
          IGOR KOVALSKY • GUILLAUME ERCKER • NOÉMIE MOREL
        </p>

        {/* TECH BLOCK — PLUS LISIBLE */}
        <p className="text-xs sm:text-sm text-zinc-400 leading-7 max-w-4xl mx-auto mb-14">
          <span className="text-zinc-200 uppercase font-medium">
            HECTOR BELGODÈRE-SORIA
          </span>{" "}
          Hector Belgodère-Soria présente un film de Armand Foëx et Clément Devilliers scénario Clément Devilliers avec la collaboration de François Le Bris directeur de casting Timothé Fiorini directeur de production Colin Roy assistant mise en scène Ethan Renault scripte Émilien Le Labourier directeur de la photographie Loévenn Gautier chef son Zac Mouillon cheffe décoratrice Andréa Coudon cheffe costumière Sandrine Weil Cheffe maquilleuse coiffeuse Lucie Pichon Régisseuse générale Capucine Varlet une musique originale de Zac Mouillon avec la collaboration de Tanguy Peter, Jacques de Guigne, Lucas Chipault et 10.3 directeur de post-production Pablo Doligez chef monteur Armand Foëx cheffe étalonneuse Inès-Henry Manceau chef mixeur Barttolo Labescau une production Andromaque Films en co-production avec La cave à Films avec la participation de UFO Distribution avec l’aide de la région île-de-France en partenariat avec le CNC.
        </p>


        {/* LOGOS */}
        <div className="flex flex-wrap justify-center items-center gap-10 mt-10">

          <div className="relative w-28 h-12">
            <Image
              src="/logos/cnc.png"
              alt="CNC"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-32 h-12">
            <Image
              src="/logos/region-idf.png"
              alt="Région Île-de-France"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-28 h-12">
            <Image
              src="/logos/ufo.png"
              alt="UFO Distribution"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-32 h-12">
            <Image
              src="/logos/andromaque.png"
              alt="Andromaque Films"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-32 h-12">
            <Image
              src="/logos/cckb.png"
              alt="CCKB"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-32 h-12">
            <Image
              src="/logos/caveafilms.png"
              alt="La Cave à films"
              fill
              className="object-contain"
            />
          </div>

</div>

        {/* SEPARATION */}
        <div className="border-t border-zinc-800 my-8" />

        {/* LEGAL */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">

          <p>
            © {new Date().getFullYear()} - UN GRAND RACCOURCI. Tous droits réservés.
          </p>

          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-zinc-300 transition">
              Mentions légales
            </Link>

            <Link href="/politique-de-confidentialite" className="hover:text-zinc-300 transition">
              Confidentialité
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}