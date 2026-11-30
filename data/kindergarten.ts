/**
 * Центральные данные детского сада.
 * Изменяйте значения здесь — они автоматически обновятся во всех секциях сайта.
 */
export const kindergarten = {
  legalName: "ТОО «iBópe-3»",
  brand: "iBópe-3",
  phoneDisplay: "+7 705 273 60 26",
  phoneHref: "tel:+77052736026",
  whatsappHref: "https://wa.me/77052736026",
  groupsCount: 2,
  ageFrom: 2,
  ageTo: 6,
  mealsPerDay: 5,
  hours: { open: "08:00", close: "18:00" },

  /**
   * Ссылка на карточку в 2GIS (например, https://2gis.kz/...).
   * Пока пусто — кнопка «Открыть карту» ищет адрес в 2GIS по тексту, без выдуманных координат.
   */
  map2gisUrl: "",
  /**
   * Ссылка для встраивания интерактивной карты 2GIS (iframe src из конструктора виджетов 2GIS).
   * Пока пусто — карта не показывается.
   */
  map2gisEmbedUrl: "",

  /**
   * Реальная фотография детского сада для раздела «О нас» (например "/images/about.webp").
   * Пока пусто — показывается декоративная иллюстрация.
   */
  aboutPhoto: "",

  /** Меню питания: PDF в /public/documents/ (например "/documents/menu.pdf") или внешняя ссылка. */
  menuUrl: "",
} as const;

/** Адрес для поиска в 2GIS, если точная ссылка ещё не указана. */
export function get2gisLink(): string {
  if (kindergarten.map2gisUrl) return kindergarten.map2gisUrl;
  return `https://2gis.kz/search/${encodeURIComponent("СТ Энергия, 34")}`;
}

/**
 * Группы детского сада. Названия и описания — в data/translations.ts (groups.items).
 * Здесь задаётся только оформление каждой карточки.
 */
export const groups = [
  { id: "group-1", accent: "blue", mascot: "bear" },
  { id: "group-2", accent: "coral", mascot: "bunny" },
] as const;

export type GroupConfig = (typeof groups)[number];
