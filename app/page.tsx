import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      
      <header className="w-full py-10 flex justify-center">
        <h1 className="text-4xl font-bold text-black dark:text-white">
          UN GRAND RACCOURCI
        </h1>
      </header>

      {/* IMAGE AJOUTÉE ICI */}
      <div className="flex justify-center">
        <Image
          src="/photo.jpg"
          alt="image du projet"
          width={350}
          height={350}
          className="rounded-xl"
        />
      </div>

      <main className="flex flex-1 flex-col items-center justify-center gap-6">
        <p className="text-zinc-600 dark:text-zinc-400">
          Sortie le 12 août
        </p>

        <div className="flex gap-4">
          <Link href="/histoire">Histoire</Link>
          <Link href="/merch">Merch</Link>
          <Link href="/film">Film</Link>
        </div>
      </main>
    </div>
  );
}