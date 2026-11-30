import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/`,
 * содержимое которой загружается в корень любого веб-хостинга
 * (Apache / Nginx / cPanel / ISPmanager) — Node.js на сервере не нужен.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
