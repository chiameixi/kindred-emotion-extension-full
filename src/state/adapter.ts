import type { SessionData, ParticipantState, EmotionState } from "./types";
import { PLUTCHIK_EMOTIONS } from "./types";

/**
 * Adapter — validates and normalises raw input into SessionData.
 *
 * All data sources call adaptRaw() before the aggregator sees the data.
 * Each participant's state must be an array of valid Plutchik emotion names.
 * Unknown emotion names or invalid shapes throw descriptive errors shown in the UI.
 *
 * To connect a real backend, fetch your data and call adaptRaw() on it —
 * nothing else in the pipeline needs to change.
 */

const VALID_EMOTIONS = new Set<string>(PLUTCHIK_EMOTIONS);

export function adaptRaw(raw: unknown): SessionData {
  if (!raw || typeof raw !== "object") throw new Error("Invalid session data");

  const obj = raw as Record<string, unknown>;

  if (!Array.isArray(obj.participants)) {
    throw new Error("Session data must have a participants array");
  }

  const participants: ParticipantState[] = obj.participants.map(
    (p: unknown, i: number) => {
      if (!p || typeof p !== "object") {
        throw new Error(`Participant[${i}] is invalid`);
      }
      const pObj = p as Record<string, unknown>;
      const rawState = pObj.state;

      if (!Array.isArray(rawState)) {
        throw new Error(
          `Participant[${i}].state must be an array of emotion names, e.g. ["joy","trust"]`
        );
      }

      const emotionState: EmotionState = rawState.map((entry: unknown, j: number) => {
        if (typeof entry !== "string" || !VALID_EMOTIONS.has(entry)) {
          throw new Error(
            `Participant[${i}].state[${j}] is not a valid emotion: "${entry}". ` +
            `Valid emotions: ${PLUTCHIK_EMOTIONS.join(", ")}`
          );
        }
        return entry as EmotionState[number];
      });

      return {
        id: String(pObj.id ?? `participant-${i}`),
        state: emotionState,
      };
    }
  );

  return {
    participants,
    updatedAt: String(obj.updatedAt ?? new Date().toISOString()),
  };
}
