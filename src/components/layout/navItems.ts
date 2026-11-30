import type { SectionId } from "@/i18n/dictionary";

/** «Басты бет» в шапке не выводится — его роль выполняет логотип. */
export const NAV_ITEMS: { id: SectionId; color: string }[] = [
  { id: "about", color: "#FF927C" },
  { id: "groups", color: "#79CBEA" },
  { id: "nutrition", color: "#FFBD59" },
  { id: "gallery", color: "#8278DF" },
  { id: "documents", color: "#79CBEA" },
  { id: "contacts", color: "#FF927C" },
];
