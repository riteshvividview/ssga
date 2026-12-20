import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/register/result"] }, sitemap: new URL("/sitemap.xml", SITE.legacyUrl).href };
}
