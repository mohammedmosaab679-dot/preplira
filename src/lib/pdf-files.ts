import { PDF_MAX_PAGES, PDF_PAGES_PER_PART, PDF_PART_MAX_BYTES } from "./pdf-exam";

function database(name: string): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("sets", { keyPath: "id" });
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
/** Imported question sets stay in this browser, one database per tool. */
export function pdfStore(name: string) {
  return async function store<T>(
    mode: IDBTransactionMode,
    work: (s: IDBObjectStore) => IDBRequest<T>,
  ): Promise<T> {
    const db = await database(name);
    try {
      return await new Promise<T>((resolve, reject) => {
        const tx = db.transaction("sets", mode);
        const r = work(tx.objectStore("sets"));
        let result: T;
        r.onsuccess = () => {
          result = r.result;
        };
        tx.oncomplete = () => resolve(result);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  };
}

function toBase64(bytes: Uint8Array) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 0x8000)
    out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(out);
}

export type PdfFilePart = {
  name: string;
  dataBase64: string;
  firstPage: number;
  lastPage: number;
  contextPage: boolean;
};

/** Splits each PDF into parts of a few pages; each part after the first repeats one page. */
export async function splitPdfs(files: File[]): Promise<{ parts: PdfFilePart[]; pages: number }> {
  const { PDFDocument } = await import("pdf-lib");
  const parts: PdfFilePart[] = [];
  let pages = 0;
  for (const file of files) {
    const source = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    const count = source.getPageCount();
    pages += count;
    if (pages > PDF_MAX_PAGES)
      throw new Error(`PDFs can have up to ${PDF_MAX_PAGES} pages in total.`);
    for (let start = 0; start < count; start += PDF_PAGES_PER_PART) {
      const end = Math.min(count, start + PDF_PAGES_PER_PART);
      const from = start === 0 ? 0 : start - 1;
      const doc = await PDFDocument.create();
      const copied = await doc.copyPages(
        source,
        Array.from({ length: end - from }, (_, i) => from + i),
      );
      copied.forEach((page) => doc.addPage(page));
      const bytes = await doc.save();
      if (bytes.length > PDF_PART_MAX_BYTES)
        throw new Error(
          `Pages ${start + 1}–${end} of ${file.name} are too large to read. Try a smaller or compressed PDF.`,
        );
      parts.push({
        name: file.name,
        dataBase64: toBase64(bytes),
        firstPage: start + 1,
        lastPage: end,
        contextPage: start > 0,
      });
    }
  }
  return { parts, pages };
}
