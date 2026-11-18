import { useEffect, useRef, useState } from "react";
import { Camera, Check, Maximize, Printer, ShieldCheck, Square } from "lucide-react";
import { examTime } from "./ExamWorkspace";

export function TestDayRehearsal() {
  const [checked, setChecked] = useState<string[]>([]),
    [running, setRunning] = useState(false),
    [remaining, setRemaining] = useState(120),
    [changes, setChanges] = useState(0),
    [done, setDone] = useState(false),
    [camera, setCamera] = useState(false),
    [message, setMessage] = useState("");
  const surface = useRef<HTMLDivElement>(null),
    video = useRef<HTMLVideoElement>(null),
    stream = useRef<MediaStream | null>(null),
    deadline = useRef(0),
    ownFullscreen = useRef(false),
    alive = useRef(true);
  const cameraPending = useRef(false),
    cameraRequest = useRef(0);
  const steps = [
    "Quiet workspace and notifications silenced",
    "Device charged and power connected",
    "Blank scratch paper and a pencil ready",
    "Phone put away and desk cleared",
  ];
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      cameraRequest.current++;
      stream.current?.getTracks().forEach((t) => t.stop());
      if (ownFullscreen.current && document.fullscreenElement === surface.current)
        void document.exitFullscreen().catch(() => {});
    };
  }, []);
  function stopCamera() {
    cameraRequest.current++;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    setCamera(false);
  }
  async function startCamera() {
    if (cameraPending.current) return;
    cameraPending.current = true;
    const request = ++cameraRequest.current;
    try {
      if (!navigator.mediaDevices?.getUserMedia)
        throw new Error("This browser does not support a camera mirror here.");
      const media = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 480 } },
        audio: false,
      });
      if (!alive.current || request !== cameraRequest.current) {
        media.getTracks().forEach((t) => t.stop());
        return;
      }
      stream.current = media;
      setCamera(true);
      setMessage("");
    } catch {
      setMessage(
        "Camera mirror is unavailable or permission was declined. You can rehearse without it.",
      );
    } finally {
      cameraPending.current = false;
    }
  }
  useEffect(() => {
    if (camera && video.current && stream.current) {
      video.current.srcObject = stream.current;
      void video.current
        .play()
        .catch(() => setMessage("Use your browser’s video controls to start the local mirror."));
    }
  }, [camera]);
  async function finish() {
    deadline.current = 0;
    setRunning(false);
    setDone(true);
    stopCamera();
    if (ownFullscreen.current && document.fullscreenElement === surface.current) {
      ownFullscreen.current = false;
      await document.exitFullscreen().catch(() => {});
    }
  }
  useEffect(() => {
    if (!running) return;
    const focus = () => {
      if (document.hidden) setChanges((n) => n + 1);
    };
    const fullscreen = () => {
      if (ownFullscreen.current && !document.fullscreenElement) {
        ownFullscreen.current = false;
        setChanges((n) => n + 1);
      }
    };
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setRemaining(left);
      if (!left) void finish();
    }, 250);
    document.addEventListener("visibilitychange", focus);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", focus);
      document.removeEventListener("fullscreenchange", fullscreen);
    };
  }, [running]);
  async function start() {
    setDone(false);
    setChanges(0);
    setRemaining(120);
    deadline.current = Date.now() + 120000;
    setRunning(true);
    setMessage("");
    if (surface.current?.requestFullscreen) {
      try {
        await surface.current.requestFullscreen();
        if (deadline.current > 0 && alive.current) ownFullscreen.current = true;
        else if (document.fullscreenElement === surface.current) await document.exitFullscreen();
      } catch {
        setMessage("Fullscreen was unavailable. The rehearsal still works in this window.");
      }
    }
  }
  function printScratch() {
    document.body.classList.add("printing-scratch");
    const cleanup = () => {
      document.body.classList.remove("printing-scratch");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  }
  return (
    <section
      id="test-day-rehearsal"
      className="mt-10 scroll-mt-28 border-t border-line pt-9"
      aria-labelledby="rehearsal-title"
    >
      <span className="lab-eyebrow text-tomato">Practice the routine, too</span>
      <h2 id="rehearsal-title" className="mt-2 font-display text-3xl">
        Make test day feel familiar.
      </h2>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div ref={surface} className="lab-rehearsal-surface lab-card p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-moss" />
            <h3 className="font-display text-2xl">Two-minute focus rehearsal</h3>
          </div>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            An optional preparation checklist, fullscreen, and a short quiet sitting. This is an
            unofficial rehearsal, not Bluebook or a browser lock.
          </p>
          <div className="mt-5 space-y-3">
            {steps.map((s) => (
              <label key={s} className="flex items-start gap-3 text-xs leading-6">
                <input
                  type="checkbox"
                  disabled={running}
                  className="mt-1"
                  checked={checked.includes(s)}
                  onChange={() =>
                    setChecked((old) =>
                      old.includes(s) ? old.filter((v) => v !== s) : [...old, s],
                    )
                  }
                />
                {s}
              </label>
            ))}
          </div>
          {running ? (
            <div className="my-6 rounded-xl bg-ink p-5 text-paper">
              <span className="lab-eyebrow text-butter">Sit quietly. Breathe. Settle.</span>
              <strong
                role="timer"
                aria-label="Rehearsal time remaining"
                className="mt-3 block font-mono text-4xl"
              >
                {examTime(remaining)}
              </strong>
              <p className="mt-3 text-xs text-paper/60">
                Practice keeping your attention on the screen and your scratch work.
              </p>
            </div>
          ) : (
            done && (
              <p role="status" className="mt-5 rounded-xl bg-moss/10 p-4 text-sm leading-7">
                <Check size={15} className="mr-2 inline" />
                Rehearsal finished. {changes} focus change{changes === 1 ? "" : "s"} recorded. This
                is a personal practice observation, not a testing violation.
              </p>
            )
          )}
          {camera && (
            <video
              ref={video}
              muted
              playsInline
              controls
              className="mt-5 w-full rounded-xl"
              aria-label="Local camera mirror"
            />
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            {running ? (
              <button className="lab-button" onClick={() => void finish()}>
                <Square size={14} /> End rehearsal
              </button>
            ) : (
              <button className="lab-button disabled:opacity-40" onClick={() => void start()}>
                <Maximize size={14} /> Start rehearsal
              </button>
            )}
            <button
              className="lab-button-secondary"
              onClick={() => (camera ? stopCamera() : void startCamera())}
            >
              <Camera size={14} />
              {camera ? "Stop camera" : "Optional camera mirror"}
            </button>
          </div>
          {message && (
            <p role="status" className="mt-4 text-xs leading-6">
              {message}
            </p>
          )}
          <p className="mt-4 text-[11px] leading-6 text-muted-foreground">
            Camera video stays on this device and is not recorded, uploaded, or analyzed. Focus
            tracking counts hidden tabs and leaving fullscreen during this rehearsal only. It does
            not infer posture, attention, or official violations.
          </p>
        </div>
        <div className="lab-card p-6">
          <span className="lab-eyebrow text-tomato">The scratch-paper method</span>
          <h3 className="mt-2 font-display text-2xl">Give every question its own space.</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
            <li>
              Write the section and module at the top. Label each box with the question number
              before doing any work.
            </li>
            <li>
              Use one box per question. Put the requested quantity or your plain-English prediction
              on the first line.
            </li>
            <li>
              Keep equations and units together. Circle your final answer, then compare it with the
              exact question on screen.
            </li>
            <li>
              Flag a question on screen when you move on. Leave your method in its numbered box so
              you can return quickly.
            </li>
          </ol>
          <div className="scratch-print mt-5">
            <div className="mb-3 text-xs font-semibold">
              Section: __________ · Module: ____ · Name: __________
            </div>
            <div className="lab-scratch-grid">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i}>
                  <span>Q ____</span>
                  <small>Asked for: __________________</small>
                </div>
              ))}
            </div>
          </div>
          <button className="lab-button-secondary mt-5" onClick={printScratch}>
            <Printer size={14} /> Print a practice sheet
          </button>
          <p className="mt-3 text-[11px] leading-6 text-muted-foreground">
            A study organizer for practice, not an official test-day document. Follow your proctor’s
            instructions about the materials supplied at the test center.
          </p>
        </div>
      </div>
    </section>
  );
}
