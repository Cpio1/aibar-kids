import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/` — Node.js на сервере не нужен.
 *
 * NEXT_PUBLIC_BASE_PATH — префикс пути сайта:
 *   - локально и на собственном домене: не задан (сайт в корне "/");
 *   - GitHub Pages (https://cpio1.github.io/aibar-kids/): "/aibar-kids".
 * В GitHub Actions значение подставляется автоматически (см. .github/workflows/deploy.yml).
 */
const rawBase = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");
const basePath = rawBase && !rawBase.startsWith("/") ? `/${rawBase}` : rawBase;

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  // значение доступно в клиентском коде (src/lib/asset.ts)
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
