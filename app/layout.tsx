import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations, DEFAULT_LANG } from "@/data/translations";
import { SITE_URL, assetPath } from "@/lib/assetPath";
import "./globals.css";

// Nunito — округлый шрифт с полной поддержкой казахских букв (подмножество cyrillic-ext).
const nunito = Nunito({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-nunito",
  preload: true,
});

const t = translations[DEFAULT_LANG];
const ogImage = SITE_URL ? `${SITE_URL}/og-image.png` : undefined;

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: t.meta.title,
  description: t.meta.description,
  applicationName: "iBópe-3",
  ...(SITE_URL ? { alternates: { canonical: "/" } } : {}),
  icons: {
    icon: [{ url: assetPath("/favicon.svg"), type: "image/svg+xml" }],
    apple: [{ url: assetPath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: "iBópe-3",
    title: t.meta.title,
    description: t.meta.description,
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: "iBópe-3" }] } : {}),
  },
  twitter: {
    card: ogImage ? "summary_large_image" : "summary",
    title: t.meta.title,
    description: t.meta.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFCF2",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={DEFAULT_LANG} className={nunito.variable} style={{ colorScheme: "light" }}>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
