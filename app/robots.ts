import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // Share images are public assets referenced by Open Graph and BlogPosting.
        allow: site.indexable ? ["/", "/api/og$", "/api/og?"] : undefined,
        disallow: site.indexable ? ["/api/"] : ["/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
