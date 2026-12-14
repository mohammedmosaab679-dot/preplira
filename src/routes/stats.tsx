import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { PageShell } from "@/components/PageShell";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { markOwnerDevice } from "@/lib/page-views";
import { NO_INDEX, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/stats")({
  component: StatsPage,
  head: () => ({
    meta: [...pageMeta("Site stats | Preplira", "Owner statistics."), NO_INDEX],
  }),
});

type Stats = {
  students: number;
  newAccounts7: number;
  activeToday: number;
  active7: number;
  reminderStudents: number;
  pages: { page: string; views: number; signedIn: number }[];
  days: { day: string; views: number }[];
};

function StatsPage() {
  const { user, loading } = useAuth();
  const { data, error } = useQuery({
    queryKey: ["owner-stats", user?.id],
    enabled: Boolean(user),
    retry: false,
    queryFn: async () => {
      // The database refuses everyone except the creator account.
      const { data, error } = await (supabase as unknown as SupabaseClient).rpc("owner_stats");
      if (error) throw error;
      // Only the owner gets here, so this browser stops adding to the visit counts.
      markOwnerDevice();
      return data as Stats;
    },
  });

  return (
    <PageShell kicker="Owner" title="Site stats">
      {!loading && !user && <p>Sign in with your creator account to see this page.</p>}
      {error && <p>These stats are only visible to the creator account.</p>}
      {data && (
        <div className="space-y-8">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              ["Students", data.students],
              ["New this week", data.newAccounts7],
              ["Active today", data.activeToday],
              ["Active this week", data.active7],
              ["Want reminders", data.reminderStudents],
            ].map(([label, value]) => (
              <div key={label} className="lab-card p-4">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-display text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
          <section>
            <h2 className="font-display text-2xl">Most visited pages, last 30 days</h2>
            {data.pages.length === 0 && <p className="mt-2">No visits counted yet.</p>}
            <table className="mt-3 w-full max-w-xl text-left text-sm">
              <thead>
                <tr>
                  <th className="py-1">Page</th>
                  <th className="py-1 text-right">Visits</th>
                  <th className="py-1 text-right">Signed in</th>
                </tr>
              </thead>
              <tbody>
                {data.pages.map((row) => (
                  <tr key={row.page} className="border-t border-line">
                    <td className="py-1">{row.page}</td>
                    <td className="py-1 text-right">{row.views}</td>
                    <td className="py-1 text-right">{row.signedIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section>
            <h2 className="font-display text-2xl">Visits per day</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Visits from this browser are not counted, even when you are signed out. Open this page
              once on each device you use so your own browsing is left out there too.
            </p>
            <ul className="mt-3 max-w-xl text-sm">
              {data.days.map((row) => (
                <li key={row.day} className="flex justify-between border-t border-line py-1">
                  <span>{row.day}</span>
                  <span>{row.views}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </PageShell>
  );
}
