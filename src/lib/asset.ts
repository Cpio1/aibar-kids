/**
 * Префикс для локальных файлов из public/ (фото, PDF, иконки) с учётом basePath.
 * Next.js сам добавляет basePath к JS/CSS/шрифтам и <Link>, но не к обычным
 * <img src="/..."> и ссылкам на файлы — для них и нужна эта функция.
 * Внешние ссылки (https://, tel:, mailto:, #якоря) не изменяются.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path; // уже с префиксом
  return `${BASE_PATH}${path}`;
}

/** То же для атрибута srcSet: "url 640w, url 1280w" */
export function srcSetWithBasePath(srcSet: string | null | undefined): string | undefined {
  if (!srcSet) return undefined;
  return srcSet
    .split(",")
    .map((part) => {
      const [url, ...rest] = part.trim().split(/\s+/);
      return [withBasePath(url), ...rest].join(" ");
    })
    .join(", ");
}
