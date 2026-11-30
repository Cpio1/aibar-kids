/**
 * Список документов детского сада.
 *
 * Добавляйте только реальные документы с рабочими ссылками.
 * Поддерживаются:
 *  - PDF в папке public/documents/  → url: "/documents/file.pdf", source: "pdf"
 *  - Google Drive                   → url: "https://drive.google.com/...", source: "google-drive"
 *  - Cloud Mail.ru                  → url: "https://cloud.mail.ru/public/...", source: "cloud-mail"
 *
 * Пример:
 * {
 *   title: { kz: "Құжаттың атауы", ru: "Название документа" },
 *   url: "/documents/example.pdf",
 *   source: "pdf",
 * },
 */
export type DocumentSource = "pdf" | "google-drive" | "cloud-mail" | "link";

export type DocumentItem = {
  title: { kz: string; ru: string };
  url: string;
  source: DocumentSource;
};

export const documents: DocumentItem[] = [];

/** Отображаем только документы с корректной ссылкой. */
export const isValidDocumentUrl = (url: string) =>
  /^https:\/\/\S+$/.test(url) || /^\/documents\/\S+$/.test(url);
