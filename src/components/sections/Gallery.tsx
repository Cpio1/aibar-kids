"use client";

import { m } from "framer-motion";
import { Expand, Images } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { galleryPhotos } from "@/data/gallery";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Lightbox } from "@/components/gallery/Lightbox";
import type { GalleryItem } from "@/components/gallery/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popIn, stagger } from "@/components/ui/motion";
import { PhotoPlaceholder } from "./Hero";
import { Cloud, Sparkle, Spiral, Star } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";
import { srcSetWithBasePath, withBasePath } from "@/lib/asset";

const PLACEHOLDER_COUNT = 6;
const VISIBLE = 6;

/** Асимметричная раскладка desktop: 6 фигурных ячеек в сетке 12×6. */
const DESKTOP_TILES = [
  { frame: "frame-blob", tilt: -1.5 },
  { frame: "frame-arch", tilt: 1 },
  { frame: "frame-pebble", tilt: -0.5 },
  { frame: "frame-leaf", tilt: 1.5 },
  { frame: "frame-egg", tilt: -1 },
  { frame: "frame-cloud", tilt: 2 },
];
const MOBILE_FRAMES = ["frame-blob", "frame-arch", "frame-pebble", "frame-leaf", "frame-egg", "frame-cloud"];
const MOBILE_RATIOS = ["1/1", "3/4", "4/3", "1/1", "3/4", "4/3"];

export function Gallery() {
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const hasPhotos = galleryPhotos.length > 0;

  const items: GalleryItem[] = useMemo(
    () =>
      hasPhotos
        ? galleryPhotos.map((p, i) => ({
            id: p.file,
            alt: p.alt?.[lang] || `${t.gallery.photoAlt} ${i + 1}`,
            photo: p,
          }))
        : Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => ({ id: `placeholder-${i}`, alt: t.gallery.placeholder, photo: null })),
    [hasPhotos, lang, t],
  );

  const visible = items.slice(0, VISIBLE);
  const hidden = items.length - visible.length;
  const close = useCallback(() => setIndex(null), []);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-clip bg-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="paper-dots absolute inset-0 opacity-50" />
        <Cloud className="absolute right-[2%] top-[4%] w-24 lg:w-28" anim="drift" duration={30} />
        <Spiral className="absolute left-[2%] bottom-[8%] hidden w-10 lg:block" anim="spin" duration={28} color="#FF927C" />
        <Star className="absolute left-[30%] top-[8%] w-4" anim="twinkle" color="#8278DF" />
      </div>

      <div className="screen-section relative mx-auto flex max-w-[1320px] flex-col justify-center px-4 py-12 sm:px-6 lg:px-8 lg:py-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" title={t.gallery.title} subtitle={hasPhotos ? t.gallery.subtitle : t.gallery.emptySubtitle} color="#4B40B5" />
          {hidden > 0 ? (
            <button
              type="button"
              onClick={() => setIndex(0)}
              className="focus-ring hidden min-h-11 items-center gap-2 self-start rounded-full bg-white px-5 font-extrabold text-grape-deep ring-2 ring-grape/30 transition hover:ring-grape lg:inline-flex lg:self-end"
            >
              <Images size={18} aria-hidden /> {t.gallery.showAll} ({items.length})
            </button>
          ) : null}
        </div>

        {/* Desktop: сетка помещается в экран — высота ограничена высотой окна */}
        <m.ul
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-6 hidden h-[clamp(360px,calc(100svh-var(--header-h)-210px),640px)] grid-cols-12 grid-rows-6 gap-4 lg:grid"
        >
          {visible.map((item, i) => {
            const tile = DESKTOP_TILES[i];
            const isLast = i === visible.length - 1 && hidden > 0;
            return (
              <m.li key={item.id} variants={popIn} className="min-h-0" style={gridPos(i)}>
                <Tile item={item} frame={tile.frame} tilt={tile.tilt} onOpen={() => setIndex(i)} openLabel={t.gallery.open} more={isLast ? `+${hidden}` : undefined} />
              </m.li>
            );
          })}
          <li aria-hidden className="pointer-events-none relative" style={{ gridColumn: "11 / 13", gridRow: "1 / 4" }}>
            <Sparkle className="absolute left-1/4 top-1/4 w-8" anim="twinkle" color="#FFBD59" />
            <Cloud className="absolute bottom-[10%] right-0 w-24" anim="drift" duration={20} />
          </li>
        </m.ul>

        {/* Mobile: две колонки с естественными пропорциями */}
        <m.ul variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
          {visible.map((item, i) => {
            const ratio = item.photo?.width && item.photo.height ? `${item.photo.width}/${item.photo.height}` : MOBILE_RATIOS[i % MOBILE_RATIOS.length];
            const isLast = i === visible.length - 1 && hidden > 0;
            return (
              <m.li key={item.id} variants={popIn} className={i % 2 === 1 ? "translate-y-5" : ""} style={{ aspectRatio: ratio }}>
                <Tile item={item} frame={MOBILE_FRAMES[i % MOBILE_FRAMES.length]} tilt={0} onOpen={() => setIndex(i)} openLabel={t.gallery.open} more={isLast ? `+${hidden}` : undefined} compact />
              </m.li>
            );
          })}
        </m.ul>
        {hidden > 0 ? (
          <button
            type="button"
            onClick={() => setIndex(0)}
            className="focus-ring mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 font-extrabold text-grape-deep ring-2 ring-grape/30 lg:hidden"
          >
            <Images size={18} aria-hidden /> {t.gallery.showAll} ({items.length})
          </button>
        ) : null}
      </div>

      <Lightbox items={items} index={index} onClose={close} onIndex={setIndex} />
      <Wave fill="#FFFFFF" variant={1} />
    </section>
  );
}

