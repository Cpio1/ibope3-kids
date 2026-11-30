import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/assetPath";

export const dynamic = "force-static";

/** Sitemap заполняется автоматически, когда задан NEXT_PUBLIC_SITE_URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  return [{ url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 }];
}
