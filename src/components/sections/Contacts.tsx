"use client";

import { m } from "framer-motion";
import { Clock, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, TwoGisIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, popIn, stagger } from "@/components/ui/motion";
import { Cloud, PaperPlane, Rainbow, Sparkle, Star, Sun } from "@/components/decor/Decor";

export function Contacts() {
  const { t } = useLanguage();

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative overflow-clip bg-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="paper-dots absolute inset-0 opacity-50" />
        <Cloud className="absolute left-[44%] top-[4%] hidden w-28 lg:block" anim="drift" duration={30} />
        <Star className="absolute right-[4%] top-[6%] w-4" anim="twinkle" color="#FF927C" />
      </div>

      <div className="screen-section relative mx-auto grid max-w-[1320px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:py-8">
        <div>
          <SectionHeading id="contacts-title" title={t.contacts.title} subtitle={t.contacts.subtitle} color="#B8432C" />

          <m.address
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="relative mt-6 grid gap-3 not-italic lg:mt-7"
          >
            <m.p variants={fadeUp} className="text-lg font-black text-ink">
              {site.name.kz}
            </m.p>
            <InfoRow Icon={MapPin} label={t.contacts.address} color="#B8432C" bg="#FFE8E2" radius="40% 60% 55% 45% / 55% 45% 55% 45%">
              <span lang="kk">{site.address}</span>
            </InfoRow>
            <InfoRow Icon={Phone} label={t.contacts.phone} color="#1C6E91" bg="#E4F5FB" radius="55% 45% 40% 60% / 45% 55% 45% 55%">
              <a href={site.phoneHref} className="focus-ring rounded-md text-lg font-black text-ink underline decoration-sky decoration-[3px] underline-offset-4 hover:decoration-sky-deep">
                {site.phoneDisplay}
              </a>
            </InfoRow>
            <InfoRow Icon={Clock} label={t.contacts.hours} color="#8A4E00" bg="#FFF1DA" radius="45% 55% 60% 40% / 50% 40% 60% 50%">
              {t.contacts.days} · <span className="whitespace-nowrap">{site.hours}</span>
            </InfoRow>
          </m.address>

          <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-6 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Button href={site.phoneHref} variant="primary" icon={<Phone size={18} aria-hidden />}>
              {t.contacts.call}
            </Button>
            <Button href={site.whatsapp} external variant="whatsapp" icon={<WhatsAppIcon size={20} />}>
              {t.contacts.whatsapp}
            </Button>
            <Button href={site.instagram} external variant="instagram" icon={<InstagramIcon size={19} />}>
              {t.contacts.instagram}
            </Button>
            <Button href={site.twoGisUrl} external variant="sky" icon={<TwoGisIcon size={19} />}>
              {t.contacts.twoGis}
            </Button>
          </m.div>
        </div>

        <MapArea />
      </div>
    </section>
  );
}

function InfoRow({
  Icon,
  label,
  color,
  bg,
  radius,
  children,
}: {
  Icon: LucideIcon;
  label: string;
  color: string;
  bg: string;
  radius: string;
  children: ReactNode;
}) {
  return (
    <m.div variants={fadeUp} className="flex items-start gap-3.5">
      <span className="grid h-12 w-12 shrink-0 place-items-center" style={{ backgroundColor: bg, color, borderRadius: radius }}>
        <Icon size={22} aria-hidden />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-sm font-extrabold text-ink-soft">{label}</p>
        <div className="text-base font-bold leading-snug text-ink lg:text-[1.05rem]">{children}</div>
      </div>
    </m.div>
  );
}

function MapArea() {
  const { t } = useLanguage();
  return (
    <m.div
      variants={popIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="relative mx-auto w-full max-w-[600px]"
    >
      <Sun className="absolute -right-3 -top-6 z-10 w-16 lg:-right-6 lg:-top-8 lg:w-20" anim="sway" />
      <PaperPlane className="absolute -left-4 top-[10%] z-10 w-12 lg:-left-10 lg:w-16" anim="bob" />
      <Rainbow className="absolute -bottom-5 left-[8%] z-10 w-20 lg:w-24" anim="bob" duration={7} />
      <Sparkle className="absolute -bottom-3 right-[14%] z-10 w-5" anim="twinkle" color="#8278DF" />

      <div className="frame-pebble relative aspect-[4/3] w-full overflow-hidden bg-sky-soft lg:aspect-auto lg:h-[clamp(320px,calc(100svh-var(--header-h)-160px),500px)]">
        {site.mapEmbedUrl ? (
          <iframe
            src={site.mapEmbedUrl}
            title={t.contacts.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        ) : (
          <div className="relative grid h-full w-full place-items-center">
            {/* Абстрактная карта-иллюстрация (не реальная схема местности) */}
            <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
              <rect width="400" height="300" fill="#E4F5FB" />
              <path d="M-10 210C70 170 120 230 200 190s140-40 220-10" stroke="#fff" strokeWidth="26" fill="none" strokeLinecap="round" />
              <path d="M120-10c20 80-30 140 10 210s10 80 0 120" stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round" />
              <path d="M260-10c-10 60 40 110 20 170s30 90 40 150" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
              <circle cx="60" cy="70" r="26" fill="#CDEBC4" />
              <circle cx="340" cy="250" r="34" fill="#CDEBC4" />
              <rect x="300" y="40" width="60" height="44" rx="14" fill="#FFF1DA" />
              <rect x="40" y="230" width="54" height="40" rx="14" fill="#ECEAFB" />
              <path d="M-10 210C70 170 120 230 200 190s140-40 220-10" stroke="#FFBD59" strokeWidth="3" strokeDasharray="2 12" fill="none" strokeLinecap="round" />
            </svg>
            <div className="relative flex flex-col items-center px-6 text-center">
              <span className="anim-bob grid h-16 w-16 place-items-center rounded-[50%_50%_50%_8%] bg-coral-deep text-white shadow-[0_8px_0_rgba(184,67,44,.25)] [rotate:-45deg]">
                <MapPin size={28} aria-hidden className="[rotate:45deg]" />
              </span>
              <p className="mt-4 max-w-xs rounded-full bg-white/90 px-4 py-2 text-sm font-extrabold text-ink-soft">{t.contacts.mapPlaceholder}</p>
              <a
                href={site.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-extrabold text-sky-deep shadow-[0_4px_0_rgba(28,110,145,.25)] ring-1 ring-sky/40 transition hover:-translate-y-0.5"
              >
                <TwoGisIcon size={18} /> {t.contacts.twoGis}
              </a>
            </div>
          </div>
        )}
      </div>
    </m.div>
  );
}
