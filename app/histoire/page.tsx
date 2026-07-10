import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "L'histoire du film Un Grand Raccourci | Armand Foëx et Clément Devilliers",
  description:
    "Découvrez la création du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers : son tournage en Bretagne, son équipe et son aventure de production.",
  keywords: [
    "Un Grand Raccourci",
    "histoire du film Un Grand Raccourci",
    "Armand Foëx",
    "Clément Devilliers",
    "Andromaque Films",
    "film français 2026",
  ],
  openGraph: {
    title: "L'histoire du film Un Grand Raccourci",
    description:
      "Découvrez les coulisses de la création du film d'Armand Foëx et Clément Devilliers.",
    url: "https://www.ungrandraccourci.fr/histoire",
    images: [
      {
        url: "/histoire.JPG",
        width: 1200,
        height: 630,
        alt: "L'équipe du film Un Grand Raccourci",
      },
    ],
  },
};

export default function Histoire() {
  return (
    <article className="min-h-screen bg-white text-black font-sans antialiased">

<Script
  id="histoire-schema"
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",

      "headline": "L'histoire du film Un Grand Raccourci",

      "description":
        "Découvrez la création du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers.",

      "image":
        "https://www.ungrandraccourci.fr/histoire.JPG",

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
        "name": "Andromaque Films",
        "logo": {
          "@type": "ImageObject",
          "url":
            "https://www.ungrandraccourci.fr/logos/andromaque.png"
        }
      },

      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id":
          "https://www.ungrandraccourci.fr/histoire"
      },

      "datePublished": "2026-07-10",

      "about": {
        "@type": "Movie",
        "name": "Un Grand Raccourci"
      }
    }),
  }}
/><Script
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
          "item": "https://www.ungrandraccourci.fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Notre histoire",
          "item": "https://www.ungrandraccourci.fr/histoire"
        }
      ]
    }),
  }}
