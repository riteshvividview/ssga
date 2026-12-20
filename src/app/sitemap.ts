import type { MetadataRoute } from "next";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: new URL(r, SITE.legacyUrl).href }));
}
