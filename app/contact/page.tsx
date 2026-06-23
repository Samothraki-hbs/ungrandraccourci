import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">

      {/* 📸 BANNIÈRE EN HAUT */}
      <div className="relative w-full h-[300px] md:h-[400px]">

        <Image
          src="/photocontact.jpg"
          alt="Contact banner"
          fill
          className="object-cover"
          priority
        />

        {/* voile sombre */}
        <div className="absolute inset-0 bg-black/50" />

        {/* titre sur la bannière */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white">
            Contact
          </h1>
        </div>

      </div>

      {/* 📌 CONTENU EN BAS (BLANC) */}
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