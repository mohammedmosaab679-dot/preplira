import { useEffect, useRef, useState } from "react";
import { ProFeatureGate } from "./ProFeatureGate";
import { FileText, Upload, Trash2, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  DATED_PRACTICE_FORMS,
  DATED_PRACTICE_NOTICE,
  datedFormTitle,
} from "@/lib/dated-practice-content";
type SavedPaper = { id: string; name: string; added: string; file: Blob };
function paperDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open("sat-lab-personal-papers", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("papers", { keyPath: "id" });
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function paperStore<T>(
  mode: IDBTransactionMode,
  work: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await paperDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction("papers", mode),
        r = work(tx.objectStore("papers"));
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
}
export function PastPaperArchive() {
  return (
    <section id="past-paper-archive" className="mt-10 scroll-mt-28 border-t border-line pt-8">
      <h2 className="font-display text-3xl">Past-paper practice</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        One full-length practice test for each recent sitting, built from what students and tutors
        reported about it: the question types, topics and difficulty that stood out. Every question
        is original. Expect 98 questions, official SAT timing, and worked explanations after you
        finish.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {DATED_PRACTICE_FORMS.map((form) => (
          <article key={form.id} className="lab-card flex flex-col items-start p-5">
            <FileText size={20} className="text-moss" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl">{datedFormTitle(form)}</h3>
            <span className="mt-2 block text-xs text-muted-foreground">
              {DATED_PRACTICE_NOTICE}
            </span>
            <p className="mb-4 mt-3 text-sm">{form.focus}</p>
            <Link
              to="/mock-exam"
              search={{ dated: form.id }}
              hash="dated-practice"
              className="lab-button-secondary mt-auto"
            >
              Open practice exam
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <ProFeatureGate title="Keep your permitted past-paper PDFs together.">
          <PersonalPapers />
        </ProFeatureGate>
      </div>
    </section>
  );
}
function PersonalPapers() {
  const [papers, setPapers] = useState<SavedPaper[]>([]),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [selected, setSelected] = useState<{ name: string; url: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let alive = true;
    void paperStore("readonly", (s) => s.getAll())
      .then((rows) => {
        if (alive) setPapers(rows as SavedPaper[]);
      })
      .catch(() => {
        if (alive)
          setError(
            "This browser cannot store PDFs. Please use a browser with local storage enabled.",
          );
      });
    return () => {
      alive = false;
    };
  }, []);
  useEffect(
    () => () => {
      if (selected) URL.revokeObjectURL(selected.url);
    },
    [selected],
  );
  return (
    <div className="teacher-panel">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl">Your personal PDF shelf</h3>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">
            Import papers you have permission to use. Files stay in this browser on this device.
            They are not published, synced, or sent to AI. Up to 20 PDFs, 20 MB each.
          </p>
        </div>
        <button
          disabled={busy || papers.length >= 20}
          className="lab-button disabled:opacity-40"
          onClick={() => input.current?.click()}
        >
          <Upload size={15} />
          {busy ? "Saving…" : "Import a PDF"}
        </button>
      </div>
      <input
        ref={input}
        type="file"
        accept="application/pdf,.pdf"
        className="sr-only"
        aria-label="Import past-paper PDF"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          setError("");
          if (file.size > 20 * 1024 * 1024 || !file.name.toLowerCase().endsWith(".pdf")) {
            setError("Choose a PDF smaller than 20 MB.");
            return;
          }
          setBusy(true);
          try {
            const header = new TextDecoder().decode(await file.slice(0, 5).arrayBuffer());
            if (header !== "%PDF-") throw new Error("This file is not a valid PDF.");
            const paper: SavedPaper = {
              id: crypto.randomUUID(),
              name: file.name,
              added: new Date().toISOString(),
              file,
            };
            await paperStore("readwrite", (s) => s.put(paper));
            setPapers((old) => [paper, ...old]);
          } catch (err) {
            setError(
              err instanceof Error
                ? err.message
                : "Could not save this PDF. Your browser may be out of space.",
            );
          } finally {
            setBusy(false);
          }
        }}
      />
      {error && (
        <p role="alert" className="mt-4 text-sm text-tomato">
          {error}
        </p>
      )}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {papers.map((paper) => (
          <article key={paper.id} className="rounded-xl border border-line p-4">
            <FileText size={20} className="text-moss" />
            <strong className="mt-3 block break-words text-sm">{paper.name}</strong>
            <p className="mt-2 text-xs text-muted-foreground">
              Personal import · source not independently verified
            </p>
            <div className="mt-4 flex gap-4">
              <button
                className="text-sm font-semibold text-moss"
                onClick={() =>
                  setSelected({
                    name: paper.name,
                    url: URL.createObjectURL(new Blob([paper.file], { type: "application/pdf" })),
                  })
                }
              >
                Read PDF →
              </button>
              <button
                aria-label={`Remove ${paper.name}`}
                className="text-tomato"
                onClick={async () => {
                  try {
                    await paperStore("readwrite", (s) => s.delete(paper.id));
                    setPapers((old) => old.filter((p) => p.id !== paper.id));
                    if (selected?.name === paper.name) setSelected(null);
                  } catch {
                    setError("Could not remove this PDF.");
                  }
                }}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!papers.length && (
        <p className="mt-5 text-sm text-muted-foreground">
          Your shelf is empty. Import a permitted PDF to read it here.
        </p>
      )}
      {selected && (
        <div className="mt-6 rounded-xl border border-line p-3">
          <div className="mb-3 flex justify-between gap-3">
            <strong className="break-words text-sm">{selected.name}</strong>
            <button aria-label="Close PDF" onClick={() => setSelected(null)}>
              <X size={18} />
            </button>
          </div>
          <iframe
            className="h-[70vh] w-full rounded-lg bg-white"
            title={selected.name}
            src={selected.url}
          />
          <a
            href={selected.url}
            download={selected.name}
            className="mt-3 inline-block text-xs font-semibold text-moss"
          >
            Download your PDF
          </a>
        </div>
      )}
    </div>
  );
}
