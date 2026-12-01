"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, Expand, Images } from "lucide-react";
import { useCallback, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { galleryPhotos, photoAspect } from "@/data/gallery";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Lightbox } from "@/components/gallery/Lightbox";
import { FramedPhoto } from "@/components/gallery/FramedPhoto";
import type { GalleryItem } from "@/components/gallery/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popIn, stagger } from "@/components/ui/motion";
import { Cloud, Sparkle, Spiral, Star } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";

/** Desktop: до 8 фото на странице (2 ряда), дальше — пагинация. */
const DESKTOP_PAGE = 8;
/** Mobile: сначала 4–6 фото (сколько нужно, чтобы колонки были ровными), дальше — по 4 кнопкой «Показать ещё». */
const MOBILE_STEP = 4;
const MOBILE_FIRST_MAX = 6;

/** Мягкие фигурные рамки: углы срезаются минимально, важные части фото остаются в кадре. */
const FRAMES = ["frame-soft", "frame-pebble", "frame-leaf", "frame-soft", "frame-arch", "frame-pebble", "frame-leaf", "frame-soft"];
const ACCENTS = ["#FFBD59", "#79CBEA", "#FF927C", "#8278DF"];
const TAPES = ["#79CBEA", "#FF927C", "#FFBD59", "#8278DF"];
const TILTS = [-1.5, 1, -0.6, 1.4, -1.1, 0.7, 1.2, -0.9];

