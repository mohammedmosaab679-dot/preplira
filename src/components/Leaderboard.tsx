import { useCallback, useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { AVATAR_COLORS, type AvatarColor } from "@/lib/credit-store";
import "./christmas.css";
import { Link } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Crown, RefreshCw, Trophy } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { creditRank } from "@/lib/competitive";
import { RankBadge } from "./RankBadge";
type Row = {
  id: string;
  display_name: string | null;
  country: string | null;
  creator_mode?: boolean;
  lifetime_credits: number;
  credits: number;
  profile_frame: string | null;
  store_rank_upgrade?: boolean;
  store_avatar_upgrade?: boolean;
  store_avatar_color_unlocked?: boolean;
  store_avatar_color?: AvatarColor;
};
export function Leaderboard() {
  const { user } = useAuth();
  const userId = user?.id;
  const [rows, setRows] = useState<Row[]>([]),
    [loading, setLoading] = useState(false),
    [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    if (!userId || !isSupabaseConfigured()) {
      setRows([]);
      setLoading(false);
      return;
    }
    try {
      const client = supabase as unknown as SupabaseClient;
      let result = await client.rpc("student_credit_leaderboard_with_creator");
      if (result.error?.code === "PGRST202")
        result = await client.rpc("student_credit_store_leaderboard");
      if (result.error?.code === "PGRST202")
        result = await client.rpc("student_credit_leaderboard");
      if (result.error) throw result.error;
      setRows(result.data as Row[]);
    } catch {
      setError(
        "The live rankings could not load. Please check the database connection or refresh.",
      );
    } finally {
      setLoading(false);
    }
  }, [userId]);
  useEffect(() => {
    void load();
  }, [load]);
  let place = 0;
  return (
    <section id="ranks">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="lab-eyebrow text-moss">The global credit board</span>
          <h2 className="mt-3 font-display text-3xl">Show up. Move up.</h2>
        </div>
        <Trophy size={28} className="shrink-0 text-moss" />
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
        The top 100 student accounts, ordered by lifetime earned credits. Redeeming rewards never
        lowers your ranking. Rank titles celebrate practice, not an official SAT score.
      </p>
      <div className="my-5 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Verified student credits · global</span>
        <button
          disabled={loading}
          className="flex items-center gap-2 font-semibold"
          onClick={() => void load()}
        >
          <RefreshCw size={13} />
          Refresh rankings
        </button>
      </div>
      {error && (
        <p role="alert" className="mb-4 rounded-xl bg-tomato/10 p-4 text-sm">
          {error}
        </p>
      )}
      <div className="overflow-hidden rounded-2xl border border-line">
        {loading ? (
          <p className="p-8 text-center text-sm">Loading the global rankings…</p>
        ) : !user ? (
          <div className="p-8 text-center">
            <h3 className="font-display text-2xl">Your next rank starts with an account.</h3>
            <Link to="/auth" search={{ returnTo: "/ranks" }} className="lab-button mt-4">
              Sign in to see the global board
            </Link>
          </div>
        ) : !rows.length ? (
          <div className="p-9 text-center">
            <Trophy size={30} className="mx-auto text-moss" />
            <h3 className="mt-4 font-display text-2xl">The starting line is open.</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Verified student results will appear here once accounts and credits are connected.
            </p>
          </div>
        ) : (
          rows.map((row) => {
            const index = row.creator_mode ? null : place++;
            const rank = creditRank(row.lifetime_credits, row.store_rank_upgrade);
            return (
              <article
                key={row.id}
                className={`flex flex-wrap items-center gap-4 border-b border-line px-5 py-4 last:border-b-0 ${row.id === userId ? "bg-butter/15" : ""}`}
              >
                <span className="w-8 font-mono text-sm text-muted-foreground">
                  {index === null ? (
                    <Crown size={19} className="text-moss" aria-hidden="true" />
                  ) : index < 3 ? (
                    ["🥇", "🥈", "🥉"][index]
                  ) : (
                    `#${index + 1}`
                  )}
                </span>
                <span
                  style={
                    row.store_avatar_color_unlocked && row.store_avatar_color
                      ? ({
                          "--avatar-color": AVATAR_COLORS[row.store_avatar_color],
                          "--avatar-ink": "#121719",
                        } as CSSProperties)
                      : undefined
                  }
                  className={`arena-avatar ${row.store_avatar_upgrade ? "store-avatar-upgraded" : ""} ${row.profile_frame === "champion-frame" ? "has-champion-frame" : ""} ${row.profile_frame === "christmas-frame" ? "has-christmas-frame" : ""}`}
                >
                  {(row.display_name || "S").charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                    <span className="min-w-0 truncate">
                      {row.display_name || "Student"}
                      {row.id === userId ? " · you" : ""}
                    </span>
                    {row.creator_mode && (
                      <span className="rounded-full border border-moss/30 bg-moss/10 px-2 py-0.5 text-xs font-semibold text-moss">
                        Creator
                      </span>
                    )}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-2 text-xs font-medium">
                    <RankBadge rank={rank} decorative />
                    {rank.name}
                  </span>
                  {row.country && (
                    <small className="ml-3 text-[10px] text-muted-foreground">{row.country}</small>
                  )}
                </div>
                <div className="text-right">
                  <strong className="font-display text-2xl">
                    {row.lifetime_credits.toLocaleString()}
                  </strong>
                  <small className="ml-1 font-mono text-[9px] uppercase text-muted-foreground">
                    earned cr
                  </small>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {row.creator_mode
                      ? "Unlimited test credits"
                      : `${row.credits.toLocaleString()} available to spend`}
                  </p>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
