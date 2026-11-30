import type { NextConfig } from "next";

/**
 * basePath задаётся через переменную окружения NEXT_PUBLIC_BASE_PATH.
 *  - GitHub Pages (project URL): NEXT_PUBLIC_BASE_PATH=/repository-name
 *  - Собственный домен / корень хостинга: переменная пустая или не задана.
 */
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
