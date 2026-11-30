import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/assetPath";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // Sitemap указывается только после настройки реального домена (NEXT_PUBLIC_SITE_URL).
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
