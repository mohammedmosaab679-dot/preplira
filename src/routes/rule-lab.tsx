import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, EyeOff, FlaskConical, RotateCcw } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/rule-lab")({
  beforeLoad: () => {
    throw redirect({ to: "/learn", search: { view: "rules" } });
  },
  component: RuleLab,
  head: () => ({ meta: [{ title: "Interactive Rule Lab | Preplira" }] }),
});
const topics = ["Agreement", "Boundaries", "Modifiers", "Transitions"];
export function RuleLab({ embedded = false }: { embedded?: boolean } = {}) {
  const [topic, setTopic] = useState("Agreement"),
    [plural, setPlural] = useState(false),
    [covered, setCovered] = useState(false),
    [picked, setPicked] = useState(""),
    [dependent, setDependent] = useState(false),
    [connector, setConnector] = useState("; "),
    [actor, setActor] = useState("Maya"),
    [relationship, setRelationship] = useState("Contrast"),
    [transition, setTransition] = useState("However,");
  const boundaryOkay = dependent
    ? connector === " " || connector === ", "
    : connector !== ", " && connector !== " ";
  const boundarySentence = dependent
    ? "because the first trial was inconclusive"
    : "the second trial confirmed the result";
  const relationText =
    relationship === "Contrast"
      ? "it takes longer to recharge."
      : relationship === "Addition"
        ? "it also weighs less than the previous model."
        : "users can travel farther between charges.";
  const transitionOkay =
    transition ===
    (relationship === "Contrast"
      ? "However,"
      : relationship === "Addition"
        ? "Additionally,"
        : "Therefore,");
  const reset = () => {
    setPlural(false);
    setCovered(false);
    setPicked("");
    setDependent(false);
    setConnector("; ");
    setActor("Maya");
    setRelationship("Contrast");
    setTransition("However,");
  };
  return (
    <PageShell
      embedded={embedded}
      kicker="The Rule Lab"
      title="Don’t memorize it. Make it move."
      intro="Change one part of a sentence and watch the rule respond. Four interactive experiments reveal what a grammar or logic question is really testing."
    >
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Rule experiments">
        {topics.map((t) => (
          <button
            role="tab"
            id={`rule-tab-${t}`}
            aria-selected={topic === t}
            aria-controls="rule-experiment"
            key={t}
            onClick={() => {
              setTopic(t);
              setPicked("");
            }}
            className={topic === t ? "lab-button" : "lab-button-secondary"}
          >
            {t}
          </button>
        ))}
      </div>
      <section
        id="rule-experiment"
        role="tabpanel"
        aria-labelledby={`rule-tab-${topic}`}
        className="lab-card overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-line bg-ink px-6 py-5 text-paper">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <FlaskConical size={17} />
            {topic} experiment
          </span>
          <button className="flex items-center gap-2 text-xs text-paper/70" onClick={reset}>
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
        <div className="p-6 md:p-9">
          {topic === "Agreement" ? (
            <>
              <div className="lab-sentence-stage">
                The{" "}
                <span className="lab-sentence-subject">
                  {plural ? "collections" : "collection"}
                </span>{" "}
                <span className={covered ? "lab-sentence-covered" : "lab-sentence-modifier"}>
                  of ancient maps
                </span>{" "}
                <span className="lab-sentence-blank">{picked || "_____"}</span> a valuable record.
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  className="lab-button-secondary"
                  aria-pressed={covered}
                  onClick={() => setCovered((s) => !s)}
                >
                  <EyeOff size={14} />
                  {covered ? "Show the modifier" : "Cover the distraction"}
                </button>
                <button
                  className="lab-button-secondary"
                  onClick={() => {
                    setPlural((s) => !s);
                    setPicked("");
                  }}
                >
                  Make the subject {plural ? "singular" : "plural"}
                </button>
              </div>
              <p className="mt-7 text-sm font-semibold">Which verb follows the subject?</p>
              <div className="mt-3 flex gap-3">
                {["provide", "provides"].map((v) => (
                  <button
                    key={v}
                    aria-pressed={picked === v}
                    className={picked === v ? "lab-button" : "lab-button-secondary"}
                    onClick={() => setPicked(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              {picked && (
                <div
                  role="status"
                  className={`mt-6 rounded-xl p-5 ${picked === (plural ? "provide" : "provides") ? "bg-moss/10" : "bg-butter/25"}`}
                >
                  <strong className="text-sm">
                    {picked === (plural ? "provide" : "provides")
                      ? "The subject and verb agree."
                      : "The nearby noun “maps” is a distraction."}
                  </strong>
                  <p className="mt-2 text-sm leading-7">
                    {plural ? "Collections provide" : "Collection provides"}. “Of ancient maps”
                    describes the subject; it does not control the verb.
                  </p>
                </div>
              )}
            </>
          ) : topic === "Boundaries" ? (
            <>
              <div className="lab-sentence-stage">
                <span className="lab-sentence-clause">Researchers repeated the experiment</span>
                <span className="lab-sentence-connector">{connector}</span>
                <span className={dependent ? "lab-sentence-modifier" : "lab-sentence-clause"}>
                  {connector === ". "
                    ? boundarySentence.charAt(0).toUpperCase() + boundarySentence.slice(1)
                    : boundarySentence}
                </span>
                .
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold">
                  Boundary
                  <select
                    aria-label="Sentence boundary"
                    value={connector}
                    onChange={(e) => setConnector(e.target.value)}
                    className="lab-input mt-2"
                  >
                    {[
                      [" ", "No punctuation"],
                      [", ", "Comma"],
                      ["; ", "Semicolon"],
                      [". ", "Period"],
                      [", and ", "Comma + and"],
                    ].map(([v, label]) => (
                      <option key={v} value={v}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold">
                  Second clause
                  <select
                    aria-label="Second clause type"
                    value={dependent ? "dependent" : "independent"}
                    onChange={(e) => setDependent(e.target.value === "dependent")}
                    className="lab-input mt-2"
                  >
                    <option value="independent">Complete sentence</option>
                    <option value="dependent">Begins with “because”</option>
                  </select>
                </label>
              </div>
              <div
                role="status"
                className={`mt-6 rounded-xl p-5 ${boundaryOkay ? "bg-moss/10" : "bg-butter/25"}`}
              >
                <strong className="text-sm">
                  {boundaryOkay
                    ? "This boundary works."
                    : dependent
                      ? "The “because” clause cannot stand alone."
                      : connector === ", "
                        ? "A comma alone creates a comma splice."
                        : "Two complete sentences need a boundary."}
                </strong>
                <p className="mt-2 text-sm leading-7">
                  {dependent
                    ? "Keep the reason attached to the complete sentence. A comma before “because” is possible here, though usually unnecessary; a period or semicolon would leave a fragment."
                    : "A period, semicolon, or comma + “and” can separate these two complete clauses. These are grammatical alternatives, not four choices from a scored SAT question."}
                </p>
              </div>
            </>
          ) : topic === "Modifiers" ? (
            <>
              <div className="lab-sentence-stage">
                <span className="lab-sentence-modifier">Walking into the laboratory,</span>{" "}
                <span className="lab-sentence-subject">{actor}</span> noticed an unusual smell.
              </div>
              <label className="mt-6 block max-w-sm text-xs font-semibold">
                Who follows the opening modifier?
                <select
                  aria-label="Modifier subject"
                  value={actor}
                  onChange={(e) => setActor(e.target.value)}
                  className="lab-input mt-2"
                >
                  <option>Maya</option>
                  <option>the experiment</option>
                  <option>the laboratory</option>
                </select>
              </label>
              <div
                role="status"
                className={`mt-6 rounded-xl p-5 ${actor === "Maya" ? "bg-moss/10" : "bg-butter/25"}`}
              >
                <strong className="text-sm">
                  {actor === "Maya"
                    ? "Maya is the person walking."
                    : `Can ${actor} walk into a room?`}
                </strong>
                <p className="mt-2 text-sm leading-7">
                  The introductory phrase describes the subject immediately after it. Put the person
                  doing the walking there, then complete the sentence.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="lab-sentence-stage">
                The new battery lasts longer.{" "}
                <span className="lab-sentence-connector">{transition}</span> {relationText}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold">
                  Intended relationship
                  <select
                    aria-label="Logical relationship"
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="lab-input mt-2"
                  >
                    {["Contrast", "Addition", "Result"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold">
                  Connector
                  <select
                    aria-label="Logical connector"
                    value={transition}
                    onChange={(e) => setTransition(e.target.value)}
                    className="lab-input mt-2"
                  >
                    {["However,", "Additionally,", "Therefore,"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div
                role="status"
                className={`mt-6 rounded-xl p-5 ${transitionOkay ? "bg-moss/10" : "bg-butter/25"}`}
              >
                <strong className="text-sm">
                  {transitionOkay
                    ? "The connector names the intended relationship."
                    : "Recheck what the second sentence is doing."}
                </strong>
                <p className="mt-2 text-sm leading-7">
                  {relationship === "Contrast"
                    ? "Longer battery life is a benefit; longer charging time is a drawback. “However” signals that contrast."
                    : relationship === "Addition"
                      ? "The lower weight adds another benefit. “Additionally” makes that addition explicit."
                      : "Traveling farther between charges follows from the longer battery life. “Therefore” makes the intended result explicit. Other connectors can be grammatical while emphasizing a different relationship."}
                </p>
              </div>
            </>
          )}
        </div>
      </section>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-butter/15 p-5">
        <p className="max-w-xl text-sm leading-7">
          Change the example until you can explain the rule without the highlighted text. Then apply
          it to a fresh question.
        </p>
        <Link
          to="/practice/$skill"
          params={{ skill: topic === "Transitions" ? "craft-structure" : "standard-english" }}
          className="lab-button"
        >
          Practice the pattern
          <ArrowRight size={14} />
        </Link>
      </div>
    </PageShell>
  );
}
