# «Айбар» бөбекжай балабақшасы — сайт

Одностраничный двуязычный (KZ / RU) сайт детского сада «Айбар».
Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + Lucide.
Сборка — **статическая** (`out/`), Node.js на хостинге не нужен.

## Быстрый старт

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # создаёт папку out/
npm run preview    # локальный просмотр собранного out/ на http://localhost:4173
npm run typecheck  # проверка TypeScript
```

Требуется Node.js 20+.

## Структура

```
src/
  app/                 layout (SEO, шрифт, метаданные), page, globals.css
  config/site.ts       ← контакты, ссылки, фото для Hero, карта
  i18n/dictionary.ts   ← все тексты KZ / RU
  data/documents.ts    ← список документов
  data/gallery-*.ts    манифест галереи (генерируется автоматически)
  components/
    layout/            шапка, мобильное меню, переключатель языка, подвал
    sections/          Hero, About, Groups, Nutrition, Gallery, Documents, Contacts
    gallery/           Lightbox
    decor/             SVG-облака, звёзды, солнце, радуга, карандаши, еда, волны
    ui/                кнопки, заголовки секций, пресеты анимаций
scripts/
  build-gallery.mjs    оптимизация фото + манифест галереи
  build-icons.mjs      генерация favicon-32.png, apple-touch-icon.png, og-image.png
public/
  images/gallery/      ← все фотографии (галерея, главный экран, «О нас»)
  documents/           ← PDF-документы
  robots.txt, .htaccess, favicon.svg, og-image.png
```

## Как добавить фотографии в галерею

1. Положите реальные фотографии (`.jpg`, `.png`, `.webp`) в `public/images/gallery/`.
2. Порядок — по имени файла (`01.jpg`, `02.jpg`, …).
3. (Необязательно) подписи — файл `public/images/gallery/captions.json`:
   ```json
   { "01.jpg": { "kz": "Ойын бөлмесі", "ru": "Игровая комната" } }
   ```
4. Запустите `npm run build` — скрипт сам создаст WebP-копии (480/960/1440 px)
   в `_optimized/` и обновит манифест.

На компьютере до 8 фото на странице (2 ряда в один экран), при большем количестве
появляется пагинация. На телефоне — 2 колонки по 4 фото и кнопка «Показать ещё».
Пропорции фото сохраняются; по клику — полноэкранный просмотр с листанием.

## Фото для главного экрана и раздела «О нас»

Укажите имя файла из `public/images/gallery/` в `src/config/site.ts`:
`heroPhoto: "01-facade.jpeg"`, `aboutPhoto: "04-playroom.jpeg"`.

## Как добавить документы

В `src/data/documents.ts` добавьте элементы в массив `documents`:

```ts
{ title: { kz: "Құжат атауы", ru: "Название" }, url: "/documents/file.pdf", source: "pdf" },
{ title: { kz: "…", ru: "…" }, url: "https://drive.google.com/…", source: "google-drive" },
{ title: { kz: "…", ru: "…" }, url: "https://cloud.mail.ru/public/…", source: "cloud-mail" },
```

PDF-файлы кладите в `public/documents/`. Ссылки без `https://` или вне `/documents/`
не отображаются. Пока список пуст — показывается сообщение «Құжаттар кейінірек қосылады».

## Карта

`src/config/site.ts`:
- `twoGisUrl` — сейчас это поиск по адресу в 2ГИС. Когда появится ссылка на карточку
  организации, замените её.
- `mapEmbedUrl` — ссылка для iframe (например, виджет 2ГИС). Пока пусто — показывается место под карту.

## Языки

- По умолчанию — казахский. Язык меняется **только** кнопкой KZ / RU
  (никакого автоопределения по браузеру или геолокации).
- Выбор хранится в `localStorage` (`aibar-lang`) и сохраняется после перезагрузки.
- Все тексты — в `src/i18n/dictionary.ts` (TypeScript не даст забыть перевод).

## Размещение на хостинге (в т.ч. в Казахстане, домен edu.kz)

1. `npm run build`
2. Загрузите **содержимое** папки `out/` (не саму папку) в корень сайта
   (`public_html/`, `www/` и т.п.) через FTP или файловый менеджер панели.
3. Для Apache уже есть `.htaccess` (404, сжатие, кэширование). Для Nginx:
   ```nginx
   location / { try_files $uri $uri/ $uri.html =404; }
   error_page 404 /404.html;
   ```
4. После подключения домена укажите его при сборке, чтобы Open Graph-ссылки были абсолютными:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://ваш-домен.edu.kz npm run build
   ```
   и (по желанию) добавьте строку `Sitemap:` в `public/robots.txt`.

Проект не привязан к Vercel или GitHub Pages — это обычные статические файлы.

## GitHub Pages

Сайт публикуется автоматически по адресу **https://cpio1.github.io/aibar-kids/**.

- Workflow: `.github/workflows/deploy.yml` — запускается при push в `main` и вручную
  (Actions → Deploy to GitHub Pages → Run workflow). Сборка: `npm ci` → `npm run build` →
  `out/.nojekyll` → `upload-pages-artifact` → `deploy-pages`.
- **Один раз** в репозитории: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
- Префикс `/aibar-kids` задаётся переменной `NEXT_PUBLIC_BASE_PATH`; в Actions она берётся
  автоматически из `actions/configure-pages`. Локальные файлы из `public/` (фото, PDF, иконки)
  оборачиваются в `withBasePath()` из `src/lib/asset.ts` — используйте её для новых `<img src="/...">`.
- Проверить сборку для Pages локально:
  ```bash
  npm run build:gh-pages     # сборка с префиксом /aibar-kids
  npm run preview:gh-pages   # http://localhost:4174/aibar-kids/
  ```
- Обычный `npm run build` (без переменной) собирает сайт для корня домена —
  для собственного домена или хостинга в Казахстане ничего менять не нужно. При подключении
  собственного домена к GitHub Pages префикс исчезнет автоматически.

## Тема и доступность

- Тёмная тема отключена: `color-scheme: light`, `dark:`-варианты Tailwind заблокированы.
- `prefers-reduced-motion` отключает декоративные и входные анимации.
- Минимальная область нажатия — 44×44 px, видимые focus-состояния, skip-link.
- Секции открываются под фиксированной шапкой (`scroll-padding-top: var(--header-h)`).

## Важно о контенте

На сайте только подтверждённые данные. Не добавляйте сгенерированные ИИ фотографии
детей, воспитателей или помещений и чужие фото — только реальные фотографии детского сада.
