import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Users } from "lucide-react";
import type { ArenaState } from "@/lib/competitive";
import { MIN_TOURNAMENT_TEAMS, TEAM_FORMAT, TOURNAMENT_PRIZES } from "@/lib/arena-tournaments";
import { postTournamentMessage } from "@/lib/competitive.functions";
import { CreditToken } from "./CreditToken";

export function TournamentTeamPanel({ state }: { state: ArenaState }) {
  const send = useServerFn(postTournamentMessage);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const tournament = state.tournament;
  if (!tournament) return null;
  const { teamNumber, teamSize, teams, chat } = tournament;
  const ownTeam = teams.find((team) => team.number === teamNumber);
  const results = state.status === "finished";

  return (
    <section className="teacher-panel mb-5 space-y-3" aria-label="Tournament teams">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
        <Users size={20} />{" "}
        {results ? "Team standings" : `${TEAM_FORMAT[teamSize]} · Team ${teamNumber}`}
      </h2>
      {results ? (
        <ol className="grid gap-2">
          {teams.map((team, index) => (
            <li
              key={team.number}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line px-3 py-2 text-sm"
            >
              <span>
                <strong>
                  {index + 1}. Team {team.number}
                </strong>{" "}
                · {team.players.join(", ")}
              </span>
              <span className="flex items-center gap-2">
                {team.score} correct
                {TOURNAMENT_PRIZES[index] ? (
                  <>
                    <CreditToken className="size-5" /> {TOURNAMENT_PRIZES[index]} each
                  </>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {ownTeam ? ownTeam.players.join(" · ") : "Waiting for your team to fill"}
          </p>
          {state.phase.key === "countdown" ? (
            <p className="text-sm">
              {teams.length} full teams registered · {MIN_TOURNAMENT_TEAMS} needed to start
            </p>
          ) : (
            <>
              <h3 className="text-sm font-semibold">Team chat</h3>
              {chat.length > 0 && (
                <ol
                  className="max-h-36 space-y-1 overflow-auto text-sm"
                  aria-label="Your team’s messages"
                >
                  {chat.map((message) => (
                    <li key={message.id}>
                      <strong>{message.name}</strong> {message.text}
                    </li>
                  ))}
                </ol>
              )}
              <form
                className="flex flex-wrap gap-2"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (!draft.trim() || busy) return;
                  setBusy(true);
                  setError("");
                  try {
                    await send({ data: { roomId: state.id, text: draft } });
                    setDraft("");
                  } catch (problem) {
                    setError(
                      problem instanceof Error ? problem.message : "Message could not be sent.",
                    );
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <input
                  className="lab-input flex-1"
                  aria-label="Team message"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={180}
                  placeholder="Share a hint with your teammates"
                />
                <button className="lab-button" disabled={busy || !draft.trim()}>
                  Send
                </button>
              </form>
              {error && (
                <p role="alert" className="text-sm text-tomato">
                  {error}
                </p>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
