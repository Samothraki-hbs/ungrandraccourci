import Link from "next/link";
import Image from "next/image";

export default function Home() {
return ( <div className="relative min-h-screen">

  {/* Image plein écran */}
  <Image
    src="/banniere.jpg"
    alt="Un Grand Raccourci"
    fill
    priority
    className="object-cover"
  />

  {/* Assombrir légèrement l'image */}
  <div className="absolute inset-0 bg-black/30" />

  {/* Contenu au-dessus de l'image */}
  <div className="relative z-10 min-h-screen flex flex-col">

    {/* Barre du haut */}
    <header className="flex items-center justify-between px-10 py-8 text-white">

      <div
        style={{ fontFamily: "Bodoni Moda" }}
        className="text-4xl font-bold"
      >
        ANDROMAQUE
      </div>

      <nav className="flex gap-10 text-xl font-semibold">
        <Link href="/histoire" className="hover:underline">
          HISTOIRE
        </Link>

        <Link href="/film" className="hover:underline">
          FILM
        </Link>

        <Link href="/merch" className="hover:underline">
          MERCH
        </Link>

        <Link href="/contact" className="hover:underline">
          CONTACT
        </Link>
      </nav>

      <Link
        href="/billets"
        className="bg-white text-black px-6 py-3 rounded-full font-semibold"
      >
      Voir les Avant-Premières
      </Link>

    </header>

    {/* Centre de l'écran */}
    <main className="flex-1 flex flex-col items-center justify-center text-white text-center">

      <h1 className="text-7xl font-bold mb-6">
        UN GRAND RACCOURCI
      </h1>

      <div className="text-center text-white text-sm md:text-base space-y-1">

      <div className="text-lg font-medium">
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

</div>

);
}
