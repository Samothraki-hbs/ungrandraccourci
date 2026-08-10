import type { Metadata } from "next";
import Script from "next/script";
import { supabase } from "@/lib/supabase";
import SeancesTable from "./SeancesTable";

export const metadata: Metadata = {
  title: "Avant-premières du film Un Grand Raccourci | Séances cinéma",
  description:
    "Retrouvez toutes les avant-premières et projections du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers.",

  alternates: {
    canonical: "https://www.ungrandraccourci.fr/billets",
  },

  openGraph: {
    title: "Avant-premières | Un Grand Raccourci",
    description:
      "Découvrez les prochaines projections du film Un Grand Raccourci près de chez vous.",
    url: "https://www.ungrandraccourci.fr/billets",
    siteName: "Un Grand Raccourci",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/banniere.jpg",
        width: 1200,
        height: 630,
        alt: "Avant-premières du film Un Grand Raccourci",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Avant-premières | Un Grand Raccourci",
    description: "Toutes les séances du film Un Grand Raccourci.",
    images: ["/banniere.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function SeancesPage() {
  const { data: seances, error } = await supabase.from("seance").select("*");

  // En cas d’échec (Supabase injoignable, configuration manquante…) on rend la
  // page complète avec un message d’attente plutôt que l’erreur technique
  // brute, qui laissait le visiteur devant un « Erreur : TypeError: fetch
  // failed » sans navigation ni pied de page.
  if (error) {
    console.error(
      "[billets] chargement des séances impossible:",
      error.message,
    );
    return <SeancesTable seances={[]} indisponible />;
  }

  return (
    <>
      <Script
        id="screening-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Movie",

            name: "Un Grand Raccourci",

            description:
              "Film français réalisé par Armand Foëx et Clément Devilliers.",

            director: [
              {
                "@type": "Person",
                name: "Armand Foëx",
              },
              {
                "@type": "Person",
                name: "Clément Devilliers",
              },
            ],

            productionCompany: {
              "@type": "Organization",
              name: "Andromaque Films",
            },

            event: (seances || []).map((seance) => {
              const hasDateTime = Boolean(seance.date_seance && seance.heure_seance);

              return {
                "@type": "ScreeningEvent",
                name: "Avant-première Un Grand Raccourci",
                ...(hasDateTime
                  ? {
                      startDate: `${seance.date_seance}T${seance.heure_seance}`,
                    }
                  : {}),
                location: {
                  "@type": "MovieTheater",
                  name: seance.cinema,
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: seance.ville,
                    addressCountry: "FR",
                  },
                },
                offers: seance.site
                  ? {
                      "@type": "Offer",
                      url: seance.site,
                      availability: seance.complet
                        ? "https://schema.org/SoldOut"
                        : "https://schema.org/InStock",
                    }
                  : undefined,
              };
            }),
          }),
        }}
      />

      <SeancesTable seances={seances || []} />
    </>
  );
}
