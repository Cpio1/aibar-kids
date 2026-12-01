/**
 * Генератор манифеста галереи.
 *
 * 1. Сканирует public/images/gallery/ (jpg, jpeg, png, webp, avif).
 * 2. Если доступен sharp — создаёт оптимизированные WebP-копии
 *    (480 / 960 / 1440 px) в public/images/gallery/_optimized/.
 * 3. Записывает src/data/gallery-manifest.json, который читает компонент галереи.
 *
 * Подписи (alt) можно задать в public/images/gallery/captions.json:
 * { "photo-1.jpg": { "kz": "Сипаттама", "ru": "Описание" } }
 *
 * Запускается автоматически перед `npm run dev` и `npm run build`.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const galleryDir = path.join(root, "public", "images", "gallery");
const optimizedDir = path.join(galleryDir, "_optimized");
const manifestPath = path.join(root, "src", "data", "gallery-manifest.json");
const publicBase = "/images/gallery";
const WIDTHS = [480, 960, 1440];
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[gallery] sharp недоступен — используются исходные файлы без оптимизации.");
}

async function readCaptions() {
  try {
    return JSON.parse(await fs.readFile(path.join(galleryDir, "captions.json"), "utf8"));
  } catch {
    return {};
  }
}

const slug = (name) =>
  name
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[^\w-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "photo";

async function main() {
  await fs.mkdir(galleryDir, { recursive: true });
  const entries = await fs.readdir(galleryDir, { withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile() && !e.name.startsWith(".") && !e.name.startsWith("_"))
    .map((e) => e.name)
    .filter((n) => EXT.has(path.extname(n).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  const captions = await readCaptions();
  const items = [];
  if (sharp && files.length) await fs.mkdir(optimizedDir, { recursive: true });

  for (const [i, file] of files.entries()) {
    const abs = path.join(galleryDir, file);
    const original = `${publicBase}/${encodeURIComponent(file)}`;
    const base = `${String(i + 1).padStart(2, "0")}-${slug(file)}`;
    const alt = captions[file] ?? null;

    if (!sharp) {
      items.push({ file, src: original, thumb: original, srcSet: null, width: null, height: null, alt });
      continue;
    }

    try {
      const img = sharp(abs, { failOn: "none" }).rotate();
      const meta = await img.metadata();
      // Учитываем EXIF-поворот.
      const swap = meta.orientation && meta.orientation >= 5;
      const w = swap ? meta.height : meta.width;
      const h = swap ? meta.width : meta.height;
      const srcSet = [];
      let largest = null;
      let thumb = null;
      for (const target of WIDTHS) {
        const width = Math.min(target, w);
        const outName = `${base}-${width}.webp`;
        const outAbs = path.join(optimizedDir, outName);
        const srcStat = await fs.stat(abs);
        const outStat = await fs.stat(outAbs).catch(() => null);
        if (!outStat || outStat.mtimeMs < srcStat.mtimeMs) {
          await sharp(abs, { failOn: "none" }).rotate().resize({ width }).webp({ quality: 72, effort: 6, smartSubsample: true }).toFile(outAbs);
        }
        const url = `${publicBase}/_optimized/${outName}`;
        if (!srcSet.some((s) => s.endsWith(` ${width}w`))) srcSet.push(`${url} ${width}w`);
        thumb ??= url;
        largest = url;
        if (width === w) break;
      }
      items.push({ file, src: largest, thumb, srcSet: srcSet.join(", "), width: w, height: h, alt });
    } catch (err) {
      console.warn(`[gallery] Не удалось обработать ${file}: ${err.message}`);
    }
  }

  // Удаляем оптимизированные копии фотографий, которых больше нет
  const used = new Set(items.flatMap((it) => (it.srcSet ?? "").split(", ").map((s) => path.basename(s.split(" ")[0]))));
  const existing = await fs.readdir(optimizedDir).catch(() => []);
  for (const f of existing) if (!used.has(f)) await fs.rm(path.join(optimizedDir, f), { force: true });

  await fs.mkdir(path.dirname(manifestPath), { recursive: true });
  const json = JSON.stringify(items, null, 2) + "\n";
  const prev = await fs.readFile(manifestPath, "utf8").catch(() => "");
  if (prev !== json) await fs.writeFile(manifestPath, json);
  console.log(`[gallery] Фотографий в галерее: ${items.length}`);
}

await main();
