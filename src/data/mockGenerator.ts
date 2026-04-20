import type { SessionData, PlutchikEmotion } from "../state/types";
import { PRESET_SESSIONS } from "./sessions";

// Score a session by how well it matches the user's selected emotions.
// For each emotion the user selected, add the fraction of that session's
// participants who also have it. Highest score = closest emotional match.
function scoreSession(data: SessionData, userEmotions: PlutchikEmotion[]): number {
  if (userEmotions.length === 0) return 0;
  const n = data.participants.length;
  if (n === 0) return 0;
  let score = 0;
  for (const emotion of userEmotions) {
    const count = data.participants.filter((p) => p.state.includes(emotion)).length;
    score += count / n;
  }
  return score / userEmotions.length; // normalise to [0, 1]
}

function closestIndex(userEmotions: PlutchikEmotion[]): number {
  if (userEmotions.length === 0) {
    return Math.floor(Math.random() * PRESET_SESSIONS.length);
  }
  let best = 0;
  let bestScore = -1;
  PRESET_SESSIONS.forEach(({ data }, i) => {
    const score = scoreSession(data, userEmotions);
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}

export class MockGenerator {
  private timer: ReturnType<typeof setInterval> | null = null;
  private onUpdate: (session: SessionData) => void;
  private index = 0;
  private pace = 30;

  constructor(onUpdate: (session: SessionData) => void) {
    this.onUpdate = onUpdate;
  }

  start(pace = 30, userEmotions: PlutchikEmotion[] = []) {
    this.pace = pace;
    this.index = closestIndex(userEmotions);
    this.emit();
    this.schedule();
  }

  stop() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  setPace(seconds: number) {
    this.pace = seconds;
    this.stop();
    this.schedule();
  }

  // Re-anchor to the session closest to the user's new emotional state,
  // then continue cycling forward from there.
  seekToUser(userEmotions: PlutchikEmotion[]) {
    this.index = closestIndex(userEmotions);
    this.emit();
    this.stop();
    this.schedule();
  }

  private schedule() {
    this.timer = setInterval(() => {
      this.index = (this.index + 1) % PRESET_SESSIONS.length;
      this.emit();
    }, this.pace * 1000);
  }

  private emit() {
    const entry = PRESET_SESSIONS[this.index];
    this.onUpdate({ ...entry.data, updatedAt: new Date().toISOString() });
  }
}
