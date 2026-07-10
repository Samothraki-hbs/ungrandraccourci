import Link from "next/link";
import Image from "next/image";
import Countdown from "./components/Countdown";
import Script from "next/script";


export const metadata = {
  title: "Un Grand Raccourci | Film d'Armand Foëx et Clément Devilliers",
  description:
    "Découvrez Un Grand Raccourci, le film réalisé par Armand Foëx et Clément Devilliers. Sortie au cinéma le 12 août 2026.",
  keywords: [
    "Un Grand Raccourci",
    "film français 2026",
    "Armand Foëx",
    "Clément Devilliers",
    "Andromaque Films",
    "cinéma",
  ],
  openGraph: {
    title: "Un Grand Raccourci",
    description:
      "Le nouveau film d'Armand Foëx et Clément Devilliers.",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/banniere.jpg",
        width: 1200,
        height: 630,
        alt: "Un Grand Raccourci - film",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Un Grand Raccourci",
    description:
      "Le nouveau film d'Armand Foëx et Clément Devilliers.",
    images: ["/banniere.jpg"],
  },
};


export default function Home() {


return (
  <div className="relative overflow-x-hidden">

    <Script
      id="movie-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Movie",
          "name": "Un Grand Raccourci",
          "genre": "Drame",
          "image": "https://www.ungrandraccourci.fr/opengraph-image.jpg",
          "dateCreated": "2026",
          "releaseDate": "2026-08-12",
          "countryOfOrigin": {
            "@type": "Country",
            "name": "France"
          },
          "productionCompany": {
            "@type": "Organization",
            "name": "Andromaque Films"
          },
          "director": [
            {
              "@type": "Person",
              "name": "Armand Foëx"
            },
            {
              "@type": "Person",
              "name": "Clément Devilliers"
            }
          ]
        }),
      }}
    />
      {/* =========================
          SECTION 1 : HERO IMAGE
      ========================== */}
      <section className="relative h-screen w-full">
        <Image
          src="/banniere.jpg"
          alt="Affiche du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers"
          fill
          priority
          className="object-cover scale-105"
        />
        <div className="relative z-10 flex flex-col h-full">
        <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
<Link
  href="/"
  className="flex items-center gap-2 font-extrabold italic tracking-tighter text-xl uppercase leading-none hover:text-gray-500 transition"
>
    <Image
    src="/icons/icon4.png"
    alt="Icône rat"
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
          <Link href="/coulisses" className="hover:text-gray-500 transition">LES COULISSES </Link>
          <Link href="/presse" className="hover:text-gray-500 transition">PRESSE</Link>
          <Link href="/billets" className="hover:text-gray-500 transition">AVANT-PREMIÈRES</Link>
          <Link href="/contact" className="text-yellow-300 transition">NOUS REJOINDRE</Link>
          
        </div>
      </nav>

          <main className="flex-1 flex flex-col items-center justify-center text-white text-center px-4">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg uppercase">
              Un Grand Raccourci
            </h1>
            <div className="mt-6 bg-black/20 px-6 py-4 rounded-xl backdrop-blur-sm space-y-1">
              <div className="text-base md:text-lg font-medium">SORTIE : 12 AOÛT 2026</div>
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
        <div className="absolute left-6 md:left-10 bottom-6 md:bottom-10 z-20 max-w-[90vw]">
          <Countdown />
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
                      alt="Scène du film Un Grand Raccourci"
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
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs tracking-widest text-gray-400 uppercase font-medium block">Et</span>
            <div className="text-lg md:text-xl font-extrabold uppercase space-y-1">
              <span className="block">Sabrina Seyvecou</span>
              <span className="block">Éric Frey</span>
            </div>
          </div>
          <div className="space-y-1 md:pt-5">
            <div className="text-lg md:text-xl font-extrabold uppercase space-y-1">
              <span className="block">Igor Kovalsky</span>
              <span className="block">Guillaume Ercker</span>
            </div>
          </div>
          <div className="space-y-1 md:pt-5">
            <div className="text-lg md:text-xl font-extrabold uppercase space-y-1">
              <span className="block">Noémie Morel</span>
            </div>
          </div>
          
        </div>
      </section>

    </div>
  );
}