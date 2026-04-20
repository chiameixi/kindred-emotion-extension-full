import type { SessionData } from "../state/types";

type P = { id: string; state: string[] };
function s(...participants: P[][]): SessionData {
  const all = participants.flat();
  return { participants: all as SessionData["participants"], updatedAt: new Date().toISOString() };
}
function p(id: string, ...emotions: string[]): P { return { id, state: emotions }; }

// ── 50 sessions flowing as a narrative arc ──────────────────────────────────
// Neighbours share emotional profiles; only 1-2 participants shift at a time.
// Arc: morning energy → peak flow → pressure → burnout → recovery → creative
//      surge → launch → quiet close → loops back to morning

export const PRESET_SESSIONS: { name: string; data: SessionData }[] = [

  // ── Phase 1: Morning energy (0-7) ────────────────────────────────────────
  { name: "morning arrival", data: s(
    [p("p1","anticipation"), p("p2","joy","anticipation"), p("p3","trust"),
     p("p4","anticipation","joy"), p("p5","trust","anticipation")]) },

  { name: "coffee standup", data: s(
    [p("p1","anticipation","joy"), p("p2","joy","anticipation"), p("p3","trust","joy"),
     p("p4","anticipation","joy"), p("p5","trust","anticipation"), p("p6","joy")]) },

  { name: "kickoff", data: s(
    [p("p1","joy","anticipation","trust"), p("p2","anticipation","joy"), p("p3","trust","joy"),
     p("p4","joy","surprise"), p("p5","anticipation"), p("p6","joy","trust")]) },

  { name: "early momentum", data: s(
    [p("p1","joy","trust","anticipation"), p("p2","joy","anticipation"), p("p3","trust","anticipation"),
     p("p4","joy"), p("p5","joy","trust"), p("p6","anticipation","trust")]) },

  { name: "deep focus", data: s(
    [p("p1","trust"), p("p2","trust","joy"), p("p3","trust"),
     p("p4","joy","trust"), p("p5","trust"), p("p6","trust","anticipation")]) },

  { name: "collaborative flow", data: s(
    [p("p1","trust","joy"), p("p2","joy","trust"), p("p3","trust"),
     p("p4","joy","trust"), p("p5","trust","anticipation"), p("p6","joy")]) },

  { name: "good rhythm", data: s(
    [p("p1","joy","trust"), p("p2","trust","joy"), p("p3","joy"),
     p("p4","trust","joy"), p("p5","joy","anticipation"), p("p6","trust","joy")]) },

  { name: "peak flow", data: s(
    [p("p1","joy","trust","anticipation"), p("p2","joy","trust"), p("p3","trust","joy"),
     p("p4","joy","anticipation"), p("p5","trust","joy"), p("p6","joy","trust","anticipation")]) },

  // ── Phase 2: Pressure building (8-15) ────────────────────────────────────
  { name: "distraction creeps in", data: s(
    [p("p1","anticipation","surprise"), p("p2","joy","anticipation"), p("p3","trust","anticipation"),
     p("p4","surprise"), p("p5","anticipation"), p("p6","joy","trust")]) },

  { name: "scope creep revealed", data: s(
    [p("p1","surprise","fear"), p("p2","anticipation","surprise"), p("p3","trust","anticipation"),
     p("p4","surprise","anticipation"), p("p5","fear"), p("p6","anticipation")]) },

  { name: "concern", data: s(
    [p("p1","fear","anticipation"), p("p2","surprise","fear"), p("p3","anticipation","fear"),
     p("p4","fear"), p("p5","anticipation","fear"), p("p6","surprise")]) },

  { name: "mild pressure", data: s(
    [p("p1","fear","anticipation"), p("p2","anticipation","fear"), p("p3","fear"),
     p("p4","fear","anticipation"), p("p5","anticipation"), p("p6","fear","surprise")]) },

  { name: "pressure building", data: s(
    [p("p1","fear","anger"), p("p2","anticipation","fear"), p("p3","fear","anticipation"),
     p("p4","anger","fear"), p("p5","fear"), p("p6","anticipation","anger")]) },

  { name: "deadline looms", data: s(
    [p("p1","anger","fear"), p("p2","fear","anger"), p("p3","anger"),
     p("p4","fear","anger"), p("p5","anger","anticipation"), p("p6","fear")]) },

  { name: "crunch time", data: s(
    [p("p1","anger","fear","anticipation"), p("p2","fear","anger"), p("p3","anger","anticipation"),
     p("p4","fear","anger"), p("p5","anger"), p("p6","fear","anticipation")]) },

  { name: "panic mode", data: s(
    [p("p1","fear","anger","disgust"), p("p2","anger","fear"), p("p3","fear","disgust"),
     p("p4","anger","fear"), p("p5","disgust","fear"), p("p6","anger")]) },

  // ── Phase 3: Conflict & burnout (16-23) ───────────────────────────────────
  { name: "conflict", data: s(
    [p("p1","anger","disgust"), p("p2","disgust","anger"), p("p3","anger"),
     p("p4","disgust","fear"), p("p5","anger","disgust"), p("p6","fear","anger")]) },

  { name: "frustration", data: s(
    [p("p1","anger","disgust"), p("p2","disgust"), p("p3","anger"),
     p("p4","disgust","anger"), p("p5","anger"), p("p6","disgust")]) },

  { name: "heated exchange", data: s(
    [p("p1","anger","disgust","sadness"), p("p2","disgust","anger"), p("p3","sadness","anger"),
     p("p4","anger","disgust"), p("p5","sadness"), p("p6","disgust","sadness")]) },

  { name: "post-conflict tension", data: s(
    [p("p1","disgust","sadness"), p("p2","sadness","disgust"), p("p3","anger","sadness"),
     p("p4","disgust"), p("p5","sadness","anger"), p("p6","disgust","sadness")]) },

  { name: "exhaustion", data: s(
    [p("p1","sadness","disgust"), p("p2","disgust","sadness"), p("p3","sadness"),
     p("p4","sadness","disgust"), p("p5","disgust"), p("p6","sadness")]) },

  { name: "burnout", data: s(
    [p("p1","sadness","disgust","anger"), p("p2","sadness","disgust"), p("p3","disgust","sadness"),
     p("p4","sadness"), p("p5","anger","sadness"), p("p6","disgust")]) },

  { name: "resignation", data: s(
    [p("p1","sadness","disgust"), p("p2","sadness"), p("p3","disgust","sadness"),
     p("p4","sadness"), p("p5","sadness","disgust"), p("p6","sadness")]) },

  { name: "numbness", data: s(
    [p("p1","sadness"), p("p2","sadness"), p("p3","sadness"),
     p("p4","sadness"), p("p5","sadness"), p("p6","sadness")]) },

  // ── Phase 4: Recovery (24-31) ─────────────────────────────────────────────
  { name: "quiet moment", data: s(
    [p("p1","sadness","trust"), p("p2","sadness"), p("p3","trust"),
     p("p4","sadness","trust"), p("p5","sadness"), p("p6","trust","sadness")]) },

  { name: "first relief", data: s(
    [p("p1","trust","sadness"), p("p2","sadness","trust"), p("p3","trust","anticipation"),
     p("p4","sadness","trust"), p("p5","trust"), p("p6","anticipation","trust")]) },

  { name: "clearing the air", data: s(
    [p("p1","trust","anticipation"), p("p2","trust","sadness"), p("p3","trust"),
     p("p4","anticipation","trust"), p("p5","trust"), p("p6","trust","anticipation")]) },

  { name: "honest retrospective", data: s(
    [p("p1","trust","sadness","anticipation"), p("p2","sadness","trust"), p("p3","trust","anticipation"),
     p("p4","anticipation","trust"), p("p5","sadness","trust"), p("p6","trust")]) },

  { name: "acceptance", data: s(
    [p("p1","trust","anticipation"), p("p2","trust"), p("p3","anticipation","trust"),
     p("p4","trust","anticipation"), p("p5","trust"), p("p6","anticipation")]) },

  { name: "cautious hope", data: s(
    [p("p1","trust","anticipation","joy"), p("p2","anticipation","trust"), p("p3","trust","joy"),
     p("p4","anticipation","trust"), p("p5","joy","trust"), p("p6","trust","anticipation")]) },

  { name: "rebuilding", data: s(
    [p("p1","trust","joy","anticipation"), p("p2","joy","trust"), p("p3","trust","anticipation"),
     p("p4","joy","trust"), p("p5","anticipation","joy"), p("p6","trust","joy")]) },

  { name: "renewed energy", data: s(
    [p("p1","joy","trust","anticipation"), p("p2","trust","joy"), p("p3","joy","anticipation"),
     p("p4","trust","joy"), p("p5","joy","trust"), p("p6","anticipation","joy","trust")]) },

  // ── Phase 5: Creative surge (32-39) ──────────────────────────────────────
  { name: "brainstorm starts", data: s(
    [p("p1","anticipation","surprise","joy"), p("p2","joy","anticipation"), p("p3","surprise","anticipation"),
     p("p4","anticipation","joy"), p("p5","surprise"), p("p6","joy","surprise")]) },

  { name: "ideas flowing", data: s(
    [p("p1","surprise","joy","anticipation"), p("p2","anticipation","surprise"), p("p3","joy","surprise"),
     p("p4","surprise","anticipation"), p("p5","joy","anticipation"), p("p6","surprise","joy")]) },

  { name: "creative tension", data: s(
    [p("p1","surprise","anticipation","fear"), p("p2","joy","surprise"), p("p3","anticipation","fear"),
     p("p4","surprise","joy"), p("p5","fear","anticipation"), p("p6","surprise")]) },

  { name: "breakthrough idea", data: s(
    [p("p1","surprise","joy","anticipation"), p("p2","joy","surprise"), p("p3","anticipation","surprise"),
     p("p4","surprise","joy"), p("p5","joy","anticipation"), p("p6","surprise","joy","anticipation")]) },

  { name: "aha moment", data: s(
    [p("p1","surprise","joy"), p("p2","joy","surprise"), p("p3","surprise"),
     p("p4","joy","surprise"), p("p5","surprise","anticipation"), p("p6","joy","surprise")]) },

  { name: "validation", data: s(
    [p("p1","joy","trust","surprise"), p("p2","trust","joy"), p("p3","joy","surprise"),
     p("p4","trust","joy"), p("p5","surprise","trust"), p("p6","joy","trust")]) },

  { name: "building together", data: s(
    [p("p1","trust","joy","anticipation"), p("p2","joy","trust"), p("p3","trust","anticipation"),
     p("p4","joy","trust"), p("p5","anticipation","trust"), p("p6","trust","joy")]) },

  { name: "creative momentum", data: s(
    [p("p1","joy","anticipation","trust"), p("p2","anticipation","joy"), p("p3","joy","trust"),
     p("p4","anticipation","joy"), p("p5","joy"), p("p6","trust","anticipation","joy")]) },

  // ── Phase 6: Launch & close (40-49) ──────────────────────────────────────
  { name: "refinement", data: s(
    [p("p1","trust","anticipation"), p("p2","joy","trust"), p("p3","anticipation","trust"),
     p("p4","trust"), p("p5","anticipation","joy"), p("p6","trust","anticipation")]) },

  { name: "soft launch", data: s(
    [p("p1","anticipation","fear","joy"), p("p2","fear","anticipation"), p("p3","joy","anticipation"),
     p("p4","anticipation","fear"), p("p5","joy","fear"), p("p6","anticipation")]) },

  { name: "launch day", data: s(
    [p("p1","fear","anticipation","surprise"), p("p2","anticipation","fear"), p("p3","surprise","anticipation"),
     p("p4","fear","surprise"), p("p5","anticipation","surprise"), p("p6","fear","anticipation")]) },

  { name: "early feedback", data: s(
    [p("p1","surprise","joy","fear"), p("p2","fear","surprise"), p("p3","joy","surprise"),
     p("p4","surprise","anticipation"), p("p5","joy","fear"), p("p6","surprise","joy")]) },

  { name: "positive signals", data: s(
    [p("p1","joy","surprise","trust"), p("p2","surprise","joy"), p("p3","trust","joy"),
     p("p4","joy","surprise"), p("p5","trust","surprise"), p("p6","joy","trust")]) },

  { name: "gaining confidence", data: s(
    [p("p1","trust","joy"), p("p2","joy","trust"), p("p3","trust"),
     p("p4","joy","trust"), p("p5","trust","anticipation"), p("p6","joy","trust")]) },

  { name: "celebration", data: s(
    [p("p1","joy","trust","surprise"), p("p2","joy","surprise"), p("p3","trust","joy"),
     p("p4","joy"), p("p5","surprise","joy"), p("p6","joy","trust","surprise"),
     p("p7","joy","anticipation")]) },

  { name: "post-launch reflection", data: s(
    [p("p1","trust","joy","sadness"), p("p2","joy","sadness"), p("p3","trust","sadness"),
     p("p4","joy","trust"), p("p5","sadness","joy"), p("p6","trust","joy")]) },

  { name: "gratitude", data: s(
    [p("p1","joy","trust"), p("p2","trust","joy"), p("p3","joy"),
     p("p4","trust","joy"), p("p5","joy","trust"), p("p6","trust")]) },

  { name: "quiet close", data: s(
    [p("p1","trust","joy","anticipation"), p("p2","joy","trust"), p("p3","trust","anticipation"),
     p("p4","joy"), p("p5","trust","joy"), p("p6","anticipation","trust")]) },

  { name: "end of day", data: s(
    [p("p1","trust","anticipation"), p("p2","joy","trust"), p("p3","anticipation"),
     p("p4","trust"), p("p5","joy","anticipation"), p("p6","trust","anticipation")]) },
];
