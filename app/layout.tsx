import type { Metadata } from "next";
import { Geist, Geist_Mono, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Newsletter from "./components/Newsletter";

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

// Metadata
export const metadata: Metadata = {
  title: "UN GRAND RACCOURCI",
  description: "Sortie le 12 août",
  icons: {
    icon: "/imgfilm.jpg",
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
      className={`${geistSans.variable} ${geistMono.variable} ${bodoni.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-black text-white">
        <main className="flex-1">
          {children}
        </main>

        <Newsletter />

        {/* FOOTER GLOBAL */}
        <footer className="w-full bg-black border-t border-zinc-900 mt-20 px-6 py-16">

          <div className="max-w-6xl mx-auto text-center space-y-10">

            {/* ================= CAST ================= */}
            <div className="space-y-3 tracking-[0.18em] uppercase">

              <p className="text-zinc-200 text-sm sm:text-base font-medium">
                UN FILM DE <span className="text-white font-bold">ARMAND FOËX</span> ET{" "}
                <span className="text-white font-bold">CLÉMENT DEVILLIERS</span>
              </p>

              <p className="text-zinc-300 text-sm">
                PRODUIT PAR{" "}
                <span className="text-white font-semibold">
                  HECTOR BELGODÈRE-SORIA
                </span>
              </p>

              <p className="text-zinc-300 text-sm">
                AVEC{" "}
                <span className="text-white">SARA MONTPETIT</span>{" "}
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
                ANDROMAQUE FILMS présente UN FILM DE ARMAND FOËX ET CLÉMENT DEVILLIERS
                scénario CLÉMENT DEVILLIERS image FRANÇOIS REGE chef décorateur TIMOTHÉE VOISIN
                direction de production COLIN RIPY montage ETHAN RENAULT scripte ÉMILIEN LE JALOUX
                premier assistant réalisateur LÉO MILAUTRE son ZAC MOULOUDI décors STEPHANUS ANDREAS CRISTIAN
                costumes LUCIE PICHON régisseur général CAPUCINE VARLET musique LOÏZ MOULOUDI
                mixage TANGUY PETER et JACQUES DE QUINÉ effets visuels PAOLO DELGADO
                production ANDROMAQUE FILMS en co-production UFO DISTRIBUTION
                avec le soutien du CNC, de la RÉGION ÎLE-DE-FRANCE, La Cave à Films et la Communauté des communes du Kreiz-Breizh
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

            {/* ================= LEGAL ================= */}
            <div className="border-t border-zinc-800 pt-6 text-xs text-zinc-600 space-y-4">

              <p>
                © {new Date().getFullYear()} - UN GRAND RACCOURCI
              </p>

              <div className="flex justify-center gap-6">
                <a className="hover:text-zinc-400 transition" href="/mentions-legales">
                  Mentions légales
                </a>
                <a className="hover:text-zinc-400 transition" href="/politique-de-confidentialite">
                  Confidentialité
                </a>
              </div>

            </div>

          </div>
        </footer>

      </body>
    </html>
  );
}