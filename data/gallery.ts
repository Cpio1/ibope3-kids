/**
 * Фотогалерея.
 * 1. Положите фотографии (лучше .webp, ~1600px по длинной стороне) в public/images/gallery/
 * 2. Добавьте запись в массив ниже. width/height — реальные размеры файла (для отсутствия скачков).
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

export const galleryPhotos: GalleryPhoto[] = [];
