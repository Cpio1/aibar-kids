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
