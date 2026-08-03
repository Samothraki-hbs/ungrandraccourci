import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { articles } from "./data";
import SiteNav from "../components/SiteNav";

export const metadata: Metadata = {
  title: "Presse | Un Grand Raccourci — Critiques, interviews et articles",

  description:
    "Retrouvez toutes les critiques, interviews et articles de presse autour du film Un Grand Raccourci réalisé par Armand Foëx et Clément Devilliers.",

  alternates: {
    canonical: "https://www.ungrandraccourci.fr/presse",
  },

  openGraph: {
    title: "Revue de presse — Un Grand Raccourci",

    description:
      "Toutes les retombées presse, critiques et interviews du film.",

    url: "https://www.ungrandraccourci.fr/presse",

    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Un Grand Raccourci - Revue de presse",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function PressePage() {
  return (
    <>
      <Script
        id="presse-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",

            "@type": "CollectionPage",

            name: "Revue de presse Un Grand Raccourci",

            description:
              "Articles, critiques et interviews autour du film Un Grand Raccourci.",

            url: "https://www.ungrandraccourci.fr/presse",

            isPartOf: {
              "@type": "WebSite",
              name: "Un Grand Raccourci",
            },
          }),
        }}
      />

      <div className="relative min-h-screen text-black font-sans overflow-hidden">
        <div className="fixed inset-0 -z-20"></div>

        {/* léger dégradé */}
        <div className="fixed inset-0 bg-gradient-to-b from-black/30 via-black/10 to-white/10 -z-10" />

        {/* NAVIGATION */}

        <SiteNav active="/presse" variant="fixed" />

        <main className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-yellow-300 uppercase tracking-[0.35em] text-xs font-bold">
            DOSSIER DE PRESSE
          </p>

          <h1 className="mt-4 text-5xl md:text-7xl font-black uppercase text-black">
            Revue de presse du film Un Grand Raccourci
          </h1>

          <div className="h-px bg-white/20 my-14" />

          <div className="text-center mb-16">
            <span className="inline-block bg-yellow-300 text-black font-black uppercase tracking-widest px-4 py-2 rounded-full text-xs">
              REVUE DE PRESSE
            </span>

            <h2 className="mt-6 text-4xl md:text-6xl font-black uppercase tracking-tight">
              Ils parlent du film
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-gray-700 text-lg leading-relaxed">
              Retrouvez toutes les critiques, interviews, émissions radio et
              articles consacrés à <strong>Un Grand Raccourci</strong>.
            </p>
          </div>

          <div className="grid gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="
          rounded-3xl
          border border-white/60
          bg-white/70
          backdrop-blur-md
          shadow-xl
          p-8
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-2xl
        "
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div>
                    <span className="inline-block bg-black text-white text-[11px] uppercase tracking-[0.25em] px-3 py-1 rounded-full">
                      {article.type}
                    </span>

                    <h3 className="text-3xl font-black mt-5">
                      {article.media}
                    </h3>

                    <p className="mt-3 text-lg text-gray-700 leading-relaxed">
                      {article.title}
                    </p>
                  </div>

                  <div className="text-sm uppercase tracking-widest text-gray-400">
                    {article.date}
                  </div>
                </div>

                <blockquote className="mt-8 border-l-4 border-yellow-300 pl-6">
                  <p className="text-xl italic leading-relaxed text-gray-800">
                    « {article.quote} »
                  </p>
                </blockquote>

                <div className="mt-8">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
            inline-flex
            items-center
            gap-3
            rounded-full
            bg-yellow-300
            text-black
            font-black
            uppercase
            px-7
            py-3
            hover:bg-white
            transition
            "
                  >
                    Lire l'article
                    <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
