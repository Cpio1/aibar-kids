"use client";

import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { site } from "@/config/site";
import type { SectionId } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "@/lib/scroll";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { pressable } from "@/components/ui/motion";
import { LanguageSwitch } from "./LanguageSwitch";
import { LogoMark } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NAV_ITEMS } from "./navItems";

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = useCallback((e: MouseEvent<HTMLAnchorElement>, id: SectionId | "top") => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-(--header-h) transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-cream/90 shadow-[0_6px_24px_-12px_rgba(41,48,68,.25)] backdrop-blur-md" : "bg-cream/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-2 px-3 min-[380px]:px-4 sm:px-6 lg:px-8">
        {/* Логотип = «Басты бет» */}
        <a
          href="#top"
          onClick={(e) => go(e, "top")}
          aria-label={t.a11y.toTop}
          className="focus-ring group flex min-h-11 shrink-0 items-center gap-2.5 rounded-full pr-2"
        >
          <m.span whileHover={{ rotate: -12, scale: 1.08 }} whileTap={{ scale: 0.9 }} className="block">
            <LogoMark className="h-10 w-10 lg:h-12 lg:w-12" />
          </m.span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-black text-ink lg:text-[1.45rem]">Айбар</span>
            <span key={lang} className="mt-0.5 hidden text-[0.7rem] font-bold text-ink-soft min-[380px]:block lg:text-xs">
              {t.logoSub}
            </span>
          </span>
        </a>

        {/* Desktop */}
        <nav aria-label={t.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className="focus-ring group relative flex h-11 items-center rounded-full px-3 text-[0.95rem] font-extrabold text-ink transition-colors hover:text-ink xl:px-4"
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-x-2 bottom-1.5 h-1.5 origin-left rounded-full transition-transform duration-300 ease-out ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="relative">{t.nav[item.id]}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <LanguageSwitch />
          <m.a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            {...pressable}
            className="focus-ring hidden h-11 items-center gap-2 rounded-full bg-wa px-4 font-extrabold text-white shadow-[0_4px_0_#0C6A33] lg:inline-flex"
          >
            <WhatsAppIcon size={20} />
            <span>WhatsApp</span>
          </m.a>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            className="focus-ring relative grid h-11 w-11 place-items-center rounded-2xl bg-sun shadow-[0_4px_0_#E39A2E] active:translate-y-0.5 active:shadow-[0_2px_0_#E39A2E] lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <m.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-[2.5px] w-5 rounded-full bg-ink" />
              <m.span animate={open ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }} className="absolute left-0 top-[7px] h-[2.5px] w-3.5 rounded-full bg-ink" />
              <m.span animate={open ? { rotate: -45, y: -7, width: 20 } : { rotate: 0, y: 0, width: 16 }} className="absolute left-0 top-[14px] h-[2.5px] rounded-full bg-ink" />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>{open ? <MobileMenu onNavigate={go} onClose={() => setOpen(false)} active={active} /> : null}</AnimatePresence>
    </header>
  );
}
