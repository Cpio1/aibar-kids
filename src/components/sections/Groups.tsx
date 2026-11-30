"use client";

import { m } from "framer-motion";
import { Palette, Rocket, ToyBrick, type LucideIcon } from "lucide-react";
import { groupThemes, type GroupKey } from "@/data/groups";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShapeBg } from "@/components/ui/ShapeBg";
import { popIn, stagger } from "@/components/ui/motion";
import { SHAPE_BLOB, SHAPE_CLOUD, SHAPE_FLOWER } from "@/lib/shapes";
import { Cloud, PaperPlane, Sparkle, Squiggle, Star, Sun } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";

const META: Record<GroupKey, { Icon: LucideIcon; shape: string; num: string; tilt: number }> = {
  junior: { Icon: ToyBrick, shape: SHAPE_CLOUD, num: "01", tilt: -2 },
  middle: { Icon: Palette, shape: SHAPE_FLOWER, num: "02", tilt: 1.5 },
  senior: { Icon: Rocket, shape: SHAPE_BLOB, num: "03", tilt: -1 },
};

/** Маленькие «спутники» для каждой группы */
function GroupDecor({ group, compact = false }: { group: GroupKey; compact?: boolean }) {
  if (group === "junior")
    return (
      <>
        <Cloud className={`absolute ${compact ? "-right-2 -top-2 w-12" : "-left-4 top-[6%] w-20"}`} anim="drift" duration={16} />
        {!compact && <Star className="absolute right-[10%] top-[4%] w-5" anim="twinkle" color="#79CBEA" />}
      </>
    );
  if (group === "middle")
    return (
      <>
        <Sun className={`absolute ${compact ? "-right-2 -top-3 w-11" : "-right-3 -top-2 w-16"}`} anim="sway" />
        {!compact && <Sparkle className="absolute bottom-[10%] left-[4%] w-4" anim="twinkle" delay={0.7} color="#FF927C" />}
      </>
    );
  return (
    <>
      <PaperPlane className={`absolute ${compact ? "-right-1 -top-3 w-11" : "-right-4 top-[12%] w-16"}`} anim="bob" />
      {!compact && <Star className="absolute left-[6%] top-[8%] w-4" anim="twinkle" delay={1.1} color="#FFBD59" />}
    </>
  );
}

export function Groups() {
  const { t } = useLanguage();

  return (
    <section id="groups" aria-labelledby="groups-title" className="relative overflow-clip bg-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="paper-dots absolute inset-0 opacity-50" />
        <Cloud className="absolute left-[2%] top-[8%] w-24 lg:w-32" anim="drift" duration={28} />
        <Cloud className="absolute right-[6%] bottom-[10%] hidden w-28 lg:block" anim="drift" duration={34} delay={5} />
        <Squiggle className="absolute right-[8%] top-[12%] hidden w-24 lg:block" color="#79CBEA" />
      </div>

      <div className="screen-section relative mx-auto flex max-w-[1320px] flex-col justify-center px-4 py-12 sm:px-6 lg:px-8 lg:py-8">
        <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} subtitle={t.groups.subtitle} align="center" color="#1C6E91" />

        {/* Desktop: три формы в одну линию с асимметричным ритмом */}
        <m.ul
          variants={stagger(0.14, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-8 hidden grid-cols-3 items-center gap-[clamp(1.5rem,3vw,3.5rem)] lg:grid"
        >
          {groupThemes.map((g, i) => {
            const { Icon, shape, num, tilt } = META[g.key];
            const item = t.groups.items[g.key];
            return (
              <m.li key={g.key} variants={popIn} className={i === 1 ? "-translate-y-6" : i === 2 ? "translate-y-5" : ""}>
                <m.article
                  whileHover={{ y: -8, rotate: tilt * -1.5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  style={{ rotate: tilt }}
                  className="group relative mx-auto flex aspect-[1/1.02] max-h-[calc(100svh-var(--header-h)-230px)] min-h-[280px] w-full max-w-[360px] flex-col items-center justify-center px-[14%] text-center"
                >
                  <ShapeBg d={shape} fill={g.color} />
                  <ShapeBg d={shape} fill="none" stroke="#FFFFFF" dashed className="scale-[0.9] opacity-70" />
                  <GroupDecor group={g.key} />
                  <span className="relative text-sm font-black tracking-widest text-ink/55">{num}</span>
                  <span
                    className="relative mt-1 grid h-[clamp(56px,5vw,72px)] w-[clamp(56px,5vw,72px)] place-items-center rounded-[42%_58%_50%_50%/55%_45%_55%_45%] bg-white shadow-[0_6px_0_rgba(41,48,68,.12)] transition-transform duration-300 group-hover:rotate-12"
                    style={{ color: g.deep }}
                  >
                    <Icon size={30} aria-hidden strokeWidth={2.2} />
                  </span>
                  <h3 className="relative mt-4 text-balance text-[clamp(1.35rem,2vw,1.75rem)] font-black leading-tight text-ink">{item.name}</h3>
                  <p className="relative mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-base font-extrabold" style={{ color: g.deep }}>
                    <span className="sr-only">{t.groups.age}: </span>
                    {item.age}
                  </p>
                </m.article>
              </m.li>
            );
          })}
        </m.ul>

        {/* Mobile: вертикальные компактные «капли» */}
        <m.ul
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-7 grid gap-4 lg:hidden"
        >
          {groupThemes.map((g, i) => {
            const { Icon, shape, num } = META[g.key];
            const item = t.groups.items[g.key];
            return (
              <m.li key={g.key} variants={popIn} className={i === 1 ? "pl-5" : i === 2 ? "pr-5" : ""}>
                <m.article whileTap={{ scale: 0.98 }} className="relative flex min-h-[108px] items-center gap-4 py-5 pl-6 pr-10">
                  <ShapeBg d={shape} fill={g.color} />
                  <GroupDecor group={g.key} compact />
                  <span
                    className="relative grid h-14 w-14 shrink-0 place-items-center rounded-[42%_58%_50%_50%/55%_45%_55%_45%] bg-white shadow-[0_4px_0_rgba(41,48,68,.12)]"
                    style={{ color: g.deep }}
                  >
                    <Icon size={26} aria-hidden strokeWidth={2.2} />
                  </span>
                  <div className="relative min-w-0">
                    <span className="text-xs font-black tracking-widest text-ink/55">{num}</span>
                    <h3 className="text-xl font-black leading-tight text-ink">{item.name}</h3>
                    <p className="mt-1.5 inline-flex rounded-full bg-white/90 px-3 py-0.5 text-[0.95rem] font-extrabold" style={{ color: g.deep }}>
                      <span className="sr-only">{t.groups.age}: </span>
                      {item.age}
                    </p>
                  </div>
                </m.article>
              </m.li>
            );
          })}
        </m.ul>
      </div>
      <Wave fill="#FFFFFF" variant={2} />
    </section>
  );
}
