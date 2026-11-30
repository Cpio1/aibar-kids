"use client";

import { m } from "framer-motion";
import { LANGS } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";

const LABEL = { kz: "KZ", ru: "RU" } as const;

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.a11y.language} className={`relative flex rounded-full bg-grape-soft p-1 ${className}`}>
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            lang={code === "kz" ? "kk" : "ru"}
            className={`focus-ring relative z-10 grid h-9 min-w-11 place-items-center rounded-full px-2 text-sm font-black transition-colors ${
              active ? "text-white" : "text-grape-deep hover:text-ink"
            }`}
          >
            {active ? (
              <m.span
                layoutId="lang-pill"
                className="absolute inset-0 -z-10 rounded-full bg-grape-deep shadow-[0_3px_0_#2f2780]"
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
              />
            ) : null}
            {LABEL[code]}
          </button>
        );
      })}
    </div>
  );
}
