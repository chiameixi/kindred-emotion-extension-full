import type { SessionData, CollectiveState, PlutchikEmotion, EmotionState } from "./types";
import { PLUTCHIK_EMOTIONS } from "./types";

/**
 * Aggregator — converts SessionData → CollectiveState.
 *
 * Step 1: For each emotion, compute the fraction of participants who selected it.
 *         This becomes the per-emotion "intensity" [0, 1] used by visualisations.
 * Step 2: Derive avgValence and avgArousal using Russell circumplex weights.
 * Step 3: Compute variance as the mean per-emotion Bernoulli variance across
 *         participants, normalised to [0, 1]. Bernoulli max variance = 0.25.
 */

// ── Russell circumplex mapping ────────────────────────────────────────────────

const VALENCE_WEIGHTS: Record<PlutchikEmotion, number> = {
  joy:          1.0,
  trust:        0.7,
  anticipation: 0.4,
  surprise:     0.1,
  fear:        -0.5,
  sadness:     -0.8,
  disgust:     -0.7,
  anger:       -0.6,
};

const AROUSAL_WEIGHTS: Record<PlutchikEmotion, number> = {
  joy:          0.5,
  trust:        0.2,
  anticipation: 0.6,
  surprise:     0.8,
  fear:         0.9,
  sadness:      0.2,
  disgust:      0.3,
  anger:        0.9,
};

/** Convert a participant's emotion set to a binary 0/1 record for arithmetic. */
function toBinary(state: EmotionState): Record<PlutchikEmotion, number> {
  const record = Object.fromEntries(
    PLUTCHIK_EMOTIONS.map((e) => [e, 0])
  ) as Record<PlutchikEmotion, number>;
  for (const e of state) record[e] = 1;
  return record;
}

export function aggregate(session: SessionData): CollectiveState {
  const { participants } = session;
  const n = participants.length;

  // ── Empty state ────────────────────────────────────────────────────────────
  if (n === 0) {
    const zeroEmotions = Object.fromEntries(
      PLUTCHIK_EMOTIONS.map((e) => [e, 0])
    ) as Record<PlutchikEmotion, number>;

    return {
      emotions: zeroEmotions,
      participantEmotions: [],
      avgValence: 0,
      avgArousal: 0.3,
      variance: 0,
      solidarity: 1,
      activeCount: 0,
    };
  }

  const binaryRecords = participants.map((p) => toBinary(p.state));

  // ── Step 1: Fraction of participants who selected each emotion ─────────────
  const emotions = Object.fromEntries(
    PLUTCHIK_EMOTIONS.map((emotion) => [
      emotion,
      binaryRecords.reduce((sum, r) => sum + r[emotion], 0) / n,
    ])
  ) as Record<PlutchikEmotion, number>;

  // ── Step 2: Derive valence and arousal ────────────────────────────────────
  const totalIntensity = PLUTCHIK_EMOTIONS.reduce((sum, e) => sum + emotions[e], 0);

  let avgValence: number;
  let avgArousal: number;

  if (totalIntensity === 0) {
    avgValence = 0;
    avgArousal = 0.3;
  } else {
    avgValence = PLUTCHIK_EMOTIONS.reduce(
      (sum, e) => sum + emotions[e] * VALENCE_WEIGHTS[e], 0
    ) / totalIntensity;
    avgArousal = PLUTCHIK_EMOTIONS.reduce(
      (sum, e) => sum + emotions[e] * AROUSAL_WEIGHTS[e], 0
    ) / totalIntensity;
  }

  // ── Step 3: Variance (Bernoulli: p*(1-p), max = 0.25) ────────────────────
  const perEmotionVariance = PLUTCHIK_EMOTIONS.map((emotion) => {
    const p = emotions[emotion];
    return p * (1 - p); // Bernoulli variance
  });
  const rawVariance =
    perEmotionVariance.reduce((a, b) => a + b, 0) / PLUTCHIK_EMOTIONS.length;
  const variance = clamp(rawVariance / 0.25, 0, 1);
  const solidarity = clamp(1 - variance * 2, 0, 1);

  return {
    emotions,
    participantEmotions: participants.map((p) => p.state),
    avgValence: clamp(avgValence, -1, 1),
    avgArousal: clamp(avgArousal, 0, 1),
    variance: clamp(variance, 0, 1),
    solidarity: clamp(solidarity, 0, 1),
    activeCount: n,
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
