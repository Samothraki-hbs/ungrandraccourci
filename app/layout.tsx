import type { Metadata } from "next";
import { Geist, Geist_Mono, Bodoni_Moda } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Image from "next/image";
import PageNewsletterGate from "./components/PageNewsletterGate";
import { Analytics } from "@vercel/analytics/next";

// Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-bodoni",
});
const aeonik = localFont({
  src: [
    {
      path: "./fonts/AeonikRegular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/AeonikRegularItalic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/AeonikLight.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/AeonikLightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "./fonts/AeonikBold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/AeonikBoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-aeonik",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ungrandraccourci.fr"),

  title: {
    default: "Un Grand Raccourci — Film d'Armand Foëx et Clément Devilliers",
    template: "%s | Un Grand Raccourci",
  },

  description:
    "Découvrez Un Grand Raccourci, le film d'Armand Foëx et Clément Devilliers produit par Andromaque Films. Sortie au cinéma le 12 août 2026.",

  alternates: {
    canonical: "https://www.ungrandraccourci.fr",
  },

  authors: [
    {
      name: "Armand Foëx",
    },
    {
      name: "Clément Devilliers",
    },
  ],

  creator: "Andromaque Films",

  publisher: "Andromaque Films",

  category: "Film",

  icons: {
    icon: "/icon4.png",
    apple: "/icon4.png",
  },

  openGraph: {
    title: "Un Grand Raccourci",
    description:
      "Le film d'Armand Foëx et Clément Devilliers. Au cinéma le 12 août 2026.",
    url: "https://www.ungrandraccourci.fr",
    siteName: "Un Grand Raccourci",
    locale: "fr_FR",
    type: "website",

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
    title: "Un Grand Raccourci",
    description: "Le nouveau film d'Armand Foëx et Clément Devilliers.",
    images: ["/opengraph-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${aeonik.variable} ${geistSans.variable} ${geistMono.variable} ${bodoni.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-black text-white">
        <main className="flex-1">{children}</main>

        <PageNewsletterGate />
        <Analytics />

        {/* FOOTER GLOBAL */}
        <footer className="w-full bg-black border-t border-zinc-900 mt-20 px-6 py-16">
          <div className="max-w-6xl mx-auto text-center space-y-10">
            {/* ================= CAST ================= */}
            <div className="space-y-3 tracking-[0.18em] uppercase">
              <p className="text-zinc-200 text-sm sm:text-base font-medium">
                UN FILM DE{" "}
                <span className="text-white font-bold">ARMAND FOËX</span> ET{" "}
                <span className="text-white font-bold">CLÉMENT DEVILLIERS</span>
              </p>

              <p className="text-zinc-300 text-sm">
                PRODUIT PAR{" "}
                <span className="text-white font-semibold">
                  HECTOR BELGODÈRE-SORIA
                </span>
              </p>

              <p className="text-zinc-300 text-sm">
                AVEC <span className="text-white">SARA MONTPETIT</span>{" "}
                <span className="text-white">LOUISE LABÈQUE</span>{" "}
                <span className="text-white">JULES POIRIER</span>{" "}
                <span className="text-white">FRANÇOIS LE BRIS</span>
              </p>
            </div>

            {/* ================= TECH BLOCK ================= */}
            <div className="max-w-4xl mx-auto text-zinc-400 text-xs sm:text-sm leading-7 tracking-wide">
              <p>
                AVEC OLIVIER RABOURDIN • ANJA VERDEROSA • SABRINA SEYVECOU •
                ÉRIC FREY • IGOR KOVALSKY • GUILLAUME ERCKER • NOÉMIE MOREL
              </p>

              <p className="mt-6 text-zinc-500">
                Hector Belgodère-Soria présente un film de Armand Foëx et
                Clément Devilliers scénario Clément Devilliers avec la
                collaboration de François Le Bris directeur de casting Timothé
                Fiorini directeur de production Colin Roy assistant mise en
                scène Ethan Renault scripte Émilien Le Labourier directeur de la
                photographie Loévenn Gautier chef son Zac Mouillon cheffe
                décoratrice Andréa Coudon cheffe costumière Sandrine Weil Cheffe
                maquilleuse coiffeuse Lucie Pichon Régisseuse générale Capucine
                Varlet une musique originale de Zac Mouillon avec la
                collaboration de Tanguy Peter, Jacques de Guigne, Lucas Chipault
                et 10.3 directeur de post-production Pablo Doligez chef monteur
                Armand Foëx cheffe étalonneuse Inès-Henry Manceau chef mixeur
                Barttolo Labescau une production Andromaque Films en
                co-production avec La cave à Films avec la participation de UFO
                Distribution avec l’aide de la région île-de-France en
                partenariat avec le CNC.
              </p>
            </div>
            {/* LOGOS */}
            <div className="flex flex-wrap justify-center items-center gap-10 mt-10">
              <div className="relative w-28 h-12">
                <Image
                  src="/logos/cnc.png"
                  alt="CNC"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="relative w-32 h-12">
                <Image
                  src="/logos/region-idf.png"
                  alt="Région Île-de-France"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="relative w-28 h-12">
                <Image
                  src="/logos/ufo.png"
                  alt="UFO Distribution"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="relative w-32 h-12">
                <Image
                  src="/logos/andromaque.png"
                  alt="Andromaque Films"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="relative w-32 h-12">
                <Image
                  src="/logos/cckb.png"
                  alt="CCKB"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="relative w-32 h-12">
                <Image
                  src="/logos/caveafilms.png"
                  alt="La Cave à films"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
