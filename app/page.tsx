"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Countdown from "./components/Countdown";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqData = [
    {
      q: "Quand sort exactement le film ?",
      a: "La sortie nationale est prévue pour le 12 août 2026 dans toutes les salles partenaires.",
    },
    {
      q: "Où puis-je voir les avant-premières ?",
      a: "Les avant-premières auront lieu dès juillet 2026. Vous pouvez consulter la liste des villes et réserver vos places dans la section 'Billets'.",
    },
    {
      q: "Qui a composé la bande-originale ?",
      a: "La musique originale du film a été conçue pour renforcer l'immersion émotionnelle de l'œuvre. Les détails seront annoncés prochainement.",
    },
    {
      q: "Le film sera-t-il disponible en streaming ?",
      a: "Conformément à la chronologie des médias, le film sera d'abord disponible exclusivement au cinéma.",
    },
  ];

  return (
    <div className="relative">
      {/* =========================
          SECTION 1 : HERO IMAGE
      ========================== */}
      <section className="relative h-screen w-full">
        <Image
          src="/banniere.jpg"
          alt="Un Grand Raccourci"
          fill
          priority
          className="object-cover scale-105"
        />
        <div className="relative z-10 flex flex-col h-full">
          <header className="flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-4 md:py-8 text-white gap-6">
            <div
              style={{ fontFamily: "Bodoni Moda" }}
              className="text-2xl md:text-4xl font-bold tracking-wide"
            >
              ANDROMAQUE FILMS
            </div>
            <nav className="flex flex-wrap justify-center gap-4 md:gap-10 text-sm md:text-xl font-semibold">
              <Link href="/histoire" className="hover:text-yellow-300 transition">NOTRE HISTOIRE</Link>
              <Link href="/film" className="hover:text-yellow-300 transition">LE FILM</Link>
              <Link href="/contact" className="hover:text-yellow-300 transition">NOUS REJOINDRE</Link>
            </nav>
            <Link
              href="/billets"
              className="bg-yellow-300 hover:bg-yellow-300 text-black px-5 md:px-7 py-3 rounded-full font-bold transition shadow-lg"
            >
              Voir les Avant-Premières
            </Link>
          </header>

          <main className="flex-1 flex flex-col items-center justify-center text-white text-center px-4">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold drop-shadow-lg uppercase">
              Un Grand Raccourci
            </h1>
            <div className="mt-6 bg-black/20 px-6 py-4 rounded-xl backdrop-blur-sm space-y-1">
              <div className="text-base md:text-lg font-medium">Sortie : 12 août 2026</div>
              <div className="text-xs md:text-sm text-white/90">Un film d’Armand Foëx et Clément Devilliers</div>
              <div className="text-xs md:text-sm text-white/80">Produit par Hector Belgodère-Soria</div>
            </div>
          </main>
        </div>
      </section>

      {/* =========================
          SECTION 2 : REVIEW
      ========================== */}
      <section className="bg-white text-black py-16 px-4 md:px-10 flex flex-col items-center gap-4">
        <div className="text-lg md:text-xl font-medium text-center max-w-4xl italic">
          "Pour ceux qui aiment cette sensation de grand bol d'air après le premier chewing-gum mentholé, je recommande ce film frais, drôle et émouvant !"
        </div>
        <div className="text-base md:text-lg font-bold text-black/80">Arthur</div>
        <div className="flex gap-1 text-yellow-300 text-xl">★ ★ ★ ★ ☆</div>
      </section>

      {/* =========================
          SECTION 3 : COUNTDOWN
      ========================== */}
      <section className="relative w-full h-[70vh]">
        <Image src="/bannieresuite.jpg" alt="Film continuation" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute left-6 md:left-10 bottom-6 md:bottom-10 z-20">
          <div className="scale-90 md:scale-100 origin-bottom-left">
            <Countdown />
          </div>
        </div>
      </section>

      {/* =========================
          SECTION 4 : ÉVÈNEMENTS
      ========================== */}
      <section className="bg-white py-16 px-4 md:px-10">
        <div className="text-left mb-10">
          <h2 className="text-3xl md:text-3xl font-bold text-black">
            <span className="bg-yellow-300 px-2 uppercase">Évènements et actualités</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/billets" className="group relative overflow-hidden rounded-xl shadow-md">
            <Image src="/avp.jpg" alt="Avant-premières" width={600} height={400} className="object-cover w-full h-64 group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-xl">AVANT-PREMIÈRES</div>
          </Link>
          <Link href="/coulisses" className="group relative overflow-hidden rounded-xl shadow-md">
            <Image src="/coulisse.jpg" alt="Coulisses" width={600} height={400} className="object-cover w-full h-64 group-hover:scale-105 transition duration-300" />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-xl">COULISSES</div>
          </Link>
          <Link href="/contact" className="group relative overflow-hidden rounded-xl shadow-md">
  <Image
    src="/timeline.jpg"
    alt="Contact"
    width={600}
    height={400}
    className="object-cover w-full h-64 group-hover:scale-105 transition duration-300"
  />

  <div className="absolute inset-0 bg-black/20" />

  <div className="absolute bottom-4 left-4 text-white font-bold text-xl px-2 py-1 bg-black/30 hover:bg-black/60 transition">
    CONTACTE-NOUS
  </div>
</Link>
        </div>
      </section>

            {/* =========================================================================
                🎬 SECTION REVIEWS : VRAIE BANDE PLEIN ÉCRAN (FULL-WIDTH)
                Calquée sur Capture d’écran 2026-06-26 à 15.11.19.png
               ========================================================================= */}
            <section className="w-full bg-[#0c0e10] py-16 px-6 border-y border-gray-900">
              <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 items-center justify-center">
      
                {/* IMAGE À GAUCHE (Film Still avec coins arrondis) */}
                <div className="w-full max-w-[340px] aspect-[3/4] shrink-0">
                  <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl h-full relative">
                    <Image
                      src="/coulisse3.JPG"
                      alt="Film still"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
      
                {/* BLOC DE DROITE (Reviews Sombre) */}
                <div className="flex-1 w-full text-[#c9d4df] font-sans">
      
                  {/* EN-TÊTE : TITRE ET BOUTONS STACKÉS */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-gray-800 pb-5 mb-6">
                    
                    <h3 className="text-white font-extrabold text-2xl md:text-3xl tracking-tight uppercase leading-none">
                      NOTES <br /> LE FILM 
                    </h3>
      
                    {/* Stack de boutons (Letterboxd & AlloCiné) */}
                    <div className="flex flex-col gap-2.5 w-full sm:w-44">
                      
                      {/* LETTERBOXD */}
                      <a
                        href="https://letterboxd.com/film/un-grand-raccourci/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-[#14181c] border border-gray-700 text-white font-semibold text-xs px-4 py-2 rounded-full hover:bg-[#1c2228] transition group"
                      >
                        <span className="flex items-center -space-x-0.5">
                          <span className="w-2 h-2 rounded-full bg-[#ff8000]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#00e054]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#40bcf4]"></span>
                        </span>
                        <span className="lowercase first-letter:uppercase tracking-tight">Letterboxd</span>
                      </a>
      
                      {/* ALLOCINÉ */}
                      <a
                        href="https://www.allocine.fr/film/fichefilm_gen_cfilm=1000041528.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-[#ffcc33] text-black font-extrabold text-xs px-4 py-2 rounded-full hover:bg-yellow-400 transition"
                      >
                        <span className="font-black text-xs">A</span>
                        <span className="tracking-tight">AlloCiné</span>
                      </a>
      
                    </div>
                  </div>
      
                  {/* LISTE DES AVIS */}
                  <div className="space-y-4">
      
                    {/* Avis 1 */}
                    <div className="bg-[#14181c] p-5 rounded-xl border border-gray-800/60">
                      <div className="flex items-center gap-2 mb-2 text-xs">
                        <div className="w-7 h-7 rounded-full overflow-hidden relative">
  <Image
    src="/letterboxd1.png" // Le chemin vers ton image (dans le dossier public/) ou une URL distante
    alt="Avatar de Pay"
    fill
    className="object-cover"
  />
</div>
                        <span className="text-[#00e054] text-sm">★★★★</span>
                        <span className="text-gray-400">PLOTTWIST · 18 Jun 2026</span>
                      </div>
                      <p className="text-gray-100 text-sm md:text-base font-serif italic pl-1">
                        Foncez le voir le 12 août au cinéma ils méritent !!
                      </p>
                    </div>
      
                    {/* Avis 2 */}
                    <div className="bg-[#14181c] p-5 rounded-xl border border-gray-800/60">
                      <div className="flex items-center gap-2 mb-2 text-xs">
                        <div className="w-7 h-7 rounded-full overflow-hidden relative">
  <Image
    src="/letterboxd2.png" // Le chemin vers ton image (dans le dossier public/) ou une URL distante
    alt="Avatar de Pay"
    fill
    className="object-cover"
  />
</div>
                        <span className="text-[#00e054] text-sm">★★★★½</span>
                        <span className="text-gray-400">lucasbrgraaa · 18 Jun 2025</span>
                      </div>
                      <p className="text-gray-100 text-sm md:text-base font-serif italic pl-1">
                        Si vous avez aimé Nos cabanes, vous allez adorer Un grand raccourci : c’est vraiment le condensé de tous leurs courts-métrages .
                      </p>
                    </div>
      
                  </div>
                </div>
              </div>
            </section>
            {/* ========================================================================= */}

      {/* =========================
          SECTION 5 : CREDITS (IMAGE STYLE)
      ========================== */}
      <section className="bg-white text-black font-sans border-t border-gray-100">
        <div className="h-2 bg-yellow-300 w-full" />
        <div className="max-w-6xl mx-auto py-16 px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-y-12 gap-x-16 text-left">
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Réalisé par</span>
            <span className="text-lg md:text-xl font-extrabold uppercase block">Armand Foëx</span>
          </div>
          <div className="space-y-1 md:pt-5">
            <span className="text-lg md:text-xl font-extrabold uppercase block">Clément Devilliers</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Date de sortie</span>
            <span className="text-lg md:text-xl font-extrabold uppercase block">12/08/26</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Produit par</span>
            <span className="text-lg md:text-xl font-extrabold uppercase block">Andromaque Films</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Producteur délégué</span>
            <span className="text-lg md:text-xl font-extrabold uppercase block">Hector Belgodère-Soria</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Distributeur</span>
            <span className="text-lg md:text-xl font-extrabold uppercase block">UFO Distribution</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Avec</span>
            <div className="text-lg md:text-xl font-extrabold uppercase space-y-1">
              <span className="block">Sara Montpetit</span>
              <span className="block">Jules Porier</span>
            </div>
          </div>
          <div className="space-y-1 md:pt-5">
            <div className="text-lg md:text-xl font-extrabold uppercase space-y-1">
              <span className="block">Louise Labèque</span>
              <span className="block">François Le Bris</span>
            </div>
          </div>
          <div className="space-y-1 md:pt-5">
            <div className="text-lg md:text-xl font-extrabold uppercase space-y-1">
              <span className="block">Anja Verderosa</span>
              <span className="block">Olivier Rabourdin</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          SECTION 6 : FAQ (AVEC BANDE JAUNE AU-DESSUS)
      ========================== */}
      <section className="bg-white text-black font-sans">
        {/* Bande jaune placée ici juste au-dessus de la FAQ */}
        <div className="h-2 bg-yellow-300 w-full" />
        
        <div className="max-w-6xl mx-auto py-16 px-6 md:px-12">
          {/* Titre FAQ calqué sur l'image Capture d’écran 2026-06-25 à 12.27.09.png */}
          <h2 className="text-2xl font-normal mb-8 tracking-wide">FAQ</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 items-start">
            {faqData.map((item, index) => (
              <div key={index} className="border-b border-black/10 w-full">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full py-4 flex justify-between items-center text-left hover:text-gray-500 transition"
                >
                  <span className="text-sm md:text-base font-semibold uppercase tracking-wide">{item.q}</span>
                  <span className="text-lg ml-2">{openFaq === index ? "−" : "+"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-40 pb-4" : "max-h-0"}`}>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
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