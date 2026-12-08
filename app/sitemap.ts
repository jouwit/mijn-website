import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jouwit.nl";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/diensten/websites`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/diensten/computerhulp`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/diensten/advies`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/diensten/zakelijk`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tarieven`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/wat-kost-een-laptop-opschonen`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
   {
      url: `${baseUrl}/blog/microsoft-365-werkplekken-uitbesteden`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/regio/overijssel`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/regio/gelderland`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/regio/noord-brabant`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
   url: `${baseUrl}/blog/bestaande-website-verbeteren-of-nieuwbouw`,
   lastModified: new Date("2026-12-04"),
   changeFrequency: "monthly",
   priority: 0.8,
 },
 {
      url: `${baseUrl}/regio/twente`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];
}