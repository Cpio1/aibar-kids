"use client";

import { m } from "framer-motion";
import { CloudSun, Info, SunMedium, Sunrise, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/dictionary";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShapeBg } from "@/components/ui/ShapeBg";
import { fadeUp, popIn, stagger } from "@/components/ui/motion";
import { SHAPE_BLOB, SHAPE_CLOUD, SHAPE_FLOWER, SHAPE_SOFT } from "@/lib/shapes";
import { Apple, Broccoli, Carrot, Pear, PlateWithCutlery, Sparkle, Strawberry, Cloud, Drop } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";

type MealKey = keyof Dictionary["nutrition"]["meals"];

const MEALS: { key: MealKey; Icon: LucideIcon; bg: string; fg: string; shape: string }[] = [
  { key: "breakfast", Icon: Sunrise, bg: "#FFF1DA", fg: "#8A4E00", shape: SHAPE_SOFT },
  { key: "secondBreakfast", Icon: SunMedium, bg: "#FFE8E2", fg: "#B8432C", shape: SHAPE_BLOB },
  { key: "lunch", Icon: UtensilsCrossed, bg: "#E4F5FB", fg: "#1C6E91", shape: SHAPE_CLOUD },
  { key: "snack", Icon: CloudSun, bg: "#ECEAFB", fg: "#4B40B5", shape: SHAPE_FLOWER },
];

export function Nutrition() {
  const { t } = useLanguage();

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative overflow-clip bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="absolute right-[3%] top-[5%] w-20 lg:w-28" anim="drift" duration={30} color="#F1FAFD" />
        <Drop className="absolute left-[46%] top-[10%] hidden w-4 lg:block" anim="bob" color="#79CBEA" />
        <Sparkle className="absolute bottom-[14%] left-[3%] w-4" anim="twinkle" color="#FFBD59" />
      </div>

      <div className="screen-section relative mx-auto grid max-w-[1320px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:px-8 lg:py-8">
        {/* Левая часть: тарелка «4» */}
        <div>
          <SectionHeading
            id="nutrition-title"
            title={t.nutrition.title}
            subtitle={
              <span className="inline-flex items-center gap-2 rounded-[999px_999px_999px_300px] bg-sun px-4 py-1.5 text-lg font-black text-ink shadow-[0_4px_0_#E39A2E] lg:text-xl">
                {t.nutrition.highlight}
              </span>
            }
          />

          <m.div
            variants={popIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative mx-auto mt-6 w-[min(78vw,300px)] lg:mx-0 lg:ml-6 lg:mt-8 lg:w-[clamp(260px,24vw,340px)]"
          >
            <ShapeBg d={SHAPE_FLOWER} fill="#FFF1DA" className="scale-[1.12]" />
            <PlateWithCutlery label="4" className="relative w-full drop-shadow-[0_10px_14px_rgba(255,189,89,.35)]" />
            <Apple className="absolute -left-3 top-[2%] w-[16%]" anim="bob" delay={0.2} />
            <Carrot className="absolute -right-2 -top-[6%] w-[12%] rotate-[24deg]" anim="sway" />
            <Pear className="absolute -bottom-[4%] -left-[2%] w-[14%]" anim="bob" delay={1.4} />
            <Broccoli className="absolute -bottom-[6%] right-[6%] w-[15%]" anim="bob" delay={0.8} />
            <Strawberry className="absolute right-[-8%] top-[42%] hidden w-[11%] lg:block" anim="sway" delay={1} />
          </m.div>
        </div>

        {/* Правая часть: пример режима */}
        <div>
          <m.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="inline-flex min-h-9 items-center gap-2 rounded-full bg-sun-soft px-4 text-sm font-extrabold text-sun-deep"
          >
            <Sparkle className="h-3.5 w-3.5" color="#FFBD59" />
            {t.nutrition.exampleLabel}
          </m.p>

          {/* Desktop: 2×2 с асимметричным смещением и волнистой линией */}
          <m.ol
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative mt-5 hidden grid-cols-2 gap-x-8 gap-y-6 lg:grid"
          >
            <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
              <path
                d="M90 70C170 20 240 30 310 80S240 200 150 210 60 260 300 240"
                fill="none"
                stroke="#FFBD59"
                strokeWidth="3"
                strokeDasharray="2 10"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {MEALS.map((meal, i) => (
              <m.li key={meal.key} variants={popIn} className={i % 2 === 1 ? "translate-y-6" : ""}>
                <MealBadge meal={meal} index={i} label={t.nutrition.meals[meal.key]} />
              </m.li>
            ))}
          </m.ol>

          {/* Mobile: вертикальная «тропинка» */}
          <m.ol variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} className="relative mt-5 grid gap-3 lg:hidden">
            <span aria-hidden className="absolute bottom-6 left-[34px] top-6 border-l-[3px] border-dashed border-sun/70" />
            {MEALS.map((meal, i) => (
              <m.li key={meal.key} variants={fadeUp} className="relative flex min-h-16 items-center gap-4">
                <span className="relative grid h-[70px] w-[70px] shrink-0 place-items-center" style={{ color: meal.fg }}>
                  <ShapeBg d={meal.shape} fill={meal.bg} />
                  <meal.Icon size={26} aria-hidden className="relative" strokeWidth={2.2} />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs font-black text-ink/50">0{i + 1}</span>
                  <span className="text-lg font-black leading-tight text-ink">{t.nutrition.meals[meal.key]}</span>
                </span>
              </m.li>
            ))}
          </m.ol>

          <m.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-6 flex items-start gap-2.5 rounded-[22px_28px_24px_18px] bg-cream px-4 py-3 text-sm leading-relaxed text-ink-soft ring-1 ring-sun/40 lg:mt-10"
          >
            <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-sun-deep" />
            {t.nutrition.note}
          </m.p>
        </div>
      </div>
      <Wave fill="#FFFCF4" variant={0} />
    </section>
  );
}

function MealBadge({ meal, index, label }: { meal: (typeof MEALS)[number]; index: number; label: string }) {
  return (
    <m.div
      whileHover={{ y: -6, rotate: index % 2 ? 3 : -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 13 }}
      className="relative flex min-h-[clamp(120px,15svh,150px)] items-center gap-4 px-7 py-6"
    >
      <ShapeBg d={meal.shape} fill={meal.bg} />
      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-[0_5px_0_rgba(41,48,68,.08)]" style={{ color: meal.fg }}>
        <meal.Icon size={26} aria-hidden strokeWidth={2.2} />
      </span>
      <span className="relative flex flex-col">
        <span className="text-xs font-black text-ink/50">0{index + 1}</span>
        <span className="text-xl font-black leading-tight text-ink">{label}</span>
      </span>
    </m.div>
  );
}
