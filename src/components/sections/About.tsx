"use client";

import { m } from "framer-motion";
import { Earth, MessagesSquare, Palette, Sprout, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/dictionary";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShapeBg } from "@/components/ui/ShapeBg";
import { fadeUp, popIn, stagger } from "@/components/ui/motion";
import { SHAPE_BLOB, SHAPE_CLOUD, SHAPE_DAISY, SHAPE_FLOWER } from "@/lib/shapes";
import { Cloud, Dots, Pencil, Rainbow, Sparkle, Spiral, Star } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";
import { site } from "@/config/site";
import { findGalleryPhoto, photoAspect } from "@/data/gallery";
import { FramedPhoto } from "@/components/gallery/FramedPhoto";

const aboutPhoto = findGalleryPhoto(site.aboutPhoto);

type ThemeKey = keyof Dictionary["about"]["themes"];

const THEMES: { key: ThemeKey; Icon: LucideIcon; shape: string; bg: string; fg: string }[] = [
  { key: "development", Icon: Sprout, shape: SHAPE_FLOWER, bg: "#FFF1DA", fg: "#8A4E00" },
  { key: "creativity", Icon: Palette, shape: SHAPE_BLOB, bg: "#FFE8E2", fg: "#B8432C" },
  { key: "communication", Icon: MessagesSquare, shape: SHAPE_CLOUD, bg: "#E4F5FB", fg: "#1C6E91" },
  { key: "world", Icon: Earth, shape: SHAPE_DAISY, bg: "#ECEAFB", fg: "#4B40B5" },
];

/** Позиции «созвездия» на компьютере: темы вокруг фото (в % от контейнера) */
const DESKTOP_POS = [
  { left: "-5%", top: "-2%", size: "clamp(112px,9.5vw,140px)", delay: 0 },
  { right: "-4%", top: "4%", size: "clamp(118px,10vw,148px)", delay: 0.8 },
  { left: "-4%", bottom: "-3%", size: "clamp(118px,10vw,148px)", delay: 1.6 },
  { right: "-5%", bottom: "0%", size: "clamp(112px,9.5vw,140px)", delay: 2.4 },
];

export function About() {
  const { t, lang } = useLanguage();
  const photoAlt = aboutPhoto ? aboutPhoto.alt?.[lang] || t.about.title : "";

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-clip bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="absolute right-[4%] top-[6%] w-20 lg:w-28" anim="drift" duration={30} color="#F1FAFD" />
        <Cloud className="absolute left-[38%] bottom-[8%] hidden w-24 lg:block" anim="drift" duration={26} delay={3} color="#F4F2FD" />
        <Star className="absolute left-[3%] top-[10%] w-4 lg:w-5" anim="twinkle" />
        <Sparkle className="absolute right-[46%] top-[18%] hidden w-4 lg:block" anim="twinkle" delay={1.2} color="#FF927C" />
      </div>

      <div className="screen-section relative mx-auto grid max-w-[1320px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-10">
        {/* Текст */}
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} color="#B8432C" />

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative mt-6 lg:mt-8"
          >
            <div
              aria-hidden
              className="absolute inset-0 border-[2.5px] border-dashed border-sun bg-cream"
              style={{ borderRadius: "56px 88px 64px 96px / 72px 56px 96px 60px" }}
            />
            {/* «скотч» */}
            <span aria-hidden className="absolute -top-3 left-10 h-6 w-20 -rotate-6 rounded-sm bg-sky/50" />
            <span aria-hidden className="absolute -right-2 -top-2 h-6 w-16 rotate-12 rounded-sm bg-coral/40" />
            <p className="relative px-6 py-8 text-pretty text-[1.02rem] leading-relaxed text-ink sm:px-10 lg:px-12 lg:py-12 lg:text-lg">
              {t.about.text}
            </p>
            <Pencil className="absolute -bottom-5 right-6 w-24 rotate-[-8deg] lg:-bottom-6 lg:w-28" anim="sway" duration={9} color="#8278DF" />
          </m.div>
        </div>

        {/* Desktop: фото в центре, темы — «созвездием» вокруг него */}
        <m.ul
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative hidden h-[clamp(420px,calc(100svh-var(--header-h)-110px),580px)] lg:block"
        >
          <svg aria-hidden viewBox="0 0 400 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
            <path
              d="M70 80C160 30 250 40 300 80S240 200 160 230 60 330 140 340s200-20 230-60"
              fill="none"
              stroke="#8278DF"
              strokeOpacity=".35"
              strokeWidth="2.5"
              strokeDasharray="2 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <Spiral className="absolute right-[3%] top-[44%] w-10" anim="spin" duration={26} color="#FFBD59" />
          <Dots className="absolute bottom-[1%] left-[44%] w-14" color="#79CBEA" />
          {aboutPhoto ? (
            <li className="absolute left-1/2 top-[7%] h-[84%] -translate-x-1/2" style={{ aspectRatio: photoAspect(aboutPhoto) }}>
              <m.div variants={popIn} className="relative h-full w-full -rotate-2">
                <FramedPhoto photo={aboutPhoto} alt={photoAlt} frame="frame-arch" accent="#FFE8E2" tape="#79CBEA" sizes="(min-width: 1024px) 34vw, 1px" />
                <Rainbow className="absolute -top-[7%] left-[10%] w-20" anim="bob" duration={7} />
              </m.div>
            </li>
          ) : (
            <Rainbow className="absolute left-[40%] top-[40%] w-24" anim="bob" duration={7} />
          )}
          {THEMES.map((theme, i) => {
            const pos = DESKTOP_POS[i];
            return (
            <m.li
              key={theme.key}
              variants={popIn}
              className="absolute z-10"
              style={{ left: pos.left, right: pos.right, top: pos.top, bottom: pos.bottom, width: pos.size, height: pos.size }}
            >
              <ThemeBubble theme={theme} label={t.about.themes[theme.key]} delay={pos.delay} />
            </m.li>
            );
          })}
        </m.ul>

        {/* Mobile: фото с естественными пропорциями */}
        {aboutPhoto ? (
          <m.div
            variants={popIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="relative mx-auto w-[min(100%,420px)] -rotate-1 pr-2 lg:hidden"
          >
            <div style={{ aspectRatio: photoAspect(aboutPhoto) }}>
              <FramedPhoto photo={aboutPhoto} alt={photoAlt} frame="frame-arch" accent="#FFE8E2" tape="#79CBEA" sizes="(min-width: 1024px) 1px, 92vw" />
            </div>
          </m.div>
        ) : null}

        {/* Mobile: компактная сетка «пузырей» */}
        <m.ul
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="relative grid grid-cols-2 gap-x-3 gap-y-4 pt-2 lg:hidden"
        >
          {THEMES.map((theme, i) => (
            <m.li key={theme.key} variants={popIn} className={`aspect-square ${i % 2 === 1 ? "translate-y-4" : ""}`}>
              <ThemeBubble theme={theme} label={t.about.themes[theme.key]} delay={i * 0.6} compact />
            </m.li>
          ))}
        </m.ul>
      </div>
      <Wave fill="#FFFCF4" variant={1} />
    </section>
  );
}

