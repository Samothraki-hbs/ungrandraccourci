import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notre histoire — Un Grand Raccourci",
  description:
    "Découvrez l'histoire de la création du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers : une aventure cinématographique née d'une équipe de jeunes passionnés.",

  openGraph: {
    title: "Notre histoire — Un Grand Raccourci",
    description:
      "L'histoire d'un premier long-métrage réalisé par Armand Foëx et Clément Devilliers.",
    url: "https://www.ungrandraccourci.fr/histoire",
    siteName: "Un Grand Raccourci",
    images: [
      {
        url: "/histoire.JPG",
        width: 1800,
        height: 1000,
        alt: "L'équipe du film Un Grand Raccourci",
      },
    ],
    locale: "fr_FR",
    type: "article",
  },

  twitter: {
    card: "summary_large_image",
    title: "Notre histoire — Un Grand Raccourci",
    description:
      "Découvrez la fabrication du film Un Grand Raccourci.",
    images: ["/histoire.JPG"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function HistoireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}