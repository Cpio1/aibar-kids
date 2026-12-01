import manifest from "./gallery-manifest.json";

export type GalleryPhoto = {
  file: string;
  src: string;
  thumb: string;
  srcSet: string | null;
  width: number | null;
  height: number | null;
  alt: { kz?: string; ru?: string } | null;
};

/** Автоматически заполняется скриптом scripts/build-gallery.mjs */
export const galleryPhotos = manifest as GalleryPhoto[];

/** Фото из public/images/gallery/ по имени файла (для Hero и «О нас»). */
export function findGalleryPhoto(file: string | undefined): GalleryPhoto | null {
  if (!file) return null;
  return galleryPhotos.find((p) => p.file === file) ?? null;
}

/** Пропорции фото (ширина / высота); 4:3, если размеры неизвестны. */
export function photoAspect(photo: GalleryPhoto): number {
  return photo.width && photo.height ? photo.width / photo.height : 4 / 3;
}
