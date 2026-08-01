import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {

  const base =
    "https://www.ungrandraccourci.fr";

  return [
    {
      url: base,
      lastModified: new Date(),
    },

    {
      url: `${base}/film`,
      lastModified: new Date(),
    },

    {
      url: `${base}/histoire`,
      lastModified: new Date(),
    },

    {
      url: `${base}/coulisses`,
      lastModified: new Date(),
    },

    {
      url: `${base}/billets`,
      lastModified: new Date(),
    },

    {
      url: `${base}/contact`,
      lastModified: new Date(),
    },

    {
      url: `${base}/pari`,
      lastModified: new Date(),
    },
  ];
}