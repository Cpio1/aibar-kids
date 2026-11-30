"use client";

import { m } from "framer-motion";
import { useEffect, type MouseEvent } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import type { SectionId } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Cloud, Sparkle, Star } from "@/components/decor/Decor";
import { NAV_ITEMS } from "./navItems";

type Props = {
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, id: SectionId) => void;
  onClose: () => void;
  active: SectionId | null;
};

export function MobileMenu({ onNavigate, onClose, active }: Props) {
  const { t } = useLanguage();

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && onClose();
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [onClose]);

  return (
    <>
      <m.div
        aria-hidden
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-x-0 bottom-0 top-(--header-h) bg-ink/25 lg:hidden"
      />
      <m.nav
        id="mobile-menu"
        aria-label={t.a11y.mainNav}
        initial={{ opacity: 0, y: -16, scaleY: 0.92 }}
        animate={{ opacity: 1, y: 0, scaleY: 1 }}
        exit={{ opacity: 0, y: -12, scaleY: 0.95, transition: { duration: 0.18 } }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        style={{ transformOrigin: "top center" }}
        className="absolute inset-x-3 top-[calc(var(--header-h)-4px)] max-h-[calc(100dvh-var(--header-h)-12px)] overflow-y-auto rounded-[28px] bg-white p-3 shadow-[0_24px_48px_-16px_rgba(41,48,68,.35)] ring-1 ring-ink/5 lg:hidden"
      >
        <Cloud className="absolute -right-4 -top-2 h-10 w-20 opacity-80" color="#E4F5FB" />
        <Star className="absolute right-6 top-16 h-4 w-4" anim="twinkle" />
        <Sparkle className="absolute bottom-24 right-8 h-4 w-4" anim="twinkle" delay={1.2} />

        <m.ul
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } } }}
          className="relative grid gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <m.li
              key={item.id}
              variants={{ hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 420, damping: 28 } } }}
            >
              <a
                href={`#${item.id}`}
                onClick={(e) => onNavigate(e, item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={`focus-ring flex min-h-13 items-center gap-3 rounded-2xl px-4 text-lg font-extrabold text-ink transition-colors active:scale-[.98] ${
                  active === item.id ? "bg-cream" : "hover:bg-cream"
                }`}
              >
                <span aria-hidden className="h-3.5 w-3.5 rounded-[40%_60%_55%_45%]" style={{ backgroundColor: item.color }} />
                {t.nav[item.id]}
              </a>
            </m.li>
          ))}
        </m.ul>

        <div className="relative mt-3 grid grid-cols-2 gap-2 border-t border-dashed border-ink/15 pt-3">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-wa px-3 font-extrabold text-white"
          >
            <WhatsAppIcon size={20} /> WhatsApp
          </a>
          <a href={site.phoneHref} className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-sun-soft px-3 font-extrabold text-ink">
            <Phone size={18} aria-hidden /> {t.contacts.call}
          </a>
        </div>
      </m.nav>
    </>
  );
}
