import { MetadataRoute } from "next";
import { BUSINESS } from "@/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${BUSINESS.website}/sitemap.xml`,
    host: BUSINESS.website,
  };
}
