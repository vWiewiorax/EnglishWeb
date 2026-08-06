import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard", "/lessons", "/vocabulary", "/flashcards", "/stats", "/achievements"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
