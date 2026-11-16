import { useEffect, useState, type FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Save, Users } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { readLabValue, writeLabValue } from "@/lib/training";

const draftSchema = z.object({
  display_name: z.string().trim().min(2).max(80),
  subject: z.enum(["Reading & Writing", "Math", "Both sections"]),
  language: z.enum(["English", "Arabic", "English & Arabic"]),
  bio: z.string().trim().min(30).max(1000),
  qualifications: z.string().trim().min(5).max(500),
  availability: z.string().trim().min(3).max(200),
  rate_cents: z.number().int().min(0).max(100000),
});
type Draft = z.infer<typeof draftSchema>;
type Tutor = Draft & { user_id: string; verified_at: string };
type Intro = { id: string; message: string; status: string; created_at: string };
const empty: Draft = {
  display_name: "",
  subject: "Reading & Writing",
  language: "English",
  bio: "",
  qualifications: "",
  availability: "",
  rate_cents: 2500,
};
export function TutorNetwork() {
  const { user } = useAuth(),
    [draft, setDraft] = useState<Draft>(empty),
    [tutors, setTutors] = useState<Tutor[]>([]),
    [requests, setRequests] = useState<Intro[]>([]),
    [subject, setSubject] = useState("All subjects"),
    [language, setLanguage] = useState("All languages"),
    [message, setMessage] = useState(""),
    [goal, setGoal] = useState(""),
    [selected, setSelected] = useState(""),
    [busy, setBusy] = useState(false);
  const configured = isSupabaseConfigured();
  // These tables are declared by migration 0007; the existing generated client predates it.
  const db = supabase as unknown as SupabaseClient;
  useEffect(() => {
    const saved = draftSchema.safeParse(readLabValue("sel:tutor-draft", {}));
    if (saved.success) setDraft(saved.data);
  }, []);
  useEffect(() => {
    if (!configured) return;
    let active = true;
    void db
      .from("tutor_profiles")
      .select(
        "user_id,display_name,subject,language,bio,qualifications,availability,rate_cents,verified_at",
      )
      .eq("listing_state", "published")
      .not("verified_at", "is", null)
      .order("display_name")
      .limit(100)
      .then(({ data, error }) => {
        if (!active) return;
        if (error)
          setMessage(
            "The tutor directory is not available yet. Profiles are not shown until they have been reviewed.",
          );
        else setTutors(data ?? []);
      });
    if (user)
      void db
        .from("tutor_requests")
        .select("id,message,status,created_at")
        .eq("tutor_id", user.id)
        .order("created_at", { ascending: false })
        .limit(30)
        .then(({ data }) => {
          if (active) setRequests(data ?? []);
        });
    return () => {
      active = false;
    };
  }, [configured, user?.id]);
  function saveDraft() {
    const parsed = draftSchema.safeParse(draft);
    if (!parsed.success) {
      setMessage(
        "Complete the name, bio (30+ characters), qualifications, availability, and a valid rate first.",
      );
      return null;
    }
    if (!writeLabValue("sel:tutor-draft", parsed.data)) {
      setMessage("This browser could not save the draft.");
      return null;
    }
    setMessage("Profile draft saved on this browser. It is not a public listing.");
    return parsed.data;
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = saveDraft();
    if (!parsed || !user || !configured) return;
    setBusy(true);
    try {
      const { error } = await db
        .from("tutor_profiles")
        .upsert(
          { ...parsed, user_id: user.id, listing_state: "pending" },
          { onConflict: "user_id" },
        );
      setMessage(
        error
          ? "Could not submit the profile. Your local draft is safe; check that the tutor network is configured."
          : "Profile submitted for review. It appears in the directory only after approval.",
      );
    } catch {
      setMessage("The profile could not be submitted. Your local draft is safe.");
    } finally {
      setBusy(false);
    }
  }
  async function requestIntro() {
    if (!user || !selected || goal.trim().length < 10) return;
    setBusy(true);
    try {
      const { error } = await db
        .from("tutor_requests")
        .insert({ tutor_id: selected, student_id: user.id, message: goal.trim().slice(0, 1000) });
      setMessage(
        error
          ? "Could not send this request. You may already have a pending introduction."
          : "Introduction requested. The tutor can review it in their workspace.",
      );
      if (!error) {
        setSelected("");
        setGoal("");
      }
    } catch {
      setMessage("The introduction could not be requested. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <details className="lab-resource-section mb-6">
      <summary>
        <span>
          <strong>Tutor network & partnership profiles</strong>
          <span>Find a reviewed tutor or prepare your teaching profile.</span>
        </span>
        <span aria-hidden="true">+</span>
      </summary>
      <div className="lab-resource-content">
        <div className="flex items-center gap-3">
          <Users size={22} className="text-tomato" />
          <h2 className="font-display text-2xl">A good teacher. A clear next step.</h2>
        </div>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Explore reviewed profiles by subject and language, request an introduction, then use a
          private classroom for homework and feedback.
        </p>
        <div className="my-5 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold">
            Subject
            <select
              className="lab-input mt-2"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option>All subjects</option>
              <option>Reading & Writing</option>
              <option>Math</option>
            </select>
          </label>
          <label className="text-xs font-semibold">
            Teaching language
            <select
              className="lab-input mt-2"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>All languages</option>
              <option>English</option>
              <option>Arabic</option>
            </select>
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {tutors
            .filter(
              (t) =>
                (subject === "All subjects" ||
                  t.subject === subject ||
                  t.subject === "Both sections") &&
                (language === "All languages" || t.language.includes(language)),
            )
            .map((t) => (
              <article key={t.user_id} className="lab-card p-5">
                <span className="lab-eyebrow text-moss">Profile reviewed</span>
                <h3 className="mt-2 font-display text-2xl">{t.display_name}</h3>
                <p className="mt-2 text-xs font-semibold">
                  {t.subject} · {t.language}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{t.bio}</p>
                <p className="mt-3 text-xs leading-6">{t.qualifications}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {t.availability} · ${(t.rate_cents / 100).toFixed(2)}/hour
                </p>
                {user && user.id !== t.user_id ? (
                  <button className="lab-button mt-4" onClick={() => setSelected(t.user_id)}>
                    Request an introduction <ArrowRight size={13} />
                  </button>
                ) : (
                  !user && (
                    <Link
                      to="/auth"
                      search={{ returnTo: "/classroom" }}
                      className="mt-4 inline-block text-xs font-semibold text-tomato"
                    >
                      Sign in to request an introduction →
                    </Link>
                  )
                )}
              </article>
            ))}
        </div>
        {!tutors.length && (
          <p className="rounded-xl bg-butter/15 p-5 text-sm leading-7 text-muted-foreground">
            {configured
              ? "No reviewed profiles have been listed yet. You can prepare your teacher profile below."
              : "The shared tutor directory needs account services connected. You can prepare and save a local profile draft now."}
          </p>
        )}
        {selected && (
          <div className="mt-5 rounded-xl border border-line p-5">
            <label className="text-xs font-semibold">
              What would you like help with?
              <textarea
                className="lab-input mt-2 min-h-24"
                maxLength={1000}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Describe your goals, target date, and the skills you want to improve."
              />
            </label>
            <div className="mt-3 flex gap-3">
              <button
                disabled={busy || goal.trim().length < 10}
                className="lab-button disabled:opacity-40"
                onClick={() => void requestIntro()}
              >
                Request introduction
              </button>
              <button className="text-xs" onClick={() => setSelected("")}>
                Cancel
              </button>
            </div>
          </div>
        )}
        <details className="mt-7 border-t border-line pt-5">
          <summary className="cursor-pointer text-sm font-semibold">
            I teach SAT: prepare my partnership profile
          </summary>
          <form onSubmit={(e) => void submit(e)} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold">
              Display name
              <input
                className="lab-input mt-2"
                maxLength={80}
                value={draft.display_name}
                onChange={(e) => setDraft((d) => ({ ...d, display_name: e.target.value }))}
              />
            </label>
            <label className="text-xs font-semibold">
              Subject
              <select
                className="lab-input mt-2"
                value={draft.subject}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, subject: e.target.value as Draft["subject"] }))
                }
              >
                {["Reading & Writing", "Math", "Both sections"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold">
              Language
              <select
                className="lab-input mt-2"
                value={draft.language}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, language: e.target.value as Draft["language"] }))
                }
              >
                {["English", "Arabic", "English & Arabic"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold">
              Hourly rate · USD
              <input
                type="number"
                className="lab-input mt-2"
                min={0}
                max={1000}
                step="0.01"
                value={draft.rate_cents / 100}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, rate_cents: Math.round(Number(e.target.value) * 100) }))
                }
              />
            </label>
            <label className="text-xs font-semibold sm:col-span-2">
              Teaching approach
              <textarea
                className="lab-input mt-2 min-h-24"
                maxLength={1000}
                value={draft.bio}
                onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
              />
            </label>
            <label className="text-xs font-semibold">
              Experience & qualifications
              <textarea
                className="lab-input mt-2"
                maxLength={500}
                value={draft.qualifications}
                onChange={(e) => setDraft((d) => ({ ...d, qualifications: e.target.value }))}
              />
            </label>
            <label className="text-xs font-semibold">
              Availability
              <textarea
                className="lab-input mt-2"
                maxLength={200}
                value={draft.availability}
                onChange={(e) => setDraft((d) => ({ ...d, availability: e.target.value }))}
              />
            </label>
            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button type="button" className="lab-button-secondary" onClick={saveDraft}>
                <Save size={14} /> Save local draft
              </button>
              {user && configured && (
                <button className="lab-button" disabled={busy}>
                  Submit profile for review <ArrowRight size={14} />
                </button>
              )}
            </div>
            <p className="text-[11px] leading-6 text-muted-foreground sm:col-span-2">
              Approval is managed by the platform owner. Submitting a profile does not grant access
              to students or their records. Tutors receive access only to their own classrooms and
              introduction requests.
            </p>
          </form>
        </details>
        {requests.length > 0 && (
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="font-display text-xl">My introduction requests</h3>
            {requests.map((r) => (
              <div key={r.id} className="mt-3 rounded-xl border border-line p-4">
                <p className="text-sm leading-7">{r.message}</p>
                <span className="mt-2 block text-xs text-muted-foreground">
                  {r.status} · {new Date(r.created_at).toLocaleDateString()}
                </span>
                {r.status === "pending" && (
                  <div className="mt-3 flex gap-3">
                    {["accepted", "declined"].map((status) => (
                      <button
                        key={status}
                        className="lab-button-secondary"
                        disabled={busy}
                        onClick={async () => {
                          setBusy(true);
                          try {
                            const { error } = await db
                              .from("tutor_requests")
                              .update({ status })
                              .eq("id", r.id);
                            if (error) setMessage("Could not update the request.");
                            else
                              setRequests((old) =>
                                old.map((x) => (x.id === r.id ? { ...x, status } : x)),
                              );
                          } finally {
                            setBusy(false);
                          }
                        }}
                      >
                        {status === "accepted" ? "Accept introduction" : "Decline"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {message && (
          <p role="status" className="mt-5 rounded-xl bg-butter/15 p-4 text-sm leading-7">
            {message}
          </p>
        )}
      </div>
    </details>
  );
}
