/**
 * Официальные документы детского сада.
 * Поддерживаются ссылки Google Drive, Cloud Mail.ru, PDF-файлы и любые внешние ссылки.
 *
 * PDF из проекта: положите файл в public/documents/ и укажите url: "/documents/file.pdf".
 *
 * Пример:
 * { id: "charter", type: "gdrive", url: "https://drive.google.com/...",
 *   title: { kk: "Жарғы", ru: "Устав" } },
 *
 * Пока массив пустой, отображается сообщение «Документы будут опубликованы позже».
 */
export type DocumentType = "gdrive" | "mailru" | "pdf" | "link";

export type DocumentItem = {
  id: string;
  type: DocumentType;
  url: string;
  title: { kk: string; ru: string };
  description?: { kk: string; ru: string };
};

export const documents: DocumentItem[] = [];
