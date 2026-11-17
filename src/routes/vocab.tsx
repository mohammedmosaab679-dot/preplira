import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { VocabularyWorkshop } from "@/components/VocabularyWorkshop";

export const Route = createFileRoute("/vocab")({
  head: () => ({ meta: [{ title: "Vocab | Preplira" }] }),
  component: () => (
    <PageShell
      kicker="Reading & Writing"
      title="Vocab"
      intro="Look up words, practice their meanings, and review them on a schedule."
    >
      <VocabularyWorkshop />
      <p className="mt-6 text-xs text-muted-foreground">
        Dictionary definitions and examples are selected and adapted from{" "}
        <a className="underline" href="https://en-word.net/downloads">
          Open English WordNet 2025 and Princeton WordNet
        </a>
        .{" "}
        <a className="underline" href="/vocabulary-license.txt">
          License and attribution
        </a>
      </p>
    </PageShell>
  ),
});
