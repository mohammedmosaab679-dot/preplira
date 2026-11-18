import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useStudyHistory } from "@/hooks/use-study-history";
import { readHistory, recordAttempt, type StudyAttempt } from "@/lib/study-history";
import { archiveExam, createExam, readExamArchive } from "@/lib/exam-engine";

const auth = vi.hoisted(() => ({ user: null as { id: string } | null, loading: false }));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => auth }));
vi.mock("@/integrations/supabase/client", () => ({ isSupabaseConfigured: () => false }));

afterEach(() => {
  auth.user = null;
  localStorage.clear();
});

it("switches question history immediately when a different student signs in", () => {
  const attempt: StudyAttempt = {
    id: "saved-practice",
    source: "Practice",
    at: "2026-11-18T20:00:00Z",
    items: [{ skill: "Algebra", question: "2x = 4", picked: "2", correct: "2", ok: true }],
  };
  recordAttempt({ ...attempt, id: "shared-browser-history" });
  auth.user = { id: "student-a" };
  const { result, rerender } = renderHook(useStudyHistory);
  expect(result.current).toEqual([]);
  act(() => {
    recordAttempt(attempt, "student-a");
  });
  expect(result.current).toEqual([attempt]);
  auth.user = { id: "student-b" };
  rerender();
  expect(result.current).toEqual([]);
  expect(readHistory("student-a")).toEqual([attempt]);
  expect(readHistory()).toHaveLength(1);
});

it("keeps each student's exam archive separate from other accounts and guests", () => {
  const exam = createExam("math", 1000);
  archiveExam(exam, "student-a");
  expect(readExamArchive("student-a")).toEqual([exam]);
  expect(readExamArchive("student-b")).toEqual([]);
  expect(readExamArchive()).toEqual([]);
});
