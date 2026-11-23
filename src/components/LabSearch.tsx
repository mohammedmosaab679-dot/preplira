import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, ArrowUpRight } from "lucide-react";
import { COMPETITIVE_NAV_ITEMS, NAV_ITEMS, PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { LESSONS } from "@/lib/lessons";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function LabSearch() {
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState(""),
    navigate = useNavigate();
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const go = (to: string) => {
    setOpen(false);
    void navigate({ to });
  };
  return (
    <>
      <button
        className="grid size-9 place-items-center rounded-full border border-line hover:bg-butter/20"
        aria-label="Search Preplira"
        title="Search Preplira (Ctrl or ⌘ + K)"
        onClick={() => setOpen(true)}
      >
        <Search size={16} />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden border-line bg-paper p-0 sm:max-w-2xl">
          <div className="border-b border-line px-5 pt-5 pb-4">
            <DialogTitle className="font-display text-2xl">Find your next step.</DialogTitle>
            <DialogDescription className="mt-1 text-xs">
              Search pages and lessons. Use ↑ ↓ to choose and Enter to open.
            </DialogDescription>
          </div>
          <Command label="Search pages and lessons" className="bg-paper">
            <CommandInput
              value={query}
              onValueChange={setQuery}
              aria-label="Search pages and lessons"
              placeholder="Try modifiers, Desmos, training, homework…"
            />
            <CommandList className="max-h-[55dvh] p-3">
              <CommandEmpty>No matches. Try a skill name or tool.</CommandEmpty>
              <CommandGroup heading="Prep">
                {(query.trim() ? NAV_ITEMS : PRIMARY_NAV_ITEMS).map((item) => (
                  <CommandItem
                    key={item.to}
                    value={`${item.label} ${item.description}`}
                    onSelect={() => go(item.to)}
                    className="cursor-pointer rounded-xl p-3"
                  >
                    <span className="flex-1">
                      <strong className="block text-sm">{item.label}</strong>
                      <span className="block text-xs leading-6 text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                    <ArrowUpRight size={15} />
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Competitive">
                {COMPETITIVE_NAV_ITEMS.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`Competitive ${item.label} ${item.description}`}
                    onSelect={() => {
                      setOpen(false);
                      void navigate({ to: item.to, search: item.search });
                    }}
                    className="cursor-pointer rounded-xl p-3"
                  >
                    <span className="flex-1">
                      <strong className="block text-sm">{item.label}</strong>
                      <span className="block text-xs leading-6 text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                    <ArrowUpRight size={15} />
                  </CommandItem>
                ))}
              </CommandGroup>
              {query.trim() && (
                <CommandGroup heading="Focused lessons">
                  {LESSONS.map((lesson) => (
                    <CommandItem
                      key={lesson.slug}
                      value={`${lesson.title} ${lesson.summary}`}
                      onSelect={() => go(`/lesson/${lesson.slug}`)}
                      className="cursor-pointer rounded-xl p-3"
                    >
                      <span className="flex-1">
                        <strong className="block text-sm">{lesson.title}</strong>
                        <span className="block text-xs leading-6 text-muted-foreground">
                          {lesson.summary}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {lesson.minutes} min
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
