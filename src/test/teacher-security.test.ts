import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { beforeAll, afterAll, describe, it, expect } from "vitest";

let db: PGlite;
const teacher = "00000000-0000-4000-8000-000000000001",
  student = "00000000-0000-4000-8000-000000000002",
  other = "00000000-0000-4000-8000-000000000003";
const course = "10000000-0000-4000-8000-000000000001",
  otherCourse = "10000000-0000-4000-8000-000000000002";
async function asUser(id: string) {
  await db.exec(
    `RESET ROLE; SET ROLE authenticated; SELECT set_config('request.jwt.claim.sub','${id}',false);`,
  );
}
async function admin() {
  await db.exec("RESET ROLE;");
}
beforeAll(async () => {
  db = new PGlite();
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
 CREATE SCHEMA auth;CREATE SCHEMA storage;
 CREATE TABLE auth.users(id uuid PRIMARY KEY, raw_user_meta_data jsonb DEFAULT '{}');
 CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
 CREATE TABLE storage.buckets(id text PRIMARY KEY,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
 CREATE TABLE storage.objects(id uuid DEFAULT gen_random_uuid(),bucket_id text,name text);
 ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
 GRANT USAGE ON SCHEMA auth,storage,public TO authenticated;
 GRANT SELECT,INSERT,DELETE ON storage.objects TO authenticated;`);
  await db.exec(
    await readFile(`${process.cwd()}/drizzle/migrations/0005_classrooms_and_pro.sql`, "utf8"),
  );
  await db.exec(
    await readFile(`${process.cwd()}/drizzle/migrations/0008_teachers_hub.sql`, "utf8"),
  );
  await db.exec(
    await readFile(`${process.cwd()}/drizzle/migrations/0009_teacher_social_planner.sql`, "utf8"),
  );
  await db.exec(await readFile(`${process.cwd()}/drizzle/migrations/0010_student_hub.sql`, "utf8"));
  await db.exec(`INSERT INTO auth.users VALUES('${teacher}','{"account_type":"teacher"}'),('${student}','{"account_type":"student"}'),('${other}','{"account_type":"teacher"}');
 INSERT INTO public.classrooms(id,teacher_id,title,join_code) VALUES('${course}','${teacher}','Grammar course','GRAMMAR1'),('${otherCourse}','${other}','Other course','OTHER123');`);
}, 60000);
afterAll(async () => {
  await db?.close();
});
describe("Teachers Hub database boundaries", () => {
  it("lists only opted-in published open courses and never returns join codes", async () => {
    await asUser(student);
    expect((await db.query("SELECT * FROM public.browse_student_courses()")).rows).toHaveLength(0);
    await asUser(teacher);
    await db.exec(
      `UPDATE public.classrooms SET listed=true,status='published',enrollment_open=true WHERE id='${course}'`,
    );
    await asUser(student);
    const rows = await db.query<Record<string, unknown>>(
      "SELECT * FROM public.browse_student_courses()",
    );
    expect(rows.rows).toHaveLength(1);
    expect(rows.rows[0]!["id"]).toBe(course);
    expect(rows.rows[0]).not.toHaveProperty("join_code");
    expect((await db.query("SELECT * FROM public.classrooms")).rows).toHaveLength(0);
    await asUser(teacher);
    await db.exec(
      `UPDATE public.classrooms SET status='draft',enrollment_open=false WHERE id='${course}'`,
    );
  });
  it("keeps social profiles and content plans private to their teacher", async () => {
    const account = "40000000-0000-4000-8000-000000000001",
      plan = "50000000-0000-4000-8000-000000000001";
    await asUser(teacher);
    await db.exec(
      `INSERT INTO public.teacher_social_accounts(id,teacher_id,platform,display_name,profile_url) VALUES('${account}','${teacher}','Instagram','My page','https://www.instagram.com/example/');`,
    );
    await asUser(other);
    expect((await db.query("SELECT * FROM public.teacher_social_accounts")).rows).toHaveLength(0);
    await asUser(student);
    await expect(
      db.exec(
        `INSERT INTO public.teacher_social_accounts(teacher_id,platform,display_name,profile_url) VALUES('${student}','Instagram','Blocked','https://example.com/')`,
      ),
    ).rejects.toThrow();
    await admin();
    await db.exec(
      `INSERT INTO public.teacher_content_plans(id,teacher_id,account_id,title,content) VALUES('${plan}','${teacher}','${account}','My plan','{}');`,
    );
    await asUser(other);
    expect((await db.query("SELECT * FROM public.teacher_content_plans")).rows).toHaveLength(0);
    await asUser(teacher);
    await db.exec(`UPDATE public.teacher_content_plans SET status='used' WHERE id='${plan}'`);
    await expect(
      db.exec(
        `UPDATE public.teacher_content_plans SET content='{"changed":true}' WHERE id='${plan}'`,
      ),
    ).rejects.toThrow();
  });
  it("does not let a student promote their account or create a course", async () => {
    await asUser(student);
    const role = await db.query<{ claim_account_type: string }>(
      "SELECT public.claim_account_type('teacher')",
    );
    expect(role.rows[0]!.claim_account_type).toBe("student");
    await expect(
      db.exec(
        `INSERT INTO public.classrooms(teacher_id,title,join_code) VALUES('${student}','Not allowed','STUDENT1')`,
      ),
    ).rejects.toThrow();
    await expect(
      db.exec(`UPDATE public.account_roles SET account_type='teacher' WHERE user_id='${student}'`),
    ).rejects.toThrow();
  });
  it("allows teachers but blocks students from the social tables and private attachments", async () => {
    await asUser(teacher);
    await db.exec(
      `INSERT INTO public.teacher_posts(author_id,author_name,body) VALUES('${teacher}','Teacher','A useful lesson');INSERT INTO storage.objects(bucket_id,name) VALUES('teacher-social','${teacher}/worksheet.pdf');`,
    );
    expect((await db.query("SELECT * FROM public.teacher_posts")).rows).toHaveLength(1);
    await asUser(student);
    expect((await db.query("SELECT * FROM public.teacher_posts")).rows).toHaveLength(0);
    expect(
      (await db.query("SELECT * FROM storage.objects WHERE bucket_id='teacher-social'")).rows,
    ).toHaveLength(0);
    await expect(
      db.exec(
        `INSERT INTO public.teacher_posts(author_id,author_name,body) VALUES('${student}','Student','Blocked')`,
      ),
    ).rejects.toThrow();
  });
  it("opens student enrollment only after a teacher publishes a course and keeps other courses private", async () => {
    await asUser(student);
    await expect(db.exec("SELECT public.join_classroom('GRAMMAR1')")).rejects.toThrow();
    await asUser(teacher);
    await db.exec(
      `UPDATE public.classrooms SET status='published',enrollment_open=true WHERE id='${course}'`,
    );
    await asUser(student);
    await db.exec("SELECT public.join_classroom('GRAMMAR1')");
    const visible = await db.query<{ id: string }>("SELECT id FROM public.classrooms");
    expect(visible.rows.map((row) => row.id)).toEqual([course]);
    await asUser(teacher);
    await db.exec(`UPDATE public.classrooms SET enrollment_open=false WHERE id='${course}'`);
    await asUser(student);
    expect((await db.query("SELECT * FROM public.classrooms")).rows).toHaveLength(1);
  });
  it("publishes a reviewed exam once without exposing its private answers", async () => {
    const draftId = "20000000-0000-4000-8000-000000000001";
    await admin();
    const content = {
      kind: "exam",
      instructions: "Show your working",
      questions: [
        {
          passage: "",
          prompt: "Find x",
          options: ["1", "2", "3", "4"],
          answer: 2,
          explanation: "PRIVATE TEACHER EXPLANATION",
        },
      ],
    };
    await db.query(
      "INSERT INTO public.teacher_ai_drafts(id,teacher_id,class_id,kind,title,content) VALUES($1,$2,$3,'exam','AI exam',$4)",
      [draftId, teacher, course, JSON.stringify(content)],
    );
    await asUser(other);
    await expect(db.exec(`SELECT public.publish_teacher_draft('${draftId}')`)).rejects.toThrow();
    await asUser(teacher);
    await db.exec(
      `SELECT public.publish_teacher_draft('${draftId}');SELECT public.publish_teacher_draft('${draftId}');`,
    );
    expect(
      (await db.query("SELECT * FROM public.classroom_assignments WHERE title='AI exam'")).rows,
    ).toHaveLength(1);
    await asUser(student);
    expect((await db.query("SELECT * FROM public.teacher_ai_drafts")).rows).toHaveLength(0);
    const rows = await db.query<{ instructions: string }>(
      "SELECT instructions FROM public.classroom_assignments WHERE title='AI exam'",
    );
    expect(rows.rows[0]!.instructions).toContain("Find x");
    expect(rows.rows[0]!.instructions).not.toContain("PRIVATE TEACHER EXPLANATION");
  });
  it("rejects homework attachments from another course", async () => {
    const file = "30000000-0000-4000-8000-000000000001";
    await asUser(other);
    await db.exec(
      `INSERT INTO public.classroom_materials(id,class_id,teacher_id,title,file_path) VALUES('${file}','${otherCourse}','${other}','Other worksheet','${otherCourse}/other.pdf')`,
    );
    await asUser(teacher);
    await expect(
      db.exec(
        `INSERT INTO public.classroom_assignments(class_id,teacher_id,title,material_id) VALUES('${course}','${teacher}','Wrong attachment','${file}')`,
      ),
    ).rejects.toThrow();
  });
  it("rolls back all organization changes if a draft contains a file from another course", async () => {
    const file = "30000000-0000-4000-8000-000000000002",
      draftId = "20000000-0000-4000-8000-000000000002";
    await asUser(teacher);
    await db.exec(
      `INSERT INTO public.classroom_materials(id,class_id,teacher_id,title,file_path) VALUES('${file}','${course}','${teacher}','Original title','${course}/test.pdf')`,
    );
    await admin();
    await db.query(
      "INSERT INTO public.teacher_ai_drafts(id,teacher_id,class_id,kind,title,content) VALUES($1,$2,$3,'sort','Sort files',$4)",
      [
        draftId,
        teacher,
        course,
        JSON.stringify({
          kind: "sort",
          files: [
            { id: file, title: "Renamed", folder: "Grammar" },
            { id: "30000000-0000-4000-8000-000000000001", title: "Other", folder: "Grammar" },
          ],
        }),
      ],
    );
    await asUser(teacher);
    await expect(db.exec(`SELECT public.publish_teacher_draft('${draftId}')`)).rejects.toThrow();
    const result = await db.query<{ title: string }>(
      `SELECT title FROM public.classroom_materials WHERE id='${file}'`,
    );
    expect(result.rows[0]!.title).toBe("Original title");
  });
  it("allows course Q&A only for members and teachers, with teacher-only resolution", async () => {
    const question = "60000000-0000-4000-8000-000000000001";
    await asUser(student);
    await db.exec(
      `INSERT INTO public.course_questions(id,class_id,author_id,author_name,title,body) VALUES('${question}','${course}','${student}','Sam','Why this transition?','Here is my attempt.');`,
    );
    const changed = await db.query(
      `UPDATE public.course_questions SET resolved=true WHERE id='${question}' RETURNING id`,
    );
    expect(changed.rows).toHaveLength(0);
    await asUser(other);
    expect((await db.query("SELECT * FROM public.course_questions")).rows).toHaveLength(0);
    await expect(
      db.exec(
        `INSERT INTO public.course_question_replies(question_id,class_id,author_id,author_name,body) VALUES('${question}','${otherCourse}','${other}','Other teacher','Cross-course attempt')`,
      ),
    ).rejects.toThrow();
    await asUser(teacher);
    await db.exec(
      `INSERT INTO public.course_question_replies(question_id,class_id,author_id,author_name,body) VALUES('${question}','${course}','${teacher}','Teacher','Look at the contrast.');UPDATE public.course_questions SET resolved=true WHERE id='${question}';`,
    );
    await asUser(student);
    expect((await db.query("SELECT * FROM public.course_question_replies")).rows).toHaveLength(1);
  });
});
