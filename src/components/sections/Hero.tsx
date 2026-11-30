"use client";

import { m } from "framer-motion";
import { Camera, Clock, Languages, UsersRound, Utensils, Baby } from "lucide-react";
import type { MouseEvent } from "react";
import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "@/lib/scroll";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ease, fadeUp, popIn, stagger } from "@/components/ui/motion";
import { Cloud, Dots, PaperPlane, Pencil, Rainbow, Sparkle, Spiral, Star, Sun, Drop } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";
import { withBasePath } from "@/lib/asset";

const FACTS = [
  { key: "groups", Icon: UsersRound, bg: "#E4F5FB", fg: "#1C6E91", radius: "46% 54% 52% 48% / 58% 44% 56% 42%", rot: -2 },
  { key: "age", Icon: Baby, bg: "#FFF1DA", fg: "#8A4E00", radius: "58% 42% 48% 52% / 46% 56% 44% 54%", rot: 1.5 },
  { key: "food", Icon: Utensils, bg: "#FFE8E2", fg: "#B8432C", radius: "42% 58% 60% 40% / 52% 46% 54% 48%", rot: -1 },
  { key: "language", Icon: Languages, bg: "#ECEAFB", fg: "#4B40B5", radius: "52% 48% 40% 60% / 44% 58% 42% 56%", rot: 2 },
] as const;

export function Hero() {
  const { t } = useLanguage();
  const goGroups = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection("groups");
  };

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-clip bg-cream">
      <div className="paper-dots pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <HeroBackdropDesktop />
      <HeroBackdropMobile />

      <div className="hero-screen relative mx-auto flex max-w-[1320px] items-center px-4 pb-6 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-4">
        <m.div variants={stagger(0.09, 0.05)} initial="hidden" animate="show" className="hero-grid w-full">
          {/* A: заголовок */}
          <div className="hero-a">
            <m.p
              variants={fadeUp}
              className="inline-flex min-h-9 items-center gap-2 rounded-full bg-white/90 px-3.5 text-sm font-extrabold text-sky-deep shadow-[0_3px_0_rgba(121,203,234,.45)] ring-1 ring-sky/40"
            >
              <Clock size={16} aria-hidden />
              {t.hero.eyebrow}
            </m.p>
            <m.h1
              id="hero-title"
              variants={fadeUp}
              className="mt-4 text-balance text-[2.1rem] font-black leading-[1.05] text-ink min-[400px]:text-[2.4rem] sm:text-5xl lg:mt-5 lg:text-[clamp(2.6rem,4.1vw,4.1rem)]"
            >
              <HeroTitle title={t.hero.title} />
            </m.h1>
            <m.p variants={fadeUp} className="mt-3 text-pretty text-lg font-extrabold leading-snug text-grape-deep sm:text-xl lg:mt-4 lg:text-[clamp(1.15rem,1.5vw,1.45rem)]">
              {t.hero.subtitle}
            </m.p>
          </div>

          {/* P: фото */}
          <div className="hero-p">
            <HeroPhoto />
          </div>

          {/* B: описание, кнопки, факты */}
          <div className="hero-b">
            <m.p variants={fadeUp} className="max-w-xl text-pretty text-base leading-relaxed text-ink-soft lg:text-lg">
              {t.hero.description}
            </m.p>
            <m.div variants={fadeUp} className="mt-5 grid gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap lg:mt-6">
              <Button href={site.whatsapp} external variant="whatsapp" size="lg" icon={<WhatsAppIcon size={22} />}>
                {t.hero.contact}
              </Button>
              <Button href="#groups" onClick={goGroups} variant="secondary" size="lg">
                {t.hero.groups}
              </Button>
            </m.div>

            <m.ul variants={stagger(0.07)} className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:mt-7 lg:max-w-[600px] lg:gap-3">
              {FACTS.map(({ key, Icon, bg, fg, radius, rot }) => (
                <m.li key={key} variants={popIn} whileHover={{ y: -3 }} className="flex">
                  <div
                    style={{ backgroundColor: bg, borderRadius: radius, rotate: `${rot}deg` }}
                    className="flex min-h-14 w-full items-center gap-2.5 px-3.5 py-2.5 sm:px-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white" style={{ color: fg }}>
                      <Icon size={18} aria-hidden />
                    </span>
                    <span className="text-[0.92rem] font-extrabold leading-tight text-ink sm:text-[0.95rem]">{t.hero.facts[key]}</span>
                  </div>
                </m.li>
              ))}
            </m.ul>
          </div>
        </m.div>
      </div>
      <Wave fill="#FFFFFF" variant={0} className="-mt-2" />
    </section>
  );
}

