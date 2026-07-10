import type { Metadata } from "next";
import Script from "next/script";
import CoulissesClient from "./CoulissesClient";


export const metadata: Metadata = {
  title:
    "Les coulisses du film Un Grand Raccourci | Tournage en Bretagne",

  description:
    "Découvrez les coulisses du tournage de Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers : préparation, équipe et aventure du film.",

  alternates: {
    canonical:
      "https://www.ungrandraccourci.fr/coulisses",
  },

  openGraph: {
    title:
      "Les coulisses du film Un Grand Raccourci",
    description:
      "Plongez dans les coulisses du tournage du film Un Grand Raccourci.",
    url:
      "https://www.ungrandraccourci.fr/coulisses",
    siteName:
      "Un Grand Raccourci",
    locale:
      "fr_FR",
    type:
      "website",
    images: [
      {
        url: "/coulisse5.JPG",
        width: 1200,
        height: 630,
        alt:
          "Coulisses du tournage du film Un Grand Raccourci",
      },
    ],
  },
};


export default function CoulissesPage() {
  return (
    <>
      <Script
        id="coulisses-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",

            "name":
              "Les coulisses du film Un Grand Raccourci",

            "description":
              "Découvrez le tournage et la création du film Un Grand Raccourci.",

            "about": {
              "@type": "Movie",
              "name":
                "Un Grand Raccourci",
            },

            "creator": [
              {
                "@type": "Person",
                "name":
                  "Armand Foëx",
              },
              {
                "@type": "Person",
                "name":
                  "Clément Devilliers",
              },
            ],
          }),
        }}
      />

      <CoulissesClient />
    </>
  );
}