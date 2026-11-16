export type CohortRow = {
  student: string;
  cohort: string;
  skill: string;
  correct: number;
  total: number;
  seconds: number;
  date?: string;
};
export function parseCohortCSV(text: string): CohortRow[] {
  if (text.length > 250000) throw new Error("Keep the CSV under 250 KB and 1,000 rows.");
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quoted = false;
  for (let i = 0; i <= text.length; i++) {
    const c = text[i] ?? "\n";
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = !quoted;
    } else if (c === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (quoted) throw new Error("A quoted CSV field is not closed.");
  const header = rows.shift()?.map((s) => s.replace(/^\uFEFF/, "").toLowerCase());
  if (
    !header ||
    !["student", "skill", "correct", "total", "seconds"].every((h) => header.includes(h))
  )
    throw new Error(
      "Use columns Student, Cohort, Skill, Correct, Total, Seconds. Cohort is optional.",
    );
  if (new Set(header).size !== header.length) throw new Error("Column names must be unique.");
  if (!rows.length || rows.length > 1000)
    throw new Error("Import between 1 and 1,000 result rows.");
  return rows.map((fields, index) => {
    const get = (key: string) => fields[header.indexOf(key)] ?? "";
    const student = get("student"),
      cohort = get("cohort") || "My cohort",
      skill = get("skill"),
      correct = Number(get("correct")),
      total = Number(get("total")),
      seconds = Number(get("seconds"));
    if (
      fields.length !== header.length ||
      !student ||
      student.length > 100 ||
      !skill ||
      skill.length > 100 ||
      cohort.length > 100 ||
      !get("correct") ||
      !get("total") ||
      !get("seconds") ||
      !Number.isInteger(correct) ||
      !Number.isInteger(total) ||
      correct < 0 ||
      total < 1 ||
      total > 10000 ||
      correct > total ||
      !Number.isFinite(seconds) ||
      seconds < 0 ||
      seconds > 1000000
    )
      throw new Error(
        `Check row ${index + 2}: use a student label, skill, whole-number counts, and valid seconds.`,
      );
    const date = get("date");
    if (
      date &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date)
    )
      throw new Error(`Check the date on row ${index + 2}; use YYYY-MM-DD.`);
    return { student, cohort, skill, correct, total, seconds, ...(date ? { date } : {}) };
  });
}
export function schoolInsights(rows: CohortRow[]) {
  const group = (key: "skill" | "student" | "cohort") =>
    [...new Set(rows.map((r) => r[key]))]
      .map((name) => {
        const selected = rows.filter((r) => r[key] === name),
          total = selected.reduce((n, r) => n + r.total, 0),
          correct = selected.reduce((n, r) => n + r.correct, 0);
        return {
          name,
          total,
          correct,
          accuracy: Math.round((correct / total) * 100),
          seconds: selected.reduce((n, r) => n + r.seconds, 0),
          students: new Set(selected.map((r) => `${r.cohort}:${r.student}`)).size,
        };
      })
      .sort((a, b) => a.accuracy - b.accuracy);
  const total = rows.reduce((n, r) => n + r.total, 0),
    correct = rows.reduce((n, r) => n + r.correct, 0);
  return {
    students: new Set(rows.map((r) => `${r.cohort}:${r.student}`)).size,
    total,
    accuracy: total ? Math.round((correct / total) * 100) : null,
    skills: group("skill"),
    cohorts: group("cohort"),
  };
}
export function practiceOutlook(rows: CohortRow[]) {
  const days = [...new Set(rows.map((r) => r.date).filter((d): d is string => !!d))].sort();
  if (days.length < 6) return null;
  const first = Date.parse(days[0]!),
    last = Date.parse(days.at(-1)!);
  if (last - first < 14 * 86400000) return null;
  const points = days
    .map((date) => {
      const group = rows.filter((r) => r.date === date),
        total = group.reduce((n, r) => n + r.total, 0);
      return {
        x: (Date.parse(date) - first) / 86400000,
        y: (group.reduce((n, r) => n + r.correct, 0) / total) * 100,
        total,
      };
    })
    .filter((p) => p.total >= 5);
  if (points.length < 6) return null;
  const meanX = points.reduce((n, p) => n + p.x, 0) / points.length,
    meanY = points.reduce((n, p) => n + p.y, 0) / points.length;
  const denominator = points.reduce((n, p) => n + (p.x - meanX) ** 2, 0);
  if (!denominator) return null;
  const slope = points.reduce((n, p) => n + (p.x - meanX) * (p.y - meanY), 0) / denominator;
  const projected = Math.round(
    Math.max(0, Math.min(100, meanY + slope * ((last - first) / 86400000 + 7 - meanX))),
  );
  return {
    projected,
    days: points.length,
    through: days.at(-1)!,
    changePerDay: Math.round(slope * 10) / 10,
  };
}
export function safeCSVCell(value: unknown) {
  let text = String(value);
  if (/^[=+@-]/.test(text)) text = "'" + text;
  return `"${text.replaceAll('"', '""')}"`;
}
