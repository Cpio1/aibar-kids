"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PhotoPlaceholder } from "@/components/sections/Hero";
import type { GalleryItem } from "./types";
import { srcSetWithBasePath, withBasePath } from "@/lib/asset";

type Props = { items: GalleryItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void };

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const { t } = useLanguage();
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const open = index !== null;
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDir(delta);
      onIndex((index + delta + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      prevFocus?.focus?.();
    };
  }, [open, onClose, go]);

  const onTouchStart = (e: TouchEvent) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - touch.current.x;
    const dy = p.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
  };

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item ? (
        <m.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/92 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex items-center justify-between px-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-5">
            <p className="rounded-full bg-white/10 px-4 py-2 text-sm font-extrabold text-white" aria-live="polite">
              {index! + 1} {t.gallery.of} {count}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.gallery.close}
              className="focus-ring grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform hover:rotate-90"
            >
              <X size={24} aria-hidden />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 py-3 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <m.figure
                key={item.id}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 0.96 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -80, scale: 0.96 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="flex h-full max-h-full w-full max-w-5xl items-center justify-center"
              >
                {item.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={withBasePath(item.photo.src)}
                    srcSet={srcSetWithBasePath(item.photo.srcSet)}
                    sizes="100vw"
                    alt={item.alt}
                    width={item.photo.width ?? undefined}
                    height={item.photo.height ?? undefined}
                    decoding="async"
                    className="max-h-[calc(100dvh-140px)] w-auto max-w-full rounded-[28px] object-contain shadow-2xl"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-[36px]">
                    <PhotoPlaceholder label={item.alt} />
                  </div>
                )}
              </m.figure>
            </AnimatePresence>

            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.gallery.prev}
                  className="focus-ring absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-lg transition-transform hover:-translate-x-0.5 sm:grid"
                >
                  <ChevronLeft size={28} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.gallery.next}
                  className="focus-ring absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-lg transition-transform hover:translate-x-0.5 sm:grid"
                >
                  <ChevronRight size={28} aria-hidden />
                </button>
              </>
            ) : null}
          </div>

          {/* Mobile: кнопки внизу — в зоне большого пальца */}
          {count > 1 ? (
            <div className="flex items-center justify-center gap-4 pb-[max(16px,env(safe-area-inset-bottom))] sm:hidden">
              <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className="focus-ring grid h-12 w-12 place-items-center rounded-full bg-white text-ink">
                <ChevronLeft size={26} aria-hidden />
              </button>
              <span className="text-xs font-bold text-white/70">{t.gallery.swipeHint}</span>
              <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className="focus-ring grid h-12 w-12 place-items-center rounded-full bg-white text-ink">
                <ChevronRight size={26} aria-hidden />
              </button>
            </div>
          ) : null}
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