export function Gallery() {
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(0);
  const [mobileExtra, setMobileExtra] = useState(0);

  const items: GalleryItem[] = useMemo(
    () =>
      galleryPhotos.map((p, i) => ({
        id: p.file,
        alt: p.alt?.[lang] || `${t.gallery.photoAlt} ${i + 1}`,
        photo: p,
      })),
    [lang, t],
  );

  const pages = useMemo(() => paginate(items.length, DESKTOP_PAGE), [items.length]);
  const close = useCallback(() => setIndex(null), []);
  const goPage = (p: number) => {
    setDir(p > page ? 1 : -1);
    setPage(p);
  };

  if (items.length === 0) return null;

  const current = pages[Math.min(page, pages.length - 1)];
  const rows = splitRows(items.slice(current.start, current.end), current.start);
  const hasPages = pages.length > 1;
  const mobileCount = firstMobileCount(items.map((it) => photoAspect(it.photo))) + mobileExtra;
  const mobileVisible = items.slice(0, mobileCount);
  const mobileRest = items.length - mobileVisible.length;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-clip bg-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="paper-dots absolute inset-0 opacity-50" />
        <Cloud className="absolute right-[2%] top-[4%] w-24 lg:w-28" anim="drift" duration={30} />
        <Spiral className="absolute left-[2%] bottom-[8%] hidden w-10 lg:block" anim="spin" duration={28} color="#FF927C" />
        <Star className="absolute left-[30%] top-[8%] w-4" anim="twinkle" color="#8278DF" />
        <Sparkle className="absolute right-[3%] bottom-[14%] hidden w-7 lg:block" anim="twinkle" delay={0.8} color="#FFBD59" />
      </div>

      <div className="screen-section relative mx-auto flex max-w-[1320px] flex-col justify-center px-4 py-12 sm:px-6 lg:px-8 lg:py-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" title={t.gallery.title} subtitle={t.gallery.subtitle} color="#4B40B5" />
          <button
            type="button"
            onClick={() => setIndex(0)}
            className="focus-ring hidden min-h-11 shrink-0 items-center gap-2 self-end rounded-full bg-white px-5 font-extrabold text-grape-deep ring-2 ring-grape/30 transition hover:ring-grape lg:inline-flex"
          >
            <Images size={18} aria-hidden /> {t.gallery.showAll} ({items.length})
          </button>
        </div>

        {/* Desktop: ряды с точными пропорциями фото; высота рядов ограничена высотой экрана под шапкой */}
        <div
          className="relative mt-6 hidden lg:block"
          style={{ "--gal-h": `clamp(320px, calc(100svh - var(--header-h) - ${hasPages ? 290 : 232}px), 660px)` } as CSSProperties}
        >
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <m.div
              key={page}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 40 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -40 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex h-[var(--gal-h)] flex-col justify-center gap-5"
            >
              {rows.map((row, r) => {
                const sum = row.reduce((acc, it) => acc + photoAspect(items[it].photo), 0);
                const rowH = rows.length > 1 ? "((var(--gal-h) - 1.25rem) / 2)" : "(var(--gal-h) * 0.62)";
                return (
                  <m.ul
                    key={r}
                    variants={stagger(0.07, r * 0.12)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-40px" }}
                    className="mx-auto flex max-w-full items-center gap-5"
                    style={{ width: `min(100%, calc(${rowH} * ${sum.toFixed(4)} + ${row.length - 1} * 1.25rem))` }}
                  >
                    {row.map((i) => {
                      const a = photoAspect(items[i].photo);
                      return (
                        <m.li key={items[i].id} variants={popIn} className="min-w-0" style={{ flex: `${a} 1 0%`, aspectRatio: a }}>
                          <Tile item={items[i]} i={i} onOpen={() => setIndex(i)} openLabel={t.gallery.open} sizes="(min-width: 1024px) 30vw, 1px" />
                        </m.li>
                      );
                    })}
                  </m.ul>
                );
              })}
            </m.div>
          </AnimatePresence>

          {hasPages ? (
            <nav aria-label={t.gallery.title} className="mt-5 flex items-center justify-center gap-3">
              <PageArrow label={t.gallery.prevPage} disabled={page === 0} onClick={() => goPage(page - 1)}>
                <ChevronLeft size={22} aria-hidden />
              </PageArrow>
              <ol className="flex items-center gap-2">
                {pages.map((_, p) => (
                  <li key={p}>
                    <button
                      type="button"
                      onClick={() => goPage(p)}
                      aria-label={`${t.gallery.page} ${p + 1}`}
                      aria-current={p === page ? "page" : undefined}
                      className="focus-ring grid h-11 w-11 place-items-center"
                    >
                      <span className={`block h-3 rounded-full transition-all ${p === page ? "w-8 bg-grape-deep" : "w-3 bg-grape/35 hover:bg-grape/60"}`} />
                    </button>
                  </li>
                ))}
              </ol>
              <PageArrow label={t.gallery.nextPage} disabled={page === pages.length - 1} onClick={() => goPage(page + 1)}>
                <ChevronRight size={22} aria-hidden />
              </PageArrow>
            </nav>
          ) : null}
        </div>

        {/* Mobile: две колонки-«стопки» с естественными пропорциями фото */}
        <div className="mt-6 grid grid-cols-2 items-start gap-3 lg:hidden">
          {masonry(mobileVisible.map((it) => photoAspect(it.photo))).map((col, c) => (
            <m.ul key={c} variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-30px" }} className="flex min-w-0 flex-col gap-3.5">
              {col.map((i) => (
                <m.li key={items[i].id} variants={popIn} style={{ aspectRatio: photoAspect(items[i].photo) }}>
                  <Tile item={items[i]} i={i} onOpen={() => setIndex(i)} openLabel={t.gallery.open} sizes="(min-width: 1024px) 1px, 48vw" compact />
                </m.li>
              ))}
            </m.ul>
          ))}
        </div>
        {mobileRest > 0 ? (
          <button
            type="button"
            onClick={() => setMobileExtra((n) => n + MOBILE_STEP)}
            className="focus-ring mx-auto mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-extrabold text-grape-deep ring-2 ring-grape/30 lg:hidden"
          >
            <ChevronDown size={20} aria-hidden /> {t.gallery.showMore} (+{Math.min(mobileRest, MOBILE_STEP)})
          </button>
        ) : null}
      </div>

      <Lightbox items={items} index={index} onClose={close} onIndex={setIndex} />
      <Wave fill="#FFFFFF" variant={1} />
    </section>
  );
}

