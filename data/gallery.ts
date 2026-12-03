/**
 * Фотогалерея.
 * 1. Положите фотографии (.webp / .jpeg, ~1600px по длинной стороне) в public/images/gallery/
 * 2. Добавьте запись в массив ниже. width/height — реальные размеры файла (для отсутствия скачков).
 *    Путь пишется от корня /public, без basePath — он добавляется автоматически (lib/assetPath).
 *    Регистр букв и расширение должны совпадать с именем файла (GitHub Pages чувствителен к регистру).
 *
 * Пример:
 * { src: "/images/gallery/playroom.webp", width: 1600, height: 1200,
 *   alt: { kk: "Ойын бөлмесі", ru: "Игровая комната" } },
 *
 * Пока массив пустой, в галерее показывается аккуратное состояние «Скоро здесь появятся фото».
 */
export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: { kk: string; ru: string };
};

/** Фото на главном экране (справа). Пустое значение (null) — показывается иллюстрация. */
export const heroPhoto: GalleryPhoto | null = {
  src: "/images/gallery/main-page.jpeg",
  width: 1280,
  height: 960,
  alt: {
    kk: "iBópe-3 балабақшасының топтық бөлмесі: ойыншықтар, үстелдер және ұлттық өрнекті кілем",
    ru: "Групповая комната детского сада iBópe-3: игрушки, столики и ковёр с национальным орнаментом",
  },
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/gallery/image1.jpeg",
    width: 960,
    height: 1280,
    alt: { kk: "Екі қабатты төсектері бар жатын бөлме", ru: "Спальня с двухъярусными кроватями" },
  },
  {
    src: "/images/gallery/image2.jpeg",
    width: 960,
    height: 1280,
    alt: { kk: "Жұмсақ орындықтар мен шатыры бар ойын бөлмесі", ru: "Игровая комната с креслами-мешками и шатром" },
  },
  {
    src: "/images/gallery/image3.jpeg",
    width: 960,
    height: 1280,
    alt: { kk: "Балаларға арналған жеке шкафтары бар киім ауыстыратын бөлме", ru: "Раздевалка с индивидуальными шкафчиками" },
  },
  {
    src: "/images/gallery/image4.jpeg",
    width: 960,
    height: 1280,
    alt: { kk: "Ойыншық сөрелері мен ұлттық өрнекті кілемі бар ойын бөлмесі", ru: "Игровая с полками для игрушек и ковром с орнаментом" },
  },
  {
    src: "/images/gallery/image5.jpeg",
    width: 960,
    height: 1280,
    alt: { kk: "Қабырғадағы дамытушы бизибордтар", ru: "Развивающие бизиборды на стене" },
  },
];
