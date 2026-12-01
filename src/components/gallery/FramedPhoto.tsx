import type { ReactNode } from "react";
import type { GalleryPhoto } from "@/data/gallery";
import { Photo } from "./Photo";

/**
 * Фото-«наклейка» в стиле «Маленькие исследователи»:
 * цветная фигурная подложка со сдвигом + фото в той же фигурной рамке + полоска «скотча».
 * Контейнер задаёт размер; при aspect-ratio контейнера = пропорциям фото
 * изображение не обрезается (кроме мягких скруглений рамки).
 */
export function FramedPhoto({
  photo,
  alt,
  frame,
  accent,
  tape,
  sizes,
  loading = "lazy",
  zoom = false,
  children,
}: {
  photo: GalleryPhoto;
  alt: string;
  /** frame-soft | frame-pebble | frame-leaf | frame-arch … (см. globals.css) */
  frame: string;
  /** цвет подложки */
  accent: string;
  /** цвет «скотча»; не указан — без скотча */
  tape?: string;
  sizes: string;
  loading?: "lazy" | "eager";
  /** лёгкое увеличение при наведении (для кликабельных плиток) */
  zoom?: boolean;
  children?: ReactNode;
}) {
  return (
    <span className="relative block h-full w-full">
      <span aria-hidden className={`${frame} absolute inset-0 translate-x-[5px] translate-y-[7px] sm:translate-x-[8px] sm:translate-y-[10px]`} style={{ backgroundColor: accent }} />
      <span className={`${frame} relative block h-full w-full overflow-hidden bg-sun-soft`}>
        <Photo
          photo={photo}
          alt={alt}
          sizes={sizes}
          loading={loading}
          className={`h-full w-full object-cover ${zoom ? "transition-transform duration-500 group-hover:scale-[1.04]" : ""}`}
        />
        {children}
      </span>
      {tape ? (
        <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-6 rounded-sm opacity-70 sm:-top-2.5 sm:h-5 sm:w-16" style={{ backgroundColor: tape }} />
      ) : null}
    </span>
  );
}
