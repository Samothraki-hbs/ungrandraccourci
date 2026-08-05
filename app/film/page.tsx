import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import SiteNav from "../components/SiteNav";

export const metadata: Metadata = {
  title: "Un Grand Raccourci — Le film d'Armand Foëx et Clément Devilliers",
  description:
    "Découvrez Un Grand Raccourci, le premier long-métrage d'Armand Foëx et Clément Devilliers : synopsis, casting, bande-annonce, équipe et coulisses du film.",

  keywords: [
    "Un Grand Raccourci",
    "film Un Grand Raccourci",
    "Armand Foëx",
    "Clément Devilliers",
    "film français 2026",
    "comédie dramatique française",
    "film Bretagne",
    "Andromaque Films",
  ],

  alternates: {
    canonical: "https://www.ungrandraccourci.fr/film",
  },

  openGraph: {
    title: "Un Grand Raccourci — Le film",
    description:
      "Le premier long-métrage d'Armand Foëx et Clément Devilliers. Découvrez le synopsis, le casting et la bande-annonce.",
    url: "https://www.ungrandraccourci.fr/film",
    siteName: "Un Grand Raccourci",
    locale: "fr_FR",
    type: "video.movie",

    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Affiche du film Un Grand Raccourci",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Un Grand Raccourci — Le film",
    description: "Le film d'Armand Foëx et Clément Devilliers.",
    images: ["/opengraph-image.jpg"],
  },
};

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

  // Données de l'équipe technique nettoyées et triées par départements
  const crewDepartments = [
    {
      title: "Scénario et Réalisation",
      members: [
        { name: "Clément Devilliers", role: "Co-scénariste & réalisateur" },
        { name: "François Le Bris", role: "Co-scénariste" },
        { name: "Armand Foëx", role: "Réalisateur" },
      ],
    },
    {
      title: "Comédiens Secondaires",
      members: [
        { name: "Luana Proffit", role: "Manon" },
        { name: "Julie Grelet", role: "Elsa" },
        { name: "Jennifer Gaiwe", role: "Jennyfer" },
        { name: "Juliette Tomyn", role: "Juliette" },
        { name: "Marie Descottes", role: "Jade" },
        { name: "Zoé Feingold", role: "Marie" },
        { name: "Arthur Garcia-Senotier", role: "Le caissier" },
      ],
    },
    {
      title: "Mise en scène & Casting",
      members: [
        { name: "Ethan Renault", role: "Premier assistant mise en scène" },
        { name: "Manon Lauvergeat", role: "Seconde assistante mise en scène" },
        { name: "Émilien Le Labourier", role: "Scripte" },
        { name: "Timothé Fiorini", role: "Directeur de casting" },
        {
          name: "Elisabeth Aubry",
          role: "Chargée de figuration, silhouettes et casting",
        },
        { name: "Eddy Couteau", role: "Coordinateur cascades" },
      ],
    },
    {
      title: "Production",
      members: [
        { name: "Hector Belgodère-Soria", role: "Producteur" },
        { name: "Colin Roy", role: "Directeur de production" },
        { name: "Eleni Tsangali", role: "Chargée de production" },
        { name: "Titouan Floch", role: "Chargé de production" },
        { name: "Mathilde Cantat", role: "Chargée de production" },
        { name: "Salomé Tigoé Lecomte", role: "Conseil juridique" },
      ],
    },
    {
      title: "Régie",
      members: [
        { name: "Capucine Varlet", role: "Régisseur générale" },
        { name: "Barnabé Lemeille", role: "Régisseur adjoint" },
        { name: "Valentine de Cormis", role: "Régisseuse" },
        { name: "Christophe Perraudeau", role: "Chef catering" },
        { name: "Foucauld Bayle", role: "Renfort catering" },
      ],
    },

    {
      title: "Décors",
      members: [
        { name: "Andréa Coudon", role: "Cheffe décoratrice" },
        { name: "Lisa Bol", role: "Décoratrice" },
        { name: "Ariane Po", role: "Assistante Décoratrice" },
        { name: "Juliette Langeard", role: "Renfort décoratrice" },
        { name: "Manon Torreillies", role: "Renfort décoratrice" },
      ],
    },
    {
      title: "Costumes",
      members: [
        { name: "Sandrine Weill", role: "Cheffe costumière" },
        { name: "Clara Signoud", role: "Assistante costumière" },
      ],
    },

    {
      title: "Maquillage & Coiffure",
      members: [
        { name: "Lucie Pichon", role: "Cheffe maquilleuse" },
        { name: "Manon Hemery", role: "Assistante maquilleuse" },
      ],
    },
    {
      title: "Image & Caméra",
      members: [
        { name: "Loévenn Gautier", role: "Directeur de la photographie" },
        { name: "Ethan Cohen", role: "Premier assistant caméra" },
        { name: "Raphaël Hamel", role: "Second assistant caméra" },
        { name: "Mathis Aguiar de Souzà", role: "Renfort caméra" },
        { name: "Arsène Laslandes", role: "Cadreur Steadicameur" },
        { name: "Raphaël Hamel", role: "DIT" },
        { name: "Raphaël Jaafari", role: "Développement des looks pré-set" },
      ],
    },
    {
      title: "Lumière",
      members: [
        { name: "Mathis Nahon", role: "Chef électricien" },
        { name: "Ambre Derouet", role: "Best Girl" },
        { name: "Ethan Roustel", role: "Électricien" },
        { name: "Noah Villemeur", role: "Électricien" },
      ],
    },
    {
      title: "Machinerie",
      members: [
        { name: "Coline Migevant", role: "Chef machiniste" },
        { name: "Jeanne Autier", role: "Machiniste" },
        { name: "Timothée Ammouche", role: "Machiniste" },
      ],
    },
    {
      title: "Son",
      members: [
        { name: "Zac Mouillon", role: "Chef opérateur du son" },
        { name: "Thomas Meunier", role: "Assistant son" },
      ],
    },
    {
      title: "Post-Production",
      members: [
        {
          name: "Pablo Doligez",
          role: "Directeur de post-production & Artiste compositing",
        },
        { name: "Armand Foëx", role: "Chef monteur image" },
        { name: "Zoé Beaugendre", role: "Première assistante montage image" },
        {
          name: "Émilien Le Labourier",
          role: "Superviseur effets spéciaux & Artiste compositing",
        },
        { name: "Inès Henry Manceau", role: "Étalonneuse" },
      ],
    },
    {
      title: "Musique, Montage son et mixage",
      members: [
        {
          name: "Zac Mouillon",
          role: "Compositeur musique originale, Chef monteur son & Assistant mixeur",
        },
        { name: "Jacques de Guigné", role: "Collaboration musique originale" },
        { name: "Tanguy Peter", role: "Collaboration musique originale" },
        { name: "10.3", role: "Collaboration musique originale" },
        { name: "Lucas Chipault", role: "Collaboration musique originale" },
        { name: "Tom Guillot-Champaloux", role: "Monteur son" },
        { name: "Thomas Meunier", role: "Monteur son" },
        { name: "Barttolo Labescau", role: "Mixeur" },
      ],
    },
    {
      title: "UFO Distribution",
      members: [
        { name: "Stéphane Auclaire", role: "Président" },
        { name: "Paul Richer", role: "Associé et responsable administratif" },
        {
          name: "Coline Crance Philouze",
          role: "Directrice de la programmation",
        },
        { name: "Adam Defalvard", role: "Programmateur" },
        { name: "Marie Gillet", role: "Marketing" },
        { name: "Gohar Hakheyan", role: "Communication digitale" },
        { name: "Juliette Dujardin", role: "Assistante distribution" },
      ],
    },
    {
      title: "Presse & Communication",
      members: [
        { name: "André-Paul Ricci", role: "Attaché de presse" },
        { name: "Bianca Longo", role: "Attachée de presse" },
        { name: "Arthur Lecomte", role: "Attaché de presse" },
      ],
    },
  ];

  const visibleCrewDepartments = crewDepartments.filter(
    (department) => department.members.length > 0,
  );

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <Script
        id="movie-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Movie",

            name: "Un Grand Raccourci",

            description:
              "Quand le restaurant familial menace de fermer, deux cousins bretons relâchent des rats pour s’improviser dératiseurs.",

            image: "https://www.ungrandraccourci.fr/affiche.jpg",

            dateCreated: "2026",

            director: [
              {
                "@type": "Person",
                name: "Armand Foëx",
              },
              {
                "@type": "Person",
                name: "Clément Devilliers",
              },
            ],

            productionCompany: {
              "@type": "Organization",
              name: "Andromaque Films",
            },

            duration: "PT1H20M",

            genre: ["Comédie dramatique", "Film français"],

            countryOfOrigin: {
              "@type": "Country",
              name: "France",
            },

            trailer: {
              "@type": "VideoObject",
              name: "Bande-annonce Un Grand Raccourci",
              embedUrl: "https://www.youtube.com/embed/pJ7xzecIsi4",
            },

            actor: [
              {
                "@type": "Person",
                name: "Sara Montpetit",
              },
              {
                "@type": "Person",
                name: "Louise Labèque",
              },
              {
                "@type": "Person",
                name: "Jules Poirier",
              },
              {
                "@type": "Person",
                name: "François Le Bris",
              },
            ],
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

            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Accueil",
                item: "https://www.ungrandraccourci.fr",
              },

              {
                "@type": "ListItem",
                position: 2,
                name: "Le film",
                item: "https://www.ungrandraccourci.fr/film",
              },
            ],
          }),
        }}
      />

      {/* 🧭 NAVIGATION BAR */}
      <SiteNav active="/film" />

      {/* 🟠 PARTIE HAUTE (Affiche à gauche, infos & bande-annonce à droite) */}
      <div className="bg-white">
        <div className="h-2 bg-yellow-300 w-full" />

        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 bg-white">
            {/* Bloc de gauche : L'affiche */}
            <div className="md:col-span-1 flex justify-center items-start p-6 md:p-8">
              <Image
                src="/affiche.jpg"
                alt="Affiche du film Un Grand Raccourci"
                width={900}
                height={1300}
                priority
                className="w-full h-auto max-w-lg"
              />
            </div>

            {/* Bloc de droite : Infos, Synopsis et Trailer */}
            <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <h1 className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                  Un film de Armand Foëx & Clément Devilliers
                </h1>

                <div>
                  <h2 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-2xl px-3 py-1 mb-4 transform -rotate-1">
                    Synopsis du film Un Grand Raccourci
                  </h2>
                  <p className="text-base md:text-lg font-normal text-gray-900 leading-relaxed">
                    Quand le restaurant familial menace de fermer, deux cousins
                    bretons relâchent des rats pour s’improviser dératiseurs. Le
                    même été, deux jeunes femmes trafiquent le concours de
                    beauté local pour promouvoir leurs bijoux. Embarqués dans
                    leurs stratagèmes chaotiques, ces quatre débrouillards en
                    quête d’avenir finissent par se percuter.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wide text-gray-600 pt-2">
                  <span>Durée : 1h20</span>
                  <span>•</span>
                  <span>Genre : Comédie dramatique</span>
                </div>
              </div>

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

      {/* 🎬 SECTION REVIEWS : VRAIE BANDE PLEIN ÉCRAN */}
      <section className="w-full bg-[#0c0e10] py-16 px-6 border-y border-gray-900">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 items-center justify-center">
          <div className="w-full max-w-[340px] aspect-[3/4] shrink-0">
            <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl h-full relative">
              <Image
                src="/coulisse3.JPG"
                alt="Scène du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex-1 w-full text-[#c9d4df] font-sans">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-gray-800 pb-5 mb-6">
              <h3 className="text-white font-extrabold text-2xl md:text-3xl tracking-tight uppercase leading-none">
                NOTES <br /> LE FILM
              </h3>

              <div className="flex flex-col gap-2.5 w-full sm:w-44">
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
                  <span className="lowercase first-letter:uppercase tracking-tight">
                    Letterboxd
                  </span>
                </a>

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

            <div className="space-y-4">
              <div className="bg-[#14181c] p-5 rounded-xl border border-gray-800/60">
                <div className="flex items-center gap-2 mb-2 text-xs">
                  <div className="w-7 h-7 rounded-full overflow-hidden relative">
                    <Image
                      src="/letterboxd1.png"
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

              <div className="bg-[#14181c] p-5 rounded-xl border border-gray-800/60">
                <div className="flex items-center gap-2 mb-2 text-xs">
                  <div className="w-7 h-7 rounded-full overflow-hidden relative">
                    <Image
                      src="/letterboxd2.png"
                      alt="Avatar de Pay"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-[#00e054] text-sm">★★★★½</span>
                  <span className="text-gray-400">
                    lucasbrgraaa · 18 Jun 2025
                  </span>
                </div>
                <p className="text-gray-100 text-sm md:text-base font-serif italic pl-1">
                  Si vous avez aimé Nos cabanes, vous allez adorer Un grand
                  raccourci : c’est vraiment le condensé de tous leurs
                  courts-métrages .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⚪ PARTIE BASSE (Genre, Thématiques, Casting & Générique Complet) */}
      <div className="bg-white pb-24 pt-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* 📦 BLOC GENRE ET THÉMATIQUES */}
          <div className="border-[3px] border-black grid grid-cols-1 md:grid-cols-5 mb-20 overflow-hidden bg-white">
            <div className="md:col-span-2 relative h-full min-h-[300px] md:border-r-[3px] border-black">
              <Image
                src="/genrethem.jpg"
                fill
                className="object-cover"
                alt="Aperçu du film"
              />
            </div>

            <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center space-y-4 text-sm md:text-base leading-relaxed text-gray-800">
              <div>
                <h3 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-lg px-2 py-0.5 mb-4 transform -rotate-1">
                  Genre et thématiques
                </h3>
              </div>
              <p>
                Le film explore sous la perspective de la{" "}
                <strong className="font-extrabold text-black">
                  comédie dramatique
                </strong>{" "}
                les ressorts actuels de l’accomplissement personnel au moment de
                la transition vers l’âge adulte. Dans un territory rural en
                marge des opportunités et du dynamisme des grandes villes, mais
                affecté par la reconfiguration de l’emploi, il célèbre la force
                d’initiative autant que les espoirs de rencontre d’une jeunesse
                livrée à elle-même, tentant avec ses armes de se fabriquer une
                place.
              </p>
              <p>
                Sans écarter les réalités sociales, le ton fait le pari de la{" "}
                <strong className="font-extrabold text-black">tendresse</strong>
                , de la lumière, pour fédérer les publics autour d’une comédie
                estivale conviviale et pleine d’empathie. Inspiré de comédies
                sociales de personnages comme{" "}
                <span className="italic">Un air de Famille</span>,{" "}
                <span className="italic">Nos jours heureux</span> ou{" "}
                <span className="italic">Little Miss Sunshine</span>, il fait de
                la rencontre, voulue ou non, des malentendus et des strategies
                dissimulées ses moteurs narratifs principaux.
              </p>
            </div>
          </div>

          {/* 👥 BLOC CASTING PRINCIPAL */}
          <div className="p-8 md:p-12 bg-white">
            <h3 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-lg px-2 py-0.5 mb-12">
              Casting du film Un Grand Raccourci
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 text-center">
              {casting.map((actor, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3">
                  <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src={actor.img}
                      alt={`${actor.name}, acteur du film Un Grand Raccourci`}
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

          <div className="mt-20">
            <h3 className="text-xl font-bold uppercase tracking-tight mb-6">
              Quelques images du film...
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Image
                src="/film2.jpg"
                width={1200}
                height={800}
                className="object-cover w-full h-[350px] md:h-[450px]"
                alt="Image du film Un Grand Raccourci"
              />

              <Image
                src="/film3.jpg"
                width={1200}
                height={800}
                className="object-cover w-full h-[350px] md:h-[450px]"
                alt="Image du film Un Grand Raccourci"
              />

              <Image
                src="/film4.jpg"
                width={1200}
                height={800}
                className="object-cover w-full h-[350px] md:h-[450px]"
                alt="Image du film Un Grand Raccourci"
              />

              <Image
                src="/film5.jpg"
                width={1200}
                height={800}
                className="object-cover w-full h-[350px] md:h-[450px]"
                alt="Image du film Un Grand Raccourci"
              />
            </div>
          </div>

          {/* =========================================================================
              🎬 NOUVELLE SECTION : LE GÉNÉRIQUE TECHNIQUE COMPLET & DROIT 
             ========================================================================= */}
          <div className="mt-28 pt-16 border-t-[3px] border-black">
            <div className="mb-12">
              <h3 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-lg px-3 py-1 transform -rotate-1 shadow-sm">
                Générique complet du film Un Grand Raccourci
              </h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-4 font-semibold">
                L&apos;équipe technique et artistique du film
              </p>
            </div>

            {/* Grid responsive à 2 ou 3 colonnes pour l'affichage des départements */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-10 items-start">
              {visibleCrewDepartments.map((dept, idx) => (
                <div key={idx} className="flex flex-col min-h-[140px]">
                  {/* Titre du département technique */}
                  <h4 className="text-xs font-black tracking-widest text-gray-400 uppercase border-b border-gray-200 pb-2 mb-3">
                    {dept.title}
                  </h4>

                  {/* Liste des membres */}
                  <div className="space-y-2.5">
                    {dept.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="flex flex-col text-xs break-words"
                      >
                        <span className="font-extrabold text-black uppercase tracking-wide">
                          {member.name}
                        </span>
                        <span className="text-gray-500 font-medium italic mt-0.5">
                          {member.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* ========================================================================= */}
        </div>
      </div>
    </div>
  );
}
