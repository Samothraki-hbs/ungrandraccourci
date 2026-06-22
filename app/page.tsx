import Link from "next/link";
import Image from "next/image";

export default function Home() {
return ( <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">

  {/* BANNIÈRE */}
  <header className="relative w-full h-44 overflow-hidden shadow-md">

    <Image
      src="/banniere.jpg"
      alt="Bannière"
      fill
      priority
      className="object-cover"
    />

    {/* Voile sombre */}
    <div className="absolute inset-0 bg-black/40" />

    {/* Contenu du header */}
    <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-between px-6">

      {/* ANDROMAQUE */}
      <div
        style={{ fontFamily: "Bodoni Moda" }}
        className="font-bold text-3xl text-white"
      >
        ANDROMAQUE
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-6 text-white">
        <Link href="/histoire" className="hover:underline">
          Histoire
        </Link>

        <Link href="/film" className="hover:underline">
          Film
        </Link>

        <Link href="/merch" className="hover:underline">
          Merch
        </Link>

        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </nav>

      {/* Infos film */}
      <div className="hidden lg:flex gap-4 text-white text-sm">
        <span className="font-semibold">
          Un Grand Raccourci
        </span>

        <span>
          Sortie : 12 août 2026
        </span>
      </div>

      {/* Bouton billet */}
      <Link
        href="/billets"
        className="bg-white text-black font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition"
      >
        Acheter un billet
      </Link>

    </div>
  </header>

  {/* TITRE PRINCIPAL */}
  <div className="flex justify-center mt-10">
    <h1 className="text-4xl font-bold text-black dark:text-white">
      UN GRAND RACCOURCI
    </h1>
  </div>

  {/* IMAGE DU FILM */}
  <div className="flex justify-center mt-6">
    <Image
      src="/photo.jpg"
      alt="image du projet"
      width={350}
      height={350}
      className="rounded-xl"
    />
  </div>

  <main className="flex flex-1 flex-col items-center justify-center gap-6 mt-10">
    <p className="text-zinc-600 dark:text-zinc-400">
      Sortie le 12 août
    </p>
  </main>

</div>


);
}
