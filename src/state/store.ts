import { create } from "zustand";
import type {
  CollectiveState,
  DisplayConfig,
  DataSourceMode,
  SessionData,
  PlutchikEmotion,
} from "./types";
import { PLUTCHIK_EMOTIONS } from "./types";
import { aggregate } from "./aggregate";

type Store = {
  collective: CollectiveState;
  session: SessionData | null;
  userEmotions: PlutchikEmotion[];   // the side-panel viewer's own selected emotions
  config: DisplayConfig;
  dataSource: DataSourceMode;
  pace: number;                      // session cycle interval in seconds [5, 600]

  setSession: (session: SessionData) => void;
  setUserEmotions: (emotions: PlutchikEmotion[]) => void;
  setConfig: (patch: Partial<DisplayConfig>) => void;
  setDataSource: (source: DataSourceMode) => void;
  setPace: (seconds: number) => void;
};

const defaultCollective: CollectiveState = {
  emotions: Object.fromEntries(PLUTCHIK_EMOTIONS.map((e) => [e, 0])) as CollectiveState["emotions"],
  participantEmotions: [],
  avgValence: 0,
  avgArousal: 0.3,
  variance: 0,
  solidarity: 1,
  activeCount: 0,
};

const defaultConfig: DisplayConfig = {
  mode: "plutchikWheel",
  abstraction: 0.5,
  motion: 0.5,
  granularity: 0.5,
  placement: "corner",
  taskNative: false,
};

/** Merge the viewer's own participant into the session before aggregating. */
function computeCollective(
  session: SessionData | null,
  userEmotions: PlutchikEmotion[]
): CollectiveState {
  const base = session?.participants ?? [];
  const all  = userEmotions.length > 0
    ? [...base, { id: "me", state: userEmotions }]
    : base;
  if (all.length === 0) return defaultCollective;
  return aggregate({
    participants: all,
    updatedAt: session?.updatedAt ?? new Date().toISOString(),
  });
}

export const useStore = create<Store>((set) => ({
  collective:   defaultCollective,
  session:      null,
  userEmotions: [],
  config:       defaultConfig,
  dataSource:   "mock",
  pace:         30,

  setSession: (session) =>
    set((s) => ({ session, collective: computeCollective(session, s.userEmotions) })),

  setUserEmotions: (userEmotions) =>
    set((s) => ({ userEmotions, collective: computeCollective(s.session, userEmotions) })),

  setConfig: (patch) =>
    set((s) => ({ config: { ...s.config, ...patch } })),

  setDataSource: (dataSource) => set({ dataSource }),

  setPace: (pace) => set({ pace }),
}));
