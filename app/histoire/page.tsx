import Image from "next/image";
import Link from "next/link";

export default function Histoire() {
  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">

      {/* NAVBAR */}
      <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
     <Link
        href="/"
        className="font-extrabold italic tracking-tighter text-xl uppercase leading-none text-center sm:text-left hover:text-gray-500 transition"
        >
    Un Grand <br /> Raccourci
    </Link>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-xs font-bold tracking-wider uppercase text-gray-800">
          <Link href="/histoire" className="underline decoration-2 underline-offset-4">
            NOTRE HISTOIRE
          </Link>

          <Link href="/film" className="hover:text-gray-500 transition">
            LE FILM
          </Link>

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
            Un film sur notre génération.
            <br />
            <span className="text-gray-500">
                Ouvert à tous ceux qui aiment le cinéma, veulent comprendre comment un film existe, et souhaitent participer à ce qui viendra après.
            </span>
            </h1>
        </div>
      </section>

      {/* IMAGE 1 */}
      <section className="w-full">
        <Image
          src="/histoire.JPG"
          alt="L'équipe du film"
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
              sortira en France le 12 août.
            </p>
          </div>
        </div>
      </section>

      {/* IMAGE 2 */}
      <section className="w-full">
        <Image
          src="/entretienreal.JPG"
          alt="Still du film"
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

