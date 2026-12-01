import type { GalleryPhoto } from "@/data/gallery";

/** Элемент галереи: реальное фото и подпись на текущем языке. */
export type GalleryItem = { id: string; alt: string; photo: GalleryPhoto };