/** Делит n фото на страницы поровну (7 → [7], 10 → [5, 5], 17 → [6, 6, 5]). */
function paginate(n: number, max: number) {
  const count = Math.max(1, Math.ceil(n / max));
  const per = Math.ceil(n / count);
  return Array.from({ length: count }, (_, p) => ({ start: p * per, end: Math.min(n, (p + 1) * per) }));
}

/** Делит страницу на 1–2 ряда так, чтобы суммарная «ширина» рядов была близкой. */
function splitRows(pageItems: GalleryItem[], offset: number): number[][] {
  const idx = pageItems.map((_, i) => offset + i);
  if (pageItems.length <= 3) return [idx];
  const aspects = pageItems.map((it) => photoAspect(it.photo));
  const total = aspects.reduce((a, b) => a + b, 0);
  let best = 2;
  let bestDiff = Infinity;
  let acc = 0;
  for (let k = 1; k < aspects.length; k++) {
    acc += aspects[k - 1];
    if (k < 2 || aspects.length - k < 2) continue;
    const diff = Math.abs(total - 2 * acc);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = k;
    }
  }
  return [idx.slice(0, best), idx.slice(best)];
}

/** Раскладка по двум колонкам: каждое фото — в более короткую колонку (порядок стабилен). */
function masonry(aspects: number[]): number[][] {
  return masonryLayout(aspects).cols;
}

function masonryLayout(aspects: number[]) {
  const cols: number[][] = [[], []];
  const h = [0, 0];
  aspects.forEach((a, i) => {
    const c = h[0] <= h[1] ? 0 : 1;
    cols[c].push(i);
    h[c] += 1 / a;
  });
  return { cols, diff: Math.abs(h[0] - h[1]) };
}

/** Сколько фото показать сразу на телефоне: от 4 до 6 — с самыми ровными колонками. */
function firstMobileCount(aspects: number[]): number {
  if (aspects.length <= MOBILE_STEP) return aspects.length;
  let best = MOBILE_STEP;
  let bestDiff = Infinity;
  for (let n = MOBILE_STEP; n <= Math.min(MOBILE_FIRST_MAX, aspects.length); n++) {
    const { diff } = masonryLayout(aspects.slice(0, n));
    // небольшой «штраф» за каждое лишнее фото — чтобы блок оставался компактным
    const score = diff + (n - MOBILE_STEP) * 0.15;
    if (score < bestDiff) {
      bestDiff = score;
      best = n;
    }
  }
  return best;
}

function PageArrow({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-white text-grape-deep shadow-[0_3px_0_rgba(130,120,223,.25)] ring-2 ring-grape/25 transition hover:ring-grape disabled:opacity-40 disabled:hover:ring-grape/25"
    >
      {children}
    </button>
  );
}

function Tile({
  item,
  i,
  onOpen,
  openLabel,
  sizes,
  compact = false,
}: {
  item: GalleryItem;
  i: number;
  onOpen: () => void;
  openLabel: string;
  sizes: string;
  compact?: boolean;
}) {
  const tilt = compact ? TILTS[i % TILTS.length] * 0.5 : TILTS[i % TILTS.length];
  return (
    <m.button
      type="button"
      onClick={onOpen}
      aria-label={`${openLabel}: ${item.alt}`}
      whileHover={{ scale: 1.03, rotate: 0 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      style={{ rotate: tilt }}
      className="focus-ring group relative block h-full w-full"
    >
      <FramedPhoto
        photo={item.photo}
        alt={item.alt}
        frame={FRAMES[i % FRAMES.length]}
        accent={ACCENTS[i % ACCENTS.length]}
        tape={i % 3 === 0 ? TAPES[i % TAPES.length] : undefined}
        sizes={sizes}
        zoom
      />
      <span
        aria-hidden
        className="absolute bottom-[8%] right-[8%] grid h-10 w-10 scale-75 place-items-center rounded-full bg-white text-grape-deep opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
      >
        <Expand size={18} />
      </span>
    </m.button>
  );
}
