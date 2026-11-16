import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { MessageCircle, Paperclip, Send, Users } from "lucide-react";
import { hubDb, checkHub, openHubFile, uploadHubFile } from "@/hooks/use-teacher-workspace";
import { MATERIAL_ACCEPT } from "@/lib/teacher-hub";
import { SocialPlanner } from "./SocialPlanner";

type Post = {
  id: string;
  author_id: string;
  author_name: string;
  body: string;
  topic: string;
  file_path: string | null;
  file_name: string | null;
  created_at: string;
};
type Reply = {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string;
  body: string;
  created_at: string;
};
const TOPICS = ["Discussion", "Resources", "Teaching wins", "Questions"];
export function TeacherSocial({ user }: { user: User }) {
  const [posts, setPosts] = useState<Post[]>([]),
    [replies, setReplies] = useState<Reply[]>([]),
    [text, setText] = useState(""),
    [topic, setTopic] = useState("Discussion"),
    [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [loading, setLoading] = useState(true),
    [filter, setFilter] = useState("All discussions"),
    [tick, setTick] = useState(0);
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const name = String(user.user_metadata["full_name"] || "Teacher").slice(0, 100);
  useEffect(() => {
    let active = true;
    async function load() {
      const result = await hubDb()
        .from("teacher_posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      checkHub(result.error);
      const rows = result.data as Post[];
      const comments = rows.length
        ? await hubDb()
            .from("teacher_replies")
            .select("*")
            .in(
              "post_id",
              rows.map((post) => post.id),
            )
            .order("created_at")
        : { data: [], error: null };
      checkHub(comments.error);
      if (active) {
        setPosts(rows);
        setReplies(comments.data as Reply[]);
      }
    }
    void load()
      .catch(() => {
        if (active) setNotice("The teachers' lounge could not load. Please try refreshing.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [tick]);
  async function publish(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    let path: string | null = null;
    try {
      if (file) path = await uploadHubFile("teacher-social", user.id, file);
      const result = await hubDb()
        .from("teacher_posts")
        .insert({
          author_id: user.id,
          author_name: name,
          body: text.trim(),
          topic,
          file_path: path,
          file_name: file?.name ?? null,
        });
      if (result.error) {
        if (path) await hubDb().storage.from("teacher-social").remove([path]);
        checkHub(result.error);
      }
      setText("");
      setFile(null);
      setNotice("Posted to the teachers' lounge.");
      setTick((old) => old + 1);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not publish the post.");
    } finally {
      setBusy(false);
    }
  }
  async function reply(postId: string) {
    const body = replyText[postId]?.trim();
    if (!body) return;
    setBusy(true);
    setNotice("");
    try {
      const result = await hubDb()
        .from("teacher_replies")
        .insert({ post_id: postId, author_id: user.id, author_name: name, body });
      checkHub(result.error);
      setReplyText((old) => ({ ...old, [postId]: "" }));
      setTick((old) => old + 1);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not send the reply.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <SocialPlanner user={user} />
      <div className="grid gap-7 lg:grid-cols-[1fr_280px]">
        <div>
          <form onSubmit={publish} className="teacher-panel">
            <div className="mb-4 flex items-center gap-3">
              <span className="teacher-avatar">{name.charAt(0).toUpperCase()}</span>
              <div>
                <strong className="text-sm">A room full of good ideas.</strong>
                <p className="mt-1 text-xs text-muted-foreground">
                  Share a resource, ask a question, or celebrate a teaching win.
                </p>
              </div>
            </div>
            <textarea
              aria-label="Your teacher post"
              className="lab-input min-h-28"
              placeholder="What worked in your classroom this week?"
              required
              maxLength={5000}
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <select
                aria-label="Post topic"
                className="rounded-full border border-line bg-paper px-3 py-2 text-xs"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
              >
                {TOPICS.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              <label className="flex cursor-pointer items-center gap-2 text-xs">
                <Paperclip size={14} />
                {file ? file.name : "Attach a resource"}
                <input
                  key={file ? "attached" : "empty"}
                  aria-label="Attach social resource"
                  className="sr-only"
                  type="file"
                  accept={MATERIAL_ACCEPT}
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
              </label>
              {file && (
                <button type="button" className="text-xs text-tomato" onClick={() => setFile(null)}>
                  Remove attachment
                </button>
              )}
              <button disabled={busy} className="lab-button ml-auto disabled:opacity-40">
                Share with teachers
                <Send size={14} />
              </button>
            </div>
          </form>
          {notice && (
            <p role="status" className="my-4 rounded-xl bg-butter/20 p-4 text-sm">
              {notice}
            </p>
          )}
          <div className="my-5 flex items-center justify-between">
            <h2 className="font-display text-2xl">The conversation</h2>
            <button
              className="text-xs underline"
              disabled={busy}
              onClick={() => setTick((value) => value + 1)}
            >
              Refresh
            </button>
          </div>
          {loading && <p className="text-sm">Loading discussions…</p>}
          {posts
            .filter((post) => filter === "All discussions" || post.topic === filter)
            .map((post) => (
              <article key={post.id} className="teacher-panel mb-4">
                <header className="flex items-center gap-3">
                  <span className="teacher-avatar">{post.author_name.charAt(0)}</span>
                  <div>
                    <h3 className="text-sm font-semibold">{post.author_name}</h3>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {new Date(post.created_at).toLocaleDateString()} · {post.topic}
                    </p>
                  </div>
                </header>
                <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7">
                  {post.body}
                </p>
                {post.file_path && (
                  <button
                    className="mt-4 flex items-center gap-2 rounded-xl bg-butter/15 px-4 py-3 text-xs font-semibold"
                    onClick={() =>
                      void openHubFile("teacher-social", post.file_path!).catch(() =>
                        setNotice("Could not open the attachment."),
                      )
                    }
                  >
                    <Paperclip size={14} />
                    {post.file_name}
                  </button>
                )}
                <div className="mt-5 space-y-3 border-t border-line pt-4">
                  {replies
                    .filter((comment) => comment.post_id === post.id)
                    .map((comment) => (
                      <div key={comment.id} className="rounded-xl bg-ink/3 p-3 text-xs leading-6">
                        <strong>{comment.author_name}</strong>
                        <p className="whitespace-pre-wrap break-words">{comment.body}</p>
                      </div>
                    ))}
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      void reply(post.id);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      aria-label={`Reply to ${post.author_name}`}
                      required
                      maxLength={2000}
                      className="lab-input"
                      placeholder="Add to the conversation…"
                      value={replyText[post.id] ?? ""}
                      onChange={(event) =>
                        setReplyText((old) => ({ ...old, [post.id]: event.target.value }))
                      }
                    />
                    <button
                      aria-label="Send reply"
                      disabled={busy}
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper"
                    >
                      <MessageCircle size={16} />
                    </button>
                  </form>
                </div>
              </article>
            ))}
          {!loading &&
            !posts.filter((post) => filter === "All discussions" || post.topic === filter)
              .length && (
              <div className="teacher-panel py-14 text-center">
                <Users className="mx-auto text-moss" />
                <h3 className="mt-4 font-display text-2xl">Start a useful conversation.</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your first post could help another teacher find their next idea.
                </p>
              </div>
            )}
        </div>
        <aside className="space-y-5">
          <div className="teacher-panel">
            <span className="lab-eyebrow text-moss">The teachers' lounge</span>
            <h2 className="mt-3 font-display text-2xl">Better, together.</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              A private space for teacher accounts. Share your own materials and keep student names,
              results, and personal details out of posts.
            </p>
          </div>
          <nav className="teacher-panel grid gap-2" aria-label="Discussion topics">
            {["All discussions", ...TOPICS].map((value) => (
              <button
                key={value}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={`rounded-lg px-3 py-3 text-left text-sm ${filter === value ? "bg-moss/10 font-semibold text-moss" : "hover:bg-ink/3"}`}
              >
                {value}
              </button>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
