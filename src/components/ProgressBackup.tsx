import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";
import { Download, Upload, Check } from "lucide-react";
import {
  backupCounts,
  makeBackup,
  mergeBackup,
  parseBackup,
  type ProgressBackup as Backup,
} from "@/lib/progress-backup";

export function ProgressBackup() {
  const { user } = useAuth();
  const [preview, setPreview] = useState<Backup | null>(null),
    [message, setMessage] = useState(""),
    [error, setError] = useState(false),
    [busy, setBusy] = useState(false);
  function exportFile() {
    const backup = makeBackup(new Date(), user?.id),
      blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }),
      url = URL.createObjectURL(blob),
      link = document.createElement("a");
    link.href = url;
    link.download = `sat-lab-progress-${backup.exportedAt.slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Backup downloaded. Keep it somewhere you can find on your other device.");
    setError(false);
  }
  return (
    <section className="lab-card p-6 md:p-7" aria-labelledby="backup-title">
      <span className="lab-eyebrow text-tomato">Take your progress with you</span>
      <h2 id="backup-title" className="mt-2 font-display text-2xl">
        New device. Same momentum.
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
        Download your study sessions, lesson progress, recall notes, saved questions, vocabulary,
        and study plan. Import the file on another device to merge the records.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button className="lab-button" onClick={exportFile}>
          <Download size={14} /> Download my backup
        </button>
        <label className={`lab-button-secondary cursor-pointer ${busy ? "opacity-50" : ""}`}>
          <Upload size={14} /> {busy ? "Checking file…" : "Choose a backup"}
          <input
            className="sr-only"
            type="file"
            accept=".json,application/json"
            aria-label="Choose progress backup"
            disabled={busy}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setPreview(null);
              setMessage("");
              setBusy(true);
              try {
                if (file.size > 8 * 1024 * 1024)
                  throw new Error("Choose a backup smaller than 8 MB.");
                setPreview(parseBackup(await file.text()));
                setError(false);
              } catch (err) {
                setMessage(err instanceof Error ? err.message : "Could not read that backup.");
                setError(true);
              } finally {
                setBusy(false);
              }
            }}
          />
        </label>
      </div>
      {preview && (
        <div className="mt-5 rounded-xl border border-moss/30 bg-moss/5 p-5">
          <strong className="text-sm">Ready to merge</strong>
          <p className="mt-2 text-sm leading-7">
            {Object.entries(backupCounts(preview))
              .map(([key, value]) => `${value} ${key}`)
              .join(" · ")}
          </p>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">
            Existing records stay. Matching sessions are deduplicated, the newest reviews win, and
            your current study goal is kept.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              className="lab-button"
              onClick={() => {
                try {
                  mergeBackup(preview, user?.id);
                  setMessage("Progress merged. Your dashboard and learning tools are up to date.");
                  setError(false);
                  setPreview(null);
                } catch (err) {
                  setMessage(err instanceof Error ? err.message : "Import failed.");
                  setError(true);
                }
              }}
            >
              <Check size={14} /> Merge these records
            </button>
            <button className="text-xs font-semibold" onClick={() => setPreview(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {message && (
        <p
          role={error ? "alert" : "status"}
          className={`mt-4 rounded-xl p-4 text-sm leading-7 ${error ? "bg-tomato/10" : "bg-moss/10"}`}
        >
          {message}
        </p>
      )}
      <p className="mt-5 text-[11px] leading-6 text-muted-foreground">
        The backup contains only study records. Account credentials, billing details, active exam
        sessions, and teacher rosters are excluded. Importing is manual; it is not automatic cloud
        sync.
      </p>
    </section>
  );
}
