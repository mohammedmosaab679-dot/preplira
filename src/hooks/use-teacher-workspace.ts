import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import {
  type HubCourse,
  type HubFile,
  type HubAssignment,
  type HubAnnouncement,
  type HubDraft,
  validateHubFile,
  safeFileName,
} from "@/lib/teacher-hub";

export const hubDb = () => supabase as unknown as SupabaseClient;
export function checkHub(error: { message: string } | null) {
  if (error) throw new Error(error.message);
}
export async function uploadHubFile(bucket: string, prefix: string, file: File) {
  validateHubFile(file);
  const path = `${prefix}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
  const uploaded = await hubDb().storage.from(bucket).upload(path, file, { upsert: false });
  checkHub(uploaded.error);
  return path;
}
export async function openHubFile(bucket: string, path: string) {
  const result = await hubDb().storage.from(bucket).createSignedUrl(path, 120);
  checkHub(result.error);
  if (!result.data?.signedUrl) throw new Error("Could not open the file.");
  const anchor = document.createElement("a");
  anchor.href = result.data.signedUrl;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.click();
}

export function useTeacherWorkspace(userId: string) {
  const [courses, setCourses] = useState<HubCourse[]>([]);
  const [selected, setSelected] = useState("");
  const [files, setFiles] = useState<HubFile[]>([]);
  const [assignments, setAssignments] = useState<HubAssignment[]>([]);
  const [announcements, setAnnouncements] = useState<HubAnnouncement[]>([]);
  const [drafts, setDrafts] = useState<HubDraft[]>([]);
  const [roster, setRoster] = useState<Array<{ student_id: string; joined_at: string }>>([]);
  const [submissions, setSubmissions] = useState<
    Array<{
      id: string;
      assignment_id: string;
      student_id: string;
      body: string;
      score: number | null;
      feedback: string | null;
    }>
  >([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((value) => value + 1), []);
  useEffect(() => {
    let active = true;
    const load = async () => {
      const result = await hubDb()
        .from("classrooms")
        .select("*")
        .eq("teacher_id", userId)
        .order("created_at", { ascending: false });
      checkHub(result.error);
      if (!active) return;
      const rows = result.data as HubCourse[];
      setCourses(rows);
      setSelected((previous) =>
        rows.some((row) => row.id === previous) ? previous : (rows[0]?.id ?? ""),
      );
    };
    void load()
      .catch(() => {
        if (active)
          setNotice(
            "Your workspace could not load. Please check the classroom connection with the site owner.",
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [userId, tick]);
  useEffect(() => {
    setFiles([]);
    setAssignments([]);
    setAnnouncements([]);
    setDrafts([]);
    setRoster([]);
    setSubmissions([]);
    setNames({});
    if (!selected) return;
    let active = true;
    const load = async () => {
      const db = hubDb();
      const results = await Promise.all([
        db
          .from("classroom_materials")
          .select("*")
          .eq("class_id", selected)
          .order("created_at", { ascending: false }),
        db
          .from("classroom_assignments")
          .select("*")
          .eq("class_id", selected)
          .order("created_at", { ascending: false }),
        db
          .from("classroom_announcements")
          .select("*")
          .eq("class_id", selected)
          .order("created_at", { ascending: false }),
        db
          .from("teacher_ai_drafts")
          .select("*")
          .eq("class_id", selected)
          .order("created_at", { ascending: false }),
        db.from("classroom_members").select("student_id,joined_at").eq("class_id", selected),
        db
          .from("classroom_submissions")
          .select("*,classroom_assignments!inner(class_id)")
          .eq("classroom_assignments.class_id", selected),
      ]);
      for (const result of results) checkHub(result.error);
      if (!active) return;
      setFiles(results[0]!.data as HubFile[]);
      setAssignments(results[1]!.data as HubAssignment[]);
      setAnnouncements(results[2]!.data as HubAnnouncement[]);
      setDrafts(results[3]!.data as HubDraft[]);
      const members = results[4]!.data as Array<{ student_id: string; joined_at: string }>;
      setRoster(members);
      setSubmissions(results[5]!.data!);
      if (members.length) {
        const profiles = await db
          .from("profiles")
          .select("id,display_name")
          .in(
            "id",
            members.map((member) => member.student_id),
          );
        if (active)
          setNames(
            Object.fromEntries(
              (profiles.data ?? []).map((profile) => [
                profile.id,
                profile.display_name || "Student",
              ]),
            ),
          );
      }
    };
    void load().catch(() => {
      if (active)
        setNotice(
          "Course details could not load. Refresh the workspace or contact the site owner.",
        );
    });
    return () => {
      active = false;
    };
  }, [selected, tick]);
  async function run(work: () => Promise<void>, success: string) {
    if (busy) return false;
    setBusy(true);
    setNotice("");
    try {
      await work();
      setNotice(success);
      reload();
      return true;
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "That action could not be completed.");
      return false;
    } finally {
      setBusy(false);
    }
  }
  return {
    courses,
    selected,
    setSelected,
    course: courses.find((course) => course.id === selected),
    files,
    assignments,
    announcements,
    drafts,
    roster,
    submissions,
    names,
    busy,
    loading,
    notice,
    setNotice,
    run,
    reload,
  };
}
