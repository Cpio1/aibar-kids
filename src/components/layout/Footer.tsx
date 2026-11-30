"use client";

import type { MouseEvent } from "react";
import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "@/lib/scroll";
import type { SectionId } from "@/i18n/dictionary";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Wave } from "@/components/decor/Wave";
import { LogoMark } from "./Logo";
import { NAV_ITEMS } from "./navItems";

export function Footer() {
  const { t, lang } = useLanguage();
  const go = (e: MouseEvent<HTMLAnchorElement>, id: SectionId | "top") => {
    e.preventDefault();
    scrollToSection(id);
  };
  return (
    <footer className="relative bg-cream">
      <Wave fill="#293044" variant={0} />
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <a href="#top" onClick={(e) => go(e, "top")} aria-label={t.a11y.toTop} className="focus-ring flex items-center gap-3 self-start rounded-full pr-3">
            <LogoMark className="h-11 w-11" />
            <span>
              <span className="block text-lg font-black">{site.name[lang]}</span>
              <span className="block text-sm text-white/70">{site.address}</span>
            </span>
          </a>
          <nav aria-label={t.a11y.mainNav}>
            <ul className="flex flex-wrap gap-x-1 gap-y-1">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="focus-ring inline-flex min-h-11 items-center rounded-full px-3 font-bold text-white/85 hover:text-sun">
                    {t.nav[n.id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-wa">
              <WhatsAppIcon size={20} />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-coral-deep">
              <InstagramIcon size={20} />
            </a>
            <a href={site.phoneHref} className="focus-ring inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 font-extrabold hover:bg-white/20">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-[1320px] px-4 py-4 text-sm text-white/60 sm:px-6 lg:px-8">
            © {new Date().getFullYear()} {site.name[lang]}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