/** Явные позиции ячеек, чтобы композиция не «плыла» от количества фото. */
function gridPos(i: number) {
  const pos = [
    { gridColumn: "1 / 5", gridRow: "1 / 7" },
    { gridColumn: "5 / 8", gridRow: "1 / 4" },
    { gridColumn: "8 / 11", gridRow: "1 / 4" },
    { gridColumn: "5 / 9", gridRow: "4 / 7" },
    { gridColumn: "9 / 11", gridRow: "4 / 7" },
    { gridColumn: "11 / 13", gridRow: "4 / 7" },
  ];
  return pos[i];
}

function Tile({
  item,
  frame,
  tilt,
  onOpen,
  openLabel,
  more,
  compact = false,
}: {
  item: GalleryItem;
  frame: string;
  tilt: number;
  onOpen: () => void;
  openLabel: string;
  more?: string;
  compact?: boolean;
}) {
  return (
    <m.button
      type="button"
      onClick={onOpen}
      aria-label={`${openLabel}: ${item.alt}`}
      whileHover={{ scale: 1.03, rotate: tilt * -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      style={{ rotate: tilt }}
      className="focus-ring group relative block h-full w-full"
    >
      <span className={`${frame} relative block h-full w-full overflow-hidden bg-white`}>
        {item.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={withBasePath(item.photo.thumb)}
            srcSet={srcSetWithBasePath(item.photo.srcSet)}
            sizes={compact ? "50vw" : "(min-width: 1024px) 34vw, 50vw"}
            alt={item.alt}
            width={item.photo.width ?? undefined}
            height={item.photo.height ?? undefined}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <PhotoPlaceholder label={item.alt} compact />
        )}
        {more ? (
          <span className="absolute inset-0 grid place-items-center bg-grape-deep/70 text-3xl font-black text-white">{more}</span>
        ) : null}
      </span>
      <span
        aria-hidden
        className="absolute bottom-[8%] right-[8%] grid h-10 w-10 scale-75 place-items-center rounded-full bg-white text-grape-deep opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
      >
        <Expand size={18} />
      </span>
    </m.button>
  );
}
