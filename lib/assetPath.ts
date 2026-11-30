/**
 * Возвращает путь к статическому ресурсу из /public с учётом basePath.
 * assetPath("/images/gallery/1.webp") → "/repo-name/images/gallery/1.webp" (GitHub Pages)
 *                                    → "/images/gallery/1.webp"           (свой домен)
 * Внешние ссылки (http, https, mailto, tel, data) возвращаются без изменений.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  if (!path) return path;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

/** Адрес сайта для canonical/sitemap; пустая строка, пока домен не подключён. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");
