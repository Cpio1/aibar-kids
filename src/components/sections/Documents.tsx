"use client";

import { m } from "framer-motion";
import { ExternalLink, FileText, FolderOpen, HardDrive, Cloud as CloudIcon, Link2, type LucideIcon } from "lucide-react";
import { documents, isValidDocumentUrl, type DocumentSource } from "@/data/documents";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShapeBg } from "@/components/ui/ShapeBg";
import { fadeUp, popIn, stagger } from "@/components/ui/motion";
import { SHAPE_SOFT } from "@/lib/shapes";
import { Cloud, Pencil, Sparkle, Star } from "@/components/decor/Decor";
import { Wave } from "@/components/decor/Wave";
import { withBasePath } from "@/lib/asset";

const SOURCE: Record<DocumentSource, { Icon: LucideIcon; bg: string; fg: string }> = {
  pdf: { Icon: FileText, bg: "#FFE8E2", fg: "#B8432C" },
  "google-drive": { Icon: HardDrive, bg: "#E4F5FB", fg: "#1C6E91" },
  "cloud-mail": { Icon: CloudIcon, bg: "#ECEAFB", fg: "#4B40B5" },
  link: { Icon: Link2, bg: "#FFF1DA", fg: "#8A4E00" },
};
const RADII = ["28px 40px 32px 24px", "40px 26px 36px 30px", "26px 34px 24px 42px"];

export function Documents() {
  const { t, lang } = useLanguage();
  const list = documents.filter((d) => isValidDocumentUrl(d.url));

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-clip bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="absolute left-[4%] top-[10%] w-20 lg:w-28" anim="drift" duration={28} color="#F1FAFD" />
        <Star className="absolute right-[8%] top-[14%] w-4" anim="twinkle" color="#FFBD59" />
        <Sparkle className="absolute bottom-[18%] right-[4%] hidden w-5 lg:block" anim="twinkle" delay={1} color="#79CBEA" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <SectionHeading id="documents-title" title={t.documents.title} subtitle={t.documents.subtitle} color="#1C6E91" />

          {list.length === 0 ? (
            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative flex min-h-40 items-center gap-5 px-7 py-8 sm:px-10 lg:min-h-48"
            >
              <ShapeBg d={SHAPE_SOFT} fill="#FFFCF4" stroke="#79CBEA" dashed />
              <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-sky-soft text-sky-deep">
                <FolderOpen size={30} aria-hidden />
              </span>
              <p className="relative text-lg font-extrabold leading-snug text-ink-soft" role="status">
                {t.documents.empty}
              </p>
              <Pencil className="absolute -bottom-3 right-8 w-20 rotate-[-10deg]" anim="sway" duration={9} color="#79CBEA" />
            </m.div>
          ) : (
            <m.ul variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-3 sm:grid-cols-2">
              {list.map((doc, i) => {
                const s = SOURCE[doc.source];
                return (
                  <m.li key={doc.url} variants={popIn}>
                    <a
                      href={withBasePath(doc.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring group flex min-h-20 items-center gap-4 bg-cream p-4 ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(41,48,68,.3)]"
                      style={{ borderRadius: RADII[i % RADII.length] }}
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{ backgroundColor: s.bg, color: s.fg }}>
                        <s.Icon size={24} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-black leading-tight text-ink">{doc.title[lang]}</span>
                        <span className="mt-0.5 block text-sm font-bold text-ink-soft">{t.documents.sources[doc.source]}</span>
                      </span>
                      <span className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-extrabold text-grape-deep ring-1 ring-grape/30 transition group-hover:bg-grape-deep group-hover:text-white">
                        {t.documents.open}
                        <ExternalLink size={15} aria-hidden />
                        <span className="sr-only">({t.a11y.newTab})</span>
                      </span>
                    </a>
                  </m.li>
                );
              })}
            </m.ul>
          )}
        </div>
      </div>
      <Wave fill="#FFFCF4" variant={2} />
    </section>
  );
}
