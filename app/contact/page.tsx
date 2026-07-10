import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";


export const metadata: Metadata = {
  title: "Nous rejoindre | Un Grand Raccourci",
  description:
    "Rejoignez la communauté du film Un Grand Raccourci d'Armand Foëx et Clément Devilliers. Suivez les coulisses, les avant-premières et l'aventure du film.",
  
  alternates: {
    canonical: "https://www.ungrandraccourci.fr/contact",
  },

  openGraph: {
    title: "Nous rejoindre | Un Grand Raccourci",
    description:
      "Suivez l'aventure du film Un Grand Raccourci et rejoignez la communauté autour du film.",
    url: "https://www.ungrandraccourci.fr/contact",
    siteName: "Un Grand Raccourci",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/photocontact.jpg",
        width: 1200,
        height: 630,
        alt: "Communauté du film Un Grand Raccourci",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nous rejoindre | Un Grand Raccourci",
    description:
      "Rejoignez la communauté du film Un Grand Raccourci.",
    images: [
      "/photocontact.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-white font-sans">
            <Script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",

            "name": "Nous rejoindre - Un Grand Raccourci",

            "description":
              "Page permettant de rejoindre la communauté du film Un Grand Raccourci d'Armand Foëx et Clément Devilliers.",

            "url":
              "https://www.ungrandraccourci.fr/contact",

            "about": {
              "@type": "Movie",
              "name": "Un Grand Raccourci"
            },

            "creator": [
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
              "name": "Andromaque Films"
            }
          }),
        }}
      />

      {/* 🧭 NAVBAR */}
      <nav className="w-full bg-[#fcfcfc] border-b border-gray-100 py-6 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
<Link
  href="/"
  className="flex items-center gap-2 font-extrabold italic tracking-tighter text-xl uppercase leading-none hover:text-gray-500 transition"
>
    <Image
    src="/icons/icon4.png"
    alt="Icône"
    width={60}
    height={60}
    className="object-contain"
  />
  <span>
    Un Grand <br /> Raccourci
  </span>

</Link>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-xs font-bold tracking-wider uppercase text-gray-800">
          <Link href="/histoire" className="hover:text-gray-500 transition">
            NOTRE HISTOIRE
          </Link>

          <Link href="/film" className="hover:text-gray-500 transition">
            LE FILM
          </Link>
          <Link href="/coulisses" className="hover:text-gray-500 transition">LES COULISSES </Link>
          <Link href="/presse" className="hover:text-gray-500 transition">PRESSE</Link>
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
          alt="Communauté et équipe du film Un Grand Raccourci"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="mx-auto max-w-4xl text-center text-5xl font-bold text-white">
            Rejoignez l'aventure du film Un Grand Raccourci !
            <p>
            Montrons ensemble que les jeunes ont leur place en salle de cinéma.
          </p>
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
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.instagram.com/prod.hector/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://chat.whatsapp.com/JF5NcKZwya8KG9X6tAWA1m"
            target="_blank"
            rel="noopener noreferrer"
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