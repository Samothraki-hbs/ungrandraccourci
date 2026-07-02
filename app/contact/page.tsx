import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* 🧭 NAVBAR */}
      <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/"
          className="font-extrabold italic tracking-tighter text-xl uppercase leading-none text-center sm:text-left hover:text-gray-500 transition"
        >
          Un Grand <br /> Raccourci
        </Link>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-xs font-bold tracking-wider uppercase text-gray-800">
          <Link href="/histoire" className="hover:text-gray-500 transition">
            NOTRE HISTOIRE
          </Link>

          <Link href="/film" className="hover:text-gray-500 transition">
            LE FILM
          </Link>
          <Link href="/coulisses" className="hover:text-gray-500 transition">LES COULISSES </Link>

          <Link href="/billets" className="hover:text-gray-500 transition">
            AVANT-PREMIÈRES
          </Link>

          <Link href="/contact" className="text-yellow-300 underline decoration-2 underline-offset-4">
            NOUS REJOINDRE
          </Link>
        </div>
      </nav>

      {/* BARRE JAUNE */}
      <div className="h-2 bg-yellow-300 w-full" />

      {/* 📸 BANNIÈRE EN HAUT */}
      <div className="relative w-full h-[300px] md:h-[400px]">

        <Image
          src="/photocontact.jpg"
          alt="Contact banner"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="mx-auto max-w-4xl text-center text-5xl font-bold text-white">
            Rejoignez-nous pour montrer que les jeunes ont leur place en salle de cinéma !
          </h1>
        </div>

      </div>

      {/* 📌 CONTENU */}
      <div className="flex flex-col items-center justify-center gap-8 py-16">

        {/* Réseaux */}
        <div className="flex gap-10 text-5xl">

          <a
            href="https://www.instagram.com/armand.et.clement/"
            target="_blank"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.instagram.com/prod.hector/"
            target="_blank"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://chat.whatsapp.com/JF5NcKZwya8KG9X6tAWA1m"
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaWhatsapp />
          </a>

        </div>

        <p className="text-gray-600 text-center max-w-md">
          Rejoins-nous sur Instagram pour suivre les réalisateurs Armand et Clément, ainsi que le producteur du film Hector.
          Suis de près toute l’aventure en rejoignant la communauté sur WhatsApp pour voir toutes les étapes de l’avant-première{" "}
          <span className="text-black font-semibold">
            Un Grand Raccourci
          </span>
        </p>
      </div>
    </div>
  );
}