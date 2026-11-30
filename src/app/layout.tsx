import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/nunito/wght.css";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { site } from "@/config/site";
import { withBasePath } from "@/lib/asset";

const title = "«Айбар» бөбекжай балабақшасы — Детский сад «Айбар»";
const description =
  "2 жастан 5 жасқа дейінгі балаларға арналған қазақ тіліндегі балабақша. 3 топ, 4 мезгіл тамақтану, дүйсенбі – жұма 07:00–18:00. Детский сад с казахским языком обучения для детей от 2 до 5 лет.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: "Айбар",
  alternates: { canonical: withBasePath("/") },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: "«Айбар» бөбекжай балабақшасы",
    title,
    description,
    url: withBasePath("/"),
    images: [{ url: withBasePath("/og-image.png"), width: 1200, height: 630, alt: "«Айбар» бөбекжай балабақшасы" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [withBasePath("/og-image.png")] },
  icons: {
    icon: [{ url: withBasePath("/favicon.svg"), type: "image/svg+xml" }, { url: withBasePath("/favicon-32.png"), sizes: "32x32", type: "image/png" }],
    apple: [{ url: withBasePath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  formatDetection: { telephone: true },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFCF4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/** Сразу выставляем сохранённый язык в <html lang>, до загрузки React. */
const langScript = `try{var l=localStorage.getItem("aibar-lang");if(l==="ru"){document.documentElement.lang="ru";document.documentElement.dataset.lang="ru"}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="kk" data-lang="kz" style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
