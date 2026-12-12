import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { siteNotifications } from "@/lib/site-notifications";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export function SiteNotifications() {
  const { user } = useAuth();
  const storageKey = `preplira:notifications:${user?.id ?? "guest"}`;
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const [read, setRead] = useState<{ key: string; ids: string[] }>();
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 15000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    let ids: string[] = [];
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) ids = saved.filter((entry) => typeof entry === "string");
    } catch {
      // Notifications are still available when storage is disabled.
    }
    setRead({ key: storageKey, ids });
  }, [storageKey]);
  const items = siteNotifications(now);
  const readIds = new Set(read?.key === storageKey ? read.ids : []);
  // Visitors who are not signed in see the news without a red count; it is meant for returning
  // students, not a first impression.
  const unread = user ? items.filter((item) => !readIds.has(item.id)).length : 0;

  function markRead(ids: string[]) {
    const next = [...new Set([...readIds, ...ids])].slice(-60);
    setRead({ key: storageKey, ids: next });
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Keep the current view up to date even if storage is disabled.
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line"
          aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        >
          <Bell size={18} aria-hidden="true" />
          {unread > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 grid min-w-4 place-items-center rounded-full bg-tomato px-1 text-[11px] font-bold leading-4 text-paper"
            >
              {unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="z-[80] w-[min(24rem,calc(100vw-2rem))] border-line bg-paper p-0 text-ink"
        aria-label="Notifications"
      >
        <div className="flex items-center justify-between gap-2 border-b border-line p-4">
          <h2 className="font-display text-lg font-semibold">Notifications</h2>
          {unread > 0 && (
            <button
              type="button"
              className="text-xs font-semibold text-moss underline"
              onClick={() => markRead(items.map((item) => item.id))}
            >
              Mark all as read
            </button>
          )}
        </div>
        <ul className="max-h-[min(24rem,65dvh)] divide-y divide-line overflow-y-auto">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                onClick={() => {
                  markRead([item.id]);
                  setOpen(false);
                }}
                className="block p-4 hover:bg-ink/5 focus-visible:bg-ink/5"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-moss">
                  {!readIds.has(item.id) && (
                    <span className="size-2 rounded-full bg-tomato" aria-label="Unread" />
                  )}
                  {item.kind}
                </span>
                <strong className="mt-1 block text-sm">{item.title}</strong>
                <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                  {item.body}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