function ThemeBubble({
  theme,
  label,
  delay,
  compact = false,
}: {
  theme: (typeof THEMES)[number];
  label: string;
  delay: number;
  compact?: boolean;
}) {
  const { Icon } = theme;
  return (
    <div className="anim-bob h-full w-full" style={{ animationDelay: `${delay}s`, animationDuration: "7s" }}>
    <m.div
      whileHover={{ scale: 1.06, rotate: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 12 }}
      className="relative flex h-full w-full flex-col items-center justify-center text-center"
    >
      <ShapeBg d={theme.shape} fill={theme.bg} />
      <ShapeBg d={theme.shape} fill="none" stroke={theme.fg} dashed className="scale-[0.86] opacity-30" />
      <span
        className={`relative grid place-items-center rounded-full bg-white shadow-[0_5px_0_rgba(41,48,68,.08)] ${compact ? "h-12 w-12" : "h-14 w-14"}`}
        style={{ color: theme.fg }}
      >
        <Icon size={compact ? 22 : 26} aria-hidden strokeWidth={2.2} />
      </span>
      <span className={`relative mt-2.5 max-w-[86%] font-black leading-tight text-ink ${compact ? "text-[0.95rem]" : "text-lg"}`}>{label}</span>
    </m.div>
    </div>
  );
}