/** Выделяем слово «Айбар» цветом, остальной текст — как есть. */
function HeroTitle({ title }: { title: string }) {
  const parts = title.split(/(«Айбар»)/);
  return (
    <>
      {parts.map((part, i) =>
        part === "«Айбар»" ? (
          <span key={i} className="relative inline-block whitespace-nowrap text-coral-deep">
            {part}
            <svg aria-hidden viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-3 w-full lg:-bottom-2">
              <m.path
                d="M4 10C40 3 80 3 110 8s60 6 86-2"
                stroke="#FFBD59"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease }}
              />
            </svg>
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function HeroPhoto() {
  const { t } = useLanguage();
  return (
    <div className="hero-photo relative mx-auto aspect-square">
      {/* задний цветной слой */}
      <m.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 }}
        className="frame-egg absolute inset-[2%] translate-x-[5%] translate-y-[3%] bg-sky"
      />
      <m.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, rotate: 6 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.25 }}
        className="frame-blob absolute inset-[6%] -translate-x-[4%] bg-sun"
      />
      {/* фото — anticipation: лёгкое сжатие перед «выпрыгиванием» */}
      <m.div
        initial={{ opacity: 0, scale: 0.82, y: 20 }}
        animate={{ opacity: 1, scale: [0.82, 0.78, 1.03, 1], y: [20, 24, -4, 0] }}
        transition={{ duration: 0.9, delay: 0.3, times: [0, 0.2, 0.7, 1], ease }}
        className="frame-blob absolute inset-[9%] overflow-hidden bg-white"
      >
        {site.heroPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={withBasePath(site.heroPhoto)} alt={t.hero.photoAlt} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
        ) : (
          <PhotoPlaceholder label={t.hero.photoPlaceholder} />
        )}
      </m.div>
      {/* пунктирный контур */}
      <svg aria-hidden viewBox="0 0 100 100" className="anim-spin pointer-events-none absolute inset-[1%] h-[98%] w-[98%]" style={{ animationDuration: "90s" }}>
        <path d="M54 2C79 4 99 23 98 51 97 79 76 99 48 98 21 97 2 77 3 49 4 22 27 0 54 2Z" fill="none" stroke="#8278DF" strokeWidth=".6" strokeDasharray="1.5 2.5" strokeLinecap="round" />
      </svg>

      {/* Орбита фигурок */}
      <Sun className="absolute -right-[2%] -top-[4%] w-[22%]" anim="sway" />
      <Star className="absolute left-[4%] top-[8%] w-[7%]" anim="twinkle" color="#FF927C" />
      <Sparkle className="absolute right-[12%] bottom-[10%] w-[6%]" anim="twinkle" delay={0.8} color="#8278DF" />
      <Star className="absolute -left-[3%] bottom-[30%] w-[5%]" anim="twinkle" delay={1.6} color="#79CBEA" />
      <Drop className="absolute bottom-[2%] left-[22%] w-[4%]" anim="bob" delay={0.6} color="#FF927C" />
      <Cloud className="absolute -left-[10%] top-[38%] hidden w-[26%] drop-shadow-[0_6px_10px_rgba(121,203,234,.35)] lg:block" anim="drift" duration={14} />
      <m.div
        aria-hidden
        className="absolute -right-[8%] bottom-[22%] w-[18%]"
        initial={{ opacity: 0, x: -80, y: 60, rotate: -30 }}
        animate={{ opacity: 1, x: [-80, -30, 0], y: [60, -20, 0], rotate: [-30, -10, 0] }}
        transition={{ duration: 1.4, delay: 0.7, ease }}
      >
        <PaperPlane className="anim-bob w-full" />
      </m.div>
    </div>
  );
}

export function PhotoPlaceholder({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <div role="img" aria-label={label} className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-soft via-white to-sun-soft text-center">
      <svg aria-hidden viewBox="0 0 200 120" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-1/2 w-full">
        <path d="M0 80C40 55 70 60 100 72s70 8 100-10v58H0Z" fill="#CDEBC4" />
        <path d="M0 98c50-20 90-16 130-4s50 8 70 2v24H0Z" fill="#B3DFA8" />
      </svg>
      <Cloud className="absolute left-[12%] top-[16%] w-[26%]" anim="drift" duration={18} />
      <Cloud className="absolute right-[10%] top-[30%] w-[18%]" anim="drift" duration={24} delay={2} />
      <span className={`relative grid place-items-center rounded-full bg-white/90 text-grape-deep shadow-[0_6px_0_rgba(130,120,223,.25)] ${compact ? "h-11 w-11" : "h-16 w-16"}`}>
        <Camera size={compact ? 20 : 28} aria-hidden />
      </span>
      <span className={`relative mt-3 max-w-[78%] rounded-full bg-white/85 px-3 py-1 font-extrabold text-ink-soft ${compact ? "text-xs" : "text-sm"}`}>{label}</span>
    </div>
  );
}

/* ——— Отдельные декоративные композиции для desktop и mobile ——— */

function HeroBackdropDesktop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      <Cloud className="absolute left-[3%] top-[6%] w-36 opacity-90" anim="drift" duration={26} />
      <Cloud className="absolute left-[40%] top-[3%] w-24 opacity-80" anim="drift" duration={32} delay={4} color="#F1FAFD" />
      <Cloud className="absolute right-[2%] bottom-[16%] w-28 opacity-90" anim="drift" duration={28} delay={2} />
      <Rainbow className="absolute bottom-[12%] left-[42%] w-24 opacity-90" anim="bob" duration={7} />
      <Pencil className="absolute bottom-[4%] left-[23%] w-24 -rotate-[8deg]" anim="sway" duration={8} />
      <Spiral className="absolute right-[44%] top-[14%] w-10" anim="spin" duration={30} />
      <Dots className="absolute bottom-[10%] left-[34%] w-14" />
      <Star className="absolute left-[46%] top-[42%] w-4" anim="twinkle" delay={0.4} />
    </div>
  );
}

function HeroBackdropMobile() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 lg:hidden">
      <Cloud className="absolute -left-6 top-3 w-24 opacity-90" anim="drift" duration={22} />
      <Cloud className="absolute -right-8 top-[38%] w-20 opacity-80" anim="drift" duration={26} delay={3} />
      <Star className="absolute right-6 top-6 w-4" anim="twinkle" />
      <Sparkle className="absolute left-4 top-[46%] w-3.5" anim="twinkle" delay={1} color="#FF927C" />
      <Pencil className="absolute -right-6 bottom-[22%] w-16 -rotate-[30deg] opacity-90" anim="sway" duration={8} />
    </div>
  );
}
