import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";

it("initializes profiles for Google users who signed in before setup without changing existing roles", async () => {
  const db = new PGlite();
  const teacher = "00000000-0000-4000-8000-000000000011";
  const student = "00000000-0000-4000-8000-000000000012";
  try {
    await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
      CREATE SCHEMA auth; CREATE SCHEMA storage;
      CREATE TABLE auth.users(id uuid PRIMARY KEY,email text,raw_user_meta_data jsonb DEFAULT '{}');
      CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      CREATE TABLE storage.buckets(id text PRIMARY KEY,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
      CREATE TABLE storage.objects(id uuid DEFAULT gen_random_uuid(),bucket_id text,name text);
      ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
      GRANT USAGE ON SCHEMA auth,storage,public TO authenticated,service_role;
      GRANT SELECT,INSERT,DELETE ON storage.objects TO authenticated;
      INSERT INTO auth.users VALUES('${teacher}','teacher@example.test','{"full_name":"Existing teacher","account_type":"teacher"}'),('${student}','student@example.test','{"full_name":"Existing learner"}');`);
    await db.exec(await readFile("SUPABASE-SETUP.sql", "utf8"));
    const profiles = await db.query("SELECT id FROM profiles");
    expect(profiles.rows).toHaveLength(2);
    await db.exec(`SET ROLE authenticated;SELECT set_config('request.jwt.claim.sub','${teacher}',false);`);
    expect((await db.query<{role:string}>("SELECT claim_account_type('student') AS role")).rows[0]?.role).toBe("teacher");
    await db.exec(`SELECT set_config('request.jwt.claim.sub','${student}',false);`);
    expect((await db.query<{role:string}>("SELECT claim_account_type('student') AS role")).rows[0]?.role).toBe("student");
    await db.exec(`RESET ROLE;UPDATE profiles SET display_name='Kept name',credits=25 WHERE id='${student}';`);
    await db.exec(await readFile("drizzle/migrations/0013_existing_account_profiles.sql","utf8"));
    const preserved=await db.query<{display_name:string;credits:number}>(`SELECT display_name,credits FROM profiles WHERE id='${student}'`);
    expect(preserved.rows[0]).toEqual({display_name:"Kept name",credits:25});
  } finally { await db.close(); }
}, 60000);
