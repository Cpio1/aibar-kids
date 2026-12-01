/**
 * Подтверждённые данные детского сада.
 * Меняйте контакты только здесь — они используются во всех секциях.
 */
export const site = {
  name: { kz: "«Айбар» бөбекжай балабақшасы", ru: "Детский сад «Айбар»" },
  shortName: "Айбар",
  address: "Мұхаметжан Түймебаев ауылы, МПС 23 линия, 42 үй",
  phoneDisplay: "+7 707 885 72 04",
  phoneHref: "tel:+77078857204",
  whatsapp: "https://wa.me/77078857204",
  instagram: "https://www.instagram.com/aibar.bala_b/",
  instagramHandle: "@aibar.bala_b",
  hours: "07:00–18:00",
  /** Поиск по адресу в 2ГИС (точная карточка организации пока не указана). */
  twoGisUrl: `https://2gis.kz/search/${encodeURIComponent(
    "Мұхаметжан Түймебаев ауылы, МПС 23 линия, 42",
  )}`,
  /**
   * Ссылка для встраивания интерактивной карты (iframe), например виджет 2ГИС.
   * Оставьте пустой строкой, пока нет точной ссылки — будет показано место под карту.
   */
  mapEmbedUrl: "",
  /**
   * Фото для главного экрана и раздела «О нас» — имя файла из public/images/gallery/.
   * Оптимизированные копии (WebP) создаёт scripts/build-gallery.mjs.
   */
  heroPhoto: "01-facade.jpeg",
  aboutPhoto: "04-playroom.jpeg",
  /** Адрес сайта после подключения домена (нужен для Open Graph). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;