/>

      {/* NAVBAR */}
      <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">

        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold italic tracking-tighter text-xl uppercase leading-none hover:text-gray-500 transition"
        >
          <Image
            src="/icons/icon4.png"
            alt="Logo du film Un Grand Raccourci"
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
            className="underline decoration-2 underline-offset-4"
          >
            NOTRE HISTOIRE
          </Link>

          <Link href="/film" className="hover:text-gray-500 transition">
            LE FILM
          </Link>

          <Link href="/coulisses" className="hover:text-gray-500 transition">
            LES COULISSES
          </Link>
          <Link href="/presse" className="hover:text-gray-500 transition">PRESSE</Link>

          <Link href="/billets" className="hover:text-gray-500 transition">
            AVANT-PREMIÈRES
          </Link>

          <Link href="/contact" className="text-yellow-300 transition">
            NOUS REJOINDRE
          </Link>

        </div>

      </nav>


      {/* BARRE JAUNE */}
      <div className="h-2 bg-yellow-300 w-full" />


      {/* INTRO */}
      <section className="bg-white py-28 md:py-36 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <h1 className="text-2xl md:text-2xl font-black tracking-tight leading-tight">

            <em>Un Grand Raccourci</em>, le film d'Armand Foëx et Clément Devilliers.
            <br />
            <span className="text-gray-500">

            Un film sur notre génération.
            <br />

            Ouvert à tous ceux qui aiment le cinéma, veulent comprendre comment un film existe,
            et souhaitent participer à ce qui viendra après.
            </span>

          </h1>

        </div>

      </section>


      {/* IMAGE 1 */}
      <section className="w-full">
        <Image
          src="/histoire.JPG"
          alt="Image du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers"
          width={1800}
          height={1000}
          className="w-full h-auto object-cover"
        />
      </section>

      {/* DERRIÈRE LE FILM */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-xl px-3 py-1 mb-10">
          Derrière le film
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-base leading-relaxed text-gray-700">
          <p>
            Avec <em>Un grand raccourci</em>, Armand Foëx et Clément
            Devilliers (22 ans) signent leur premier long-métrage. Partis de
            zéro, ils forgent leur expérience sur le terrain à la sortie du
            lycée en réalisant sept courts-métrages en trois ans, avec une
            règle d'or : ne jamais laisser le manque d'argent freiner la
            création. En 2024, après plusieurs sélections dans des festivals
            majeurs de courts-métrages, ils franchissent une étape clé en
            fondant leur société de production avec Hector Belgodère-Soria, un
            jeune entrepreneur de vingt ans sans expérience préalable dans le
            cinéma. Le 6 Octobre, sur la plage de Saint-Jean-de-Luz à
            l'occasion du festival du film, ils ont l'idée d'un long-métrage au
            modèle économique audacieux, mêlant ambition artistique et
            pragmatisme. L'objectif : tourner à l'été 2025.
          </p>

          <div className="space-y-6">
            <p>
              Grâce à des levées de fonds privés pilotées par Hector et
              quelques coups de poker — comme s'incruster au Festival de Cannes
              sans accréditation pour trouver un distributeur, leur ténacité
              finit par payer. Tourné en trois semaines en Bretagne avec leur
              fidèle équipe de techniciens à la moyenne d'âge de 24 ans,
              <em> Un grand raccourci </em>
              entre en post-production en septembre.
            </p>

            <p>
              Armand et Clément lancent alors un compte Instagram pour raconter
              leur aventure et faire connaître leur film de manière innovante.
              En à peine 4 mois, ils sont suivis par 50 000 personnes.
              Désormais terminé, le film, distribué par UFO Distribution,
              sortira en France le{" "}
              <time dateTime="2026-08-12">
              12 août 2026
              </time>.
            </p>
          </div>
        </div>
      </section>

      {/* IMAGE 2 */}
      <section className="w-full">
        <Image
          src="/entretienreal.JPG"
          alt="Scène du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers"
          width={1800}
          height={1000}
          className="w-full h-auto object-cover"
        />
      </section>

      {/* ENTRETIEN */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <h2 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-xl px-3 py-1 mb-12">
          Entretien avec les réalisateurs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm md:text-base leading-relaxed text-gray-700">

          {/* COLONNE GAUCHE */}
          <div className="space-y-10">

            <div>
              <p className="inline bg-yellow-300 text-black font-semibold px-1">
                Pourquoi ce coin-là de la Bretagne ?
              </p>

              <p className="mt-4">
                <strong>ARMAND FOËX :</strong> On connaît bien la Bretagne tous
                les deux, on y passe nos étés depuis toujours et nos familles y
                sont ancrées. Mais pour ce film, on avait envie de montrer une
                Bretagne rurale, loin des littoraux, celle qu'on voit peu au
                cinéma car elle n'est pas transformée par le tourisme.
              </p>

              <p className="mt-3">
                <strong>CLÉMENT DEVILLIERS :</strong> L'accueil des mairies a
                été incroyable. Ils nous ont ouvert des portes monumentales :
                décors gratuits, véhicules, hébergements…
              </p>
            </div>

            <div>
              <p className="inline bg-yellow-300 text-black font-semibold px-1">
                Votre histoire est rythmée par des binômes qui se reconfigurent.
              </p>

              <p className="mt-4">
                <strong>CLÉMENT DEVILLIERS :</strong> On adore la dualité pour
                son potentiel comique. L'altérité, c'est le moteur même du
                récit.
              </p>

              <p className="mt-3">
                <strong>ARMAND FOËX :</strong> Ce qui nous amusait, c'était de
                voir comment un personnage change selon qui il a en face de lui.
              </p>
            </div>

            <div>
              <p className="inline bg-yellow-300 text-black font-semibold px-1">
                Que signifie ce titre pour vous ?
              </p>

              <p className="mt-4">
                <strong>CLÉMENT DEVILLIERS :</strong> Ce titre nous ressemble
                beaucoup. "Un grand raccourci", on peut l'entendre de deux
                façons.
              </p>

              <p className="mt-3">
                <strong>ARMAND FOËX :</strong> Mais c'est aussi, de manière plus
                ironique, ce raccourci qui finit par nous faire faire d'énormes
                détours.
              </p>
            </div>

          </div>

          {/* COLONNE DROITE */}
          <div className="space-y-10">

            <div>
              <p className="inline bg-yellow-300 text-black font-semibold px-1">
                Comment fonctionne votre binôme sur le plateau ?
              </p>

              <p className="mt-4">
                <strong>ARMAND FOËX :</strong> On a longtemps cru qu'il fallait
                tout faire ensemble pour être légitimes.
              </p>

              <p className="mt-3">
                <strong>CLÉMENT DEVILLIERS :</strong> On prépare tout en amont,
                on partage la même cinéphilie.
              </p>
            </div>

            <div>
              <p className="inline bg-yellow-300 text-black font-semibold px-1">
                Comment avez-vous composé votre casting ?
              </p>

              <p className="mt-4">
                <strong>ARMAND FOËX :</strong> On fonctionne beaucoup à
                l'affect, avec cette idée de troupe.
              </p>

              <p className="mt-3">
                <strong>CLÉMENT DEVILLIERS :</strong> Pour nous, la rencontre
                prime sur tout.
              </p>
            </div>

            <div>
              <p className="inline bg-yellow-300 text-black font-semibold px-1">
                Les réseaux sociaux changent-ils le cinéma ?
              </p>

              <p className="mt-4">
                <strong>ARMAND FOËX :</strong> Peut-être pas de le fabriquer,
                mais certainement de le faire exister.
              </p>
            </div>
              {/* Icônes en bas à droite */}
  <div className="mt-10 flex justify-end gap-4">
    <Image
      src="/icons/icon2.png"
      alt="Icône 2"
      width={250}
      height={250}
      className="object-contain"
    />

    <Image
      src="/icons/icon3.png"
      alt="Icône 3"
      width={200}
      height={200}
      className="object-contain"
    />
  </div>

          </div>
</div>
      </section>

            {/* IMAGE HECTOR */}
      <section className="w-full">
        <Image
          src="/hector.JPG"
          alt="Hector Belgodère-Soria producteur du film Un Grand Raccourci"
          width={1800}
          height={1000}
          className="w-full h-auto object-cover"
        />
      </section>

            {/* ENTRETIEN PRODUCTEUR */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <h2 className="inline-block bg-yellow-300 text-black font-black italic uppercase text-xl px-3 py-1 mb-12">
          Entretien avec Hector, le producteur
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm md:text-base leading-relaxed text-gray-700">

          <div className="space-y-10">

        <div>
          <p className="inline bg-yellow-300 text-black font-semibold px-1">
            Vous vous êtes lancé à 21 ans sans aucune expérience dans la production d'un long-métrage. Comment devient-on producteur aussi jeune ?
          </p>

          <p className="mt-4">
            <strong>HECTOR BELGODÈRE-SORIA :</strong> Quand Armand Foëx et Clément Devilliers m'ont proposé de produire leur long-métrage, je n'avais aucune idée de ce qu'était un producteur de cinéma. Je n'y connaissais rien, donc j'ai dit oui. J'étais animé par une envie d'entreprendre, de créer, et j'avais été touché par leur court-métrage <em>Nos cabanes</em>.
          </p>

          <p className="mt-3">
            Comprendre les mécanismes de la production d'un film n'a pas été simple. Heureusement, j'ai été accompagné par les deux réalisateurs ainsi que par de nombreux professionnels qui ont partagé leur expérience avec une grande générosité. Toute l'équipe technique et artistique s'est également montrée extrêmement bienveillante.
          </p>
        </div>

        <div>
          <p className="inline bg-yellow-300 text-black font-semibold px-1">
            Le financement du film semblait particulièrement ambitieux. Comment avez-vous procédé ?
          </p>

          <p className="mt-4">
            Le film est né d'un profond désir de cinéma. Nous voulions tourner coûte que coûte huit mois plus tard, à l'été. Cette urgence nous obligeait à inventer un modèle inédit.
          </p>

          <p className="mt-3">
            Nous avons construit un financement à plusieurs niveaux : fonds propres issus de films d'entreprise, dons via le fonds culturel Second Souffle, investissements privés et partenaires institutionnels. Progressivement, le CNC, la Région Île-de-France et UFO Distribution nous ont rejoints.
          </p>
        </div>

        <div>
          <p className="inline bg-yellow-300 text-black font-semibold px-1">
            Comment le film a-t-il été accueilli par vos partenaires ?
          </p>

          <p className="mt-4">
            Le film repose sur une logique de partenariat très forte. Les communes bretonnes nous ont ouvert leurs portes, tout comme nos partenaires techniques PhotoCineRent, La Cave à Films ou encore Float32, qui ont largement contribué à rendre ce projet possible.
          </p>
        </div>

      </div>
      <div className="space-y-10">

        <div>
          <p className="inline bg-yellow-300 text-black font-semibold px-1">
            Pourquoi avoir autant investi les réseaux sociaux ?
          </p>

          <p className="mt-4">
            Nous sommes convaincus que le travail d'un producteur ne s'arrête pas à la livraison du film. Les réalisateurs racontent toute l'aventure sur les réseaux sociaux afin de partager les coulisses, les difficultés et les réussites avec le public.
          </p>

          <p className="mt-3">
            Cette stratégie permet de fédérer une communauté autour d'une idée simple : il est possible de produire un long-métrage à 22 ans.
          </p>
        </div>

        <div>
          <p className="inline bg-yellow-300 text-black font-semibold px-1">
            Comment travailler avec une équipe dont la moyenne d'âge est de 25 ans ?
          </p>

          <p className="mt-4">
            Toute l'équipe a été impressionnante. Beaucoup occupaient pour la première fois un poste à responsabilité et chacun s'est montré extrêmement investi. Cette jeunesse n'a jamais été un frein ; elle a au contraire créé une énergie collective très forte.
          </p>
        </div>

        <div>
          <p className="inline bg-yellow-300 text-black font-semibold px-1">
            Finalement, que représente <em>Un grand raccourci</em> pour vous ?
          </p>

          <p className="mt-4">
            J'aimerais qu'on se souvienne de ce film comme d'une ode aux rencontres qui changent une vie. Les réalisateurs, les techniciens, les partenaires, les acteurs et, surtout, le public : cette aventure est avant tout une histoire humaine au service d'une œuvre de cinéma.
          </p>
        </div>
        <div className="mt-10 flex justify-end gap-4">
        <Image
          src="/icons/icon1.png"
          alt="Icône 2"
          width={250}
          height={250}
          className="object-contain"
        />
          </div>

      </div>
        </div>
      </section>

    </article>
  );
}

