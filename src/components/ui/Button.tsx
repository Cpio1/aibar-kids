"use client";

import { m } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";
import { pressable } from "./motion";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost" | "instagram" | "sky";

const styles: Record<Variant, string> = {
  primary: "bg-sun text-ink shadow-[0_6px_0_#E39A2E] hover:shadow-[0_8px_0_#E39A2E] active:shadow-[0_3px_0_#E39A2E]",
  secondary: "bg-white text-grape-deep ring-2 ring-grape/40 shadow-[0_6px_0_rgba(130,120,223,.28)] hover:ring-grape",
  whatsapp: "bg-wa text-white shadow-[0_6px_0_#0C6A33]",
  instagram: "bg-coral-deep text-white shadow-[0_6px_0_#8F2F1D]",
  sky: "bg-sky-deep text-white shadow-[0_6px_0_#134E68]",
  ghost: "bg-white/80 text-ink ring-1 ring-ink/10 hover:bg-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  ariaLabel?: string;
  size?: "md" | "lg";
};

export function Button({ href, children, variant = "primary", icon, external, className = "", onClick, ariaLabel, size = "md" }: Props) {
  const sizing = size === "lg" ? "min-h-13 px-6 text-base lg:text-[1.05rem]" : "min-h-11 px-5 text-[0.95rem]";
  return (
    <m.a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
      {...pressable}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition-[box-shadow,background-color] duration-200 ${sizing} ${styles[variant]} ${className}`}
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </m.a>
  );
}
