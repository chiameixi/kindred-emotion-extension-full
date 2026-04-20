import type { DisplayConfig, VisualizationMode, PlutchikEmotion } from "../state/types";
import { PLUTCHIK_EMOTIONS } from "../state/types";

type Props = {
  config: DisplayConfig;
  userEmotions: PlutchikEmotion[];
  pace: number;
  onConfigChange: (patch: Partial<DisplayConfig>) => void;
  onUserEmotionsChange: (emotions: PlutchikEmotion[]) => void;
  onPaceChange: (seconds: number) => void;
};

const EMOTION_COLORS: Record<PlutchikEmotion, { border: string; activeBg: string }> = {
  joy:          { border: "#ffdd79", activeBg: "rgba(255,221,121,0.5)" },
  trust:        { border: "#acd36b", activeBg: "rgba(172,211,107,0.3)" },
  fear:         { border: "#2fb775", activeBg: "rgba(47,183,117,0.2)" },
  surprise:     { border: "#2cb0da", activeBg: "rgba(44,176,218,0.2)" },
  sadness:      { border: "#78a8dc", activeBg: "rgba(120,168,220,0.2)" },
  disgust:      { border: "#a591c6", activeBg: "rgba(165,145,198,0.2)" },
  anger:        { border: "#f1726d", activeBg: "rgba(241,114,109,0.2)" },
  anticipation: { border: "#fbae66", activeBg: "rgba(251,174,102,0.2)" },
};

const VIZ_OPTIONS: { id: VisualizationMode; label: string }[] = [
  { id: "participants",   label: "people" },
  { id: "plutchikWheel",  label: "wheel" },
  { id: "weather",        label: "weather" },
  { id: "pulse",          label: "pulse" },
  { id: "plant",          label: "plant" },
  { id: "taskNativeCode", label: "code" },
  { id: "bst",           label: "tree" },
  { id: "emoji",         label: "emoji" },
];

const GRANULARITY_VIZZES = new Set<VisualizationMode>(["participants", "pulse"]);

// const BLOB_BG  = "./assets/bottom_blob.svg";
// const BLOB_TOP = "./assets/top_blob.svg";

import BLOB_BG from "./assets/bottom_blob.svg";
import BLOB_TOP from "./assets/top_blob.svg";

function formatPace(s: number): string {
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem === 0 ? `${m}m` : `${m}m ${rem}s`;
}

export function Controls({ config, userEmotions, pace, onConfigChange, onUserEmotionsChange, onPaceChange }: Props) {
  const granularitySupported = GRANULARITY_VIZZES.has(config.mode);

  return (
    <div style={{
      position: "relative",
      background: "#fff",
      borderRadius: 20,
      overflow: "hidden",
      minHeight: "100vh",
    }}>
      <img
        src={BLOB_BG}
        alt=""
        style={{ position: "absolute", left: -177, top: 561, width: 935, height: 628, pointerEvents: "none" }}
      />
      <img
        src={BLOB_TOP}
        alt=""
        style={{ position: "absolute", right: 0, top: -107, width: 223, height: 232, pointerEvents: "none" }}
      />

      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        padding: "22px 11px",
      }}>
        {/* Title */}
        <div style={{ paddingTop: 10, paddingBottom: 10 }}>
          <span style={{ fontFamily: "'Inria Serif', serif", fontWeight: 700, fontSize: 24, color: "#000" }}>
            kindred
          </span>
        </div>

        {/* Visualisation */}
        <div style={{ display: "flex", flexDirection: "column", gap: 17 }}>
          <span style={{ fontFamily: "'Inria Serif', serif", fontWeight: 700, fontSize: 15, color: "#000" }}>
            visualisation
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
            {VIZ_OPTIONS.map((v) => {
              const active = config.mode === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => onConfigChange({ mode: v.id })}
                  style={{
                    width: 68,
                    padding: 5,
                    borderRadius: 10,
                    border: "1px solid #b0e1db",
                    background: active ? "rgba(176,225,219,0.5)" : "rgba(255,255,255,0.9)",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: 12,
                    color: "#000",
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "#f9c4d5", width: "100%" }} />

        {/* Parameters */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontFamily: "'Inria Serif', serif", fontWeight: 700, fontSize: 15, color: "#000" }}>
            parameters
          </span>
          <SliderRow
            label="Motion"
            left="still"
            right="animated"
            value={config.motion}
            onChange={(v) => onConfigChange({ motion: v })}
          />
          <SliderRow
            label="Granularity"
            left="individual"
            right="aggregated"
            value={config.granularity}
            disabled={!granularitySupported}
            onChange={(v) => onConfigChange({ granularity: v })}
          />
          <SliderRow
            label="Refresh"
            left="5s"
            right="10m"
            value={(pace - 5) / 595}
            onChange={(v) => onPaceChange(Math.round(5 + v * 595))}
            displayValue={formatPace(pace)}
          />
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "#f9c4d5", width: "100%" }} />

        {/* My Emotions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          <span style={{ fontFamily: "'Inria Serif', serif", fontWeight: 700, fontSize: 15, color: "#000" }}>
            my emotions
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
            {PLUTCHIK_EMOTIONS.map((emotion) => {
              const active = userEmotions.includes(emotion);
              const { border, activeBg } = EMOTION_COLORS[emotion];
              return (
                <button
                  key={emotion}
                  onClick={() => {
                    const next = active
                      ? userEmotions.filter((e) => e !== emotion)
                      : [...userEmotions, emotion];
                    onUserEmotionsChange(next);
                  }}
                  style={{
                    width: 68,
                    padding: 5,
                    borderRadius: 10,
                    border: `1px solid ${border}`,
                    background: active ? activeBg : "rgba(255,255,255,0.9)",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: 12,
                    color: "#000",
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                >
                  {emotion}
                </button>
              );
            })}
          </div>
        </div>
        {/* Survey button */}
        <a
          href="https://forms.gle/1GQfJb7tiwBNtNLW8"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "block",
            width: "100%",
            padding: "10px 0",
            borderRadius: 10,
            border: "1px solid #b0e1db",
            background: "rgba(176,225,219,0.2)",
            fontFamily: "'Jost', sans-serif",
            fontWeight: 400,
            fontSize: 13,
            color: "#000",
            textAlign: "center",
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          take survey
        </a>
      </div>
    </div>
  );
}

function SliderRow({
  label, left, right, value, onChange, disabled = false, displayValue,
}: {
  label: string;
  left: string;
  right: string;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  displayValue?: string;
}) {
  return (
    <div style={{ opacity: disabled ? 0.4 : 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: 12, color: "#000" }}>{label}</span>
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: 12, color: "#000" }}>{displayValue ?? `${Math.round(value * 100)}%`}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: 12, color: "#858585", minWidth: 54 }}>{left}</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{ flex: 1, accentColor: "#6bb5a8", cursor: disabled ? "not-allowed" : "pointer" }}
        />
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: 12, color: "#858585", minWidth: 67, textAlign: "right" }}>{right}</span>
      </div>
    </div>
  );
}
