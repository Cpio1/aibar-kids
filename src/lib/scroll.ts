import type { SectionId } from "@/i18n/dictionary";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Прокрутка к секции точно под фиксированной шапкой.
 * Отступ задаётся CSS-переменной --header-h (scroll-padding-top на <html>),
 * поэтому scrollIntoView сам учитывает высоту шапки на любом устройстве.
 */
export function scrollToSection(id: SectionId | "top") {
  // снимаем блокировку прокрутки мобильного меню до начала скролла
  document.documentElement.style.overflow = "";
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    history.replaceState(null, "", window.location.pathname);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior, block: "start" });
  history.replaceState(null, "", `#${id}`);
}
