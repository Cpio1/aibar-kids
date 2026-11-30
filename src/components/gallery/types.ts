import type { GalleryPhoto } from "@/data/gallery";

/** Элемент галереи: реальное фото или заглушка (пока фотографий нет). */
export type GalleryItem = { id: string; alt: string; photo: GalleryPhoto | null };
