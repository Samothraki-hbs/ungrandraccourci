import Image from "next/image";
import Link from "next/link";

export default function Film() {
  const casting = [
    { name: "JULES PORIER", role: "CORENTIN", img: "/jules.png" },
    { name: "SARA MONTPETIT", role: "LOUISE", img: "/sara.png" },
    { name: "LOUISE LABÈQUE", role: "MAEVA", img: "/louise.png" },
    { name: "FRANÇOIS LE BRIS", role: "GRÉGOIRE", img: "/francois.png" },
    { name: "ANJA VERDEROSA", role: "CANDICE", img: "/anja.png" },
    { name: "OLIVIER RABOURDIN", role: "PATRICE", img: "/olivier.png" },
    { name: "SABRINA SEYVECOU", role: "OCÉANE", img: "/sabrina.png" },
    { name: "ÉRIC FREY", role: "ÉRIC", img: "/eric.png" },
    { name: "IGOR KOVALSKY", role: "GUILHEM", img: "/igor.png" },
    { name: "GUILLAUME ERCKER", role: "MAËL", img: "/guillaume.png" },
    { name: "NOÉMIE MOREL", role: "ISAURE", img: "/noemie.png" },
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      
      {/* 🧭 NAVIGATION BAR (Calquée sur Capture d’écran 2026-06-25 à 12.55.01.png) */}
      <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/"
          className="font-extrabold italic tracking-tighter text-xl uppercase leading-none text-center sm:text-left hover:text-gray-500 transition"
        >
          Un Grand <br /> Raccourci
        </Link>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-xs font-bold tracking-wider uppercase text-gray-800">
          <Link href="/histoire" className="hover:text-gray-500 transition">NOTRE HISTOIRE</Link>  
          <Link href="/film" className="underline decoration-2 underline-offset-4">LE FILM </Link>
          <Link href="/coulisses" className="hover:text-gray-500 transition">LES COULISSES </Link>
          <Link href="/billets" className="hover:text-gray-500 transition">AVANT-PREMIÈRES</Link>
          <Link href="/contact" className="text-yellow-300 transition">NOUS REJOINDRE</Link>
        </div>
      </nav>

      {/* 🟠 PARTIE HAUTE (Affiche à gauche, infos & bande-annonce à droite) */}
      <div className="bg-white">
        {/* La petite barre jaune identique à la page d'accueil */}
        <div className="h-2 bg-yellow-300 w-full" />

        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          
          {/* Grand conteneur séparé en deux blocs collés avec une bordure de 3px */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 bg-white">
            
           {/* Bloc de gauche : L'affiche */}
            <div className="md:col-span-1 flex justify-center items-start p-6 md:p-8">
            <Image
                src="/affiche.jpg"
                alt="Affiche du film"
                width={900}
                height={1300}
                priority
                className="w-full h-auto max-w-lg"
            />
            </div>
            {/* Bloc de droite : Infos, Synopsis et Trailer */}
            <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-between gap-8">
              
              {/* Zone supérieure du bloc droit : Textes */}
              <div className="space-y-4">
                <h1 className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                  Un film de Armand Foëx & Clément Devilliers
                </h1>
                
                <div>
                  <h2 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-2xl px-3 py-1 mb-4 transform -rotate-1">
                    Synopsis
                  </h2>
                  <p className="text-base md:text-lg font-normal text-gray-900 leading-relaxed">
                    Quand le restaurant familial menace de fermer, deux cousins bretons
                    relâchent des rats pour s’improviser dératiseurs. Le même été, deux jeunes femmes
                    trafiquent le concours de beauté local pour promouvoir leurs bijoux.
                    Embarqués dans leurs stratagèmes chaotiques, ces quatre débrouillards en quête d’avenir finissent par se percuter.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wide text-gray-600 pt-2">
                  <span>Durée : 1h20</span>
                  <span>•</span>
                  <span>Genre : Comédie dramatique</span>
                </div>
              </div>

              {/* Zone inférieure du bloc droit : Bande-annonce intégrée au cadre */}
              <div className="w-full mt-4">
                <div className="aspect-video w-full border border-black shadow-md bg-black">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/pJ7xzecIsi4"
                    title="Bande-annonce"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>

            </div>

          </div>
          
        </div>
      </div>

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

      {/* ⚪ PARTIE BASSE (Genre, Thématiques & Casting en bulles) */}
      <div className="bg-white pb-24 pt-16">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* 📦 BLOC GENRE ET THÉMATIQUES (Style cadres collés) */}
          <div className="border-[3px] border-black grid grid-cols-1 md:grid-cols-5 mb-20 overflow-hidden bg-white">
          
            {/* Cadre de gauche : L'image (Prend 2 colonnes sur 5) */}
            <div className="md:col-span-2 relative h-full min-h-[300px] md:border-r-[3px] border-black">
              <Image 
                src="/genrethem.jpg" 
                fill
                className="object-cover" 
                alt="Aperçu du film" 
              />
            </div>

            {/* Cadre de droite : Le texte (Prend 3 colonnes sur 5) */}
            <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center space-y-4 text-sm md:text-base leading-relaxed text-gray-800">
              <div>
                <h3 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-lg px-2 py-0.5 mb-4 transform -rotate-1">
                  Genre et thématiques
                </h3>
              </div>
              
              <p>
                Le film explore sous la perspective de la <strong className="font-extrabold text-black">comédie dramatique</strong> les ressorts actuels de l’accomplissement personnel au moment de la transition vers l’âge adulte. Dans un territory rural en marge des opportunités et du dynamisme des grandes villes, mais affecté par la reconfiguration de l’emploi, il célèbre la force d’initiative autant que les espoirs de rencontre d’une jeunesse livrée à elle-même, tentant avec ses armes de se fabriquer une place.
              </p>
              <p>
                Sans écarter les réalités sociales, le ton fait le pari de la <strong className="font-extrabold text-black">tendresse</strong>, de la lumière, pour fédérer les publics autour d’une comédie estivale conviviale et pleine d’empathie. Inspiré de comédies sociales de personnages comme <span className="italic">Un air de Famille</span>, <span className="italic">Nos jours heureux</span> ou <span className="italic">Little Miss Sunshine</span>, il fait de la rencontre, voulue ou non, des malentendus et des strategies dissimulées ses moteurs narratifs principaux.
              </p>
            </div>

          </div>

          {/* 👥 BLOC CASTING (Bulle rondes & encadré violet de Capture d’écran 2026-06-25 à 12.55.09.jpg) */}
          <div className="p-8 md:p-12 bg-white">
            <h3 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-lg px-2 py-0.5 mb-12">
              Casting
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 text-center">
              {casting.map((actor, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3">
                  <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src={actor.img}
                      alt={actor.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs md:text-sm tracking-wide text-black uppercase">
                      {actor.name}
                    </h4>
                    <p className="text-[11px] md:text-xs text-gray-500 uppercase italic tracking-wider mt-0.5">
                      {actor.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 🖼 FIN DE LA GALERIE PHOTOS */}
          <div className="mt-20">
            <h3 className="text-xl font-bold uppercase tracking-tight mb-6">Quelques images du film...</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Image src="/film2.jpg" width={400} height={300} className="object-cover h-40 w-full" alt="" />
              <Image src="/film3.jpg" width={400} height={300} className="object-cover h-40 w-full" alt="" />
              <Image src="/film4.jpg" width={400} height={300} className="object-cover h-40 w-full" alt="" />
              <Image src="/film5.jpg" width={400} height={300} className="object-cover h-40 w-full" alt="" />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}