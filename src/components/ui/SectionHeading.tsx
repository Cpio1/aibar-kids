"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { Squiggle } from "@/components/decor/Decor";
import { fadeUp, stagger } from "@/components/ui/motion";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  align?: "left" | "center";
  color?: string;
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, align = "left", color = "#FF927C", id, className = "" }: Props) {
  const center = align === "center";
  return (
    <m.header
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {eyebrow ? (
        <m.p variants={fadeUp} className={`mb-2 flex items-center gap-2 text-sm font-extrabold tracking-wide ${center ? "justify-center" : ""}`} style={{ color }}>
          <Squiggle color={color} className="h-2.5 w-8" />
          <span>{eyebrow}</span>
        </m.p>
      ) : null}
      <m.h2 id={id} variants={fadeUp} className="text-balance text-[1.75rem] font-black leading-[1.12] text-ink sm:text-4xl lg:text-[2.6rem]">
        {title}
      </m.h2>
      {subtitle ? (
        <m.p variants={fadeUp} className="mt-3 text-pretty text-base leading-relaxed text-ink-soft lg:text-lg">
          {subtitle}
        </m.p>
      ) : null}
    </m.header>
  );
}
