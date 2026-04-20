# kindred 

A Chrome extension that visualises **collective emotional state during deep work** using ambient, low-distraction overlays.

prototype meant to act as a sandbox for exploring visualisations - no backend

---

## Quick start

```bash
npm install
npm run build
```

1. Open `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** → select the `dist/` folder
4. Navigate to any `http://` or `https://` page (or refresh an existing page)
5. The widget appears in the bottom-right corner immediately
6. Click the kindred icon in the toolbar to open the side panel controls

**Dev mode (auto-rebuild on save):**
```bash
npm run dev
```
After each rebuild, click the refresh icon on the extension card in `chrome://extensions`, then reload your test tab.

---

## Architecture

```
data source → adapter → aggregator → store → broadcast → content script → visualisation
```

### Pipeline

| File | Role |
|---|---|
| `src/data/` | Raw data sources (static JSON, mock generator, manual input) |
| `src/state/adapter.ts` | Validates and normalises raw input into `SessionData` |
| `src/state/aggregate.ts` | Computes `CollectiveState` from `SessionData` |
| `src/state/store.ts` | Zustand store — single source of truth in the side panel |
| `src/sidepanel/index.tsx` | Broadcasts state to the active tab on every change |
| `src/content/index.tsx` | Receives messages, passes to `OverlayHost` |
| `src/content/OverlayHost.tsx` | Manages the widget DOM (Shadow DOM) + viz lifecycle |
| `src/visualizations/` | Four interchangeable visualisation modes |

### Context separation

- **Side panel** — owns state, runs data sources, broadcasts updates
- **Content script** — pure renderer; holds no state of its own
- **Background** — minimal; opens the side panel on action click

---

## Data model

```ts
// What comes in from any data source
type SessionData = {
  participants: { id: string; state: { valence: number; arousal: number } }[];
  updatedAt: string;
};

// What visualisations see — never raw participant data
type CollectiveState = {
  avgValence: number;   // [-1, 1]
  avgArousal: number;   // [0, 1]
  variance: number;     // [0, 1]  spread between participants
  solidarity: number;   // [0, 1]  inverse of variance
  activeCount: number;
};
```

---

## Visualisations

Each visualisation implements a simple interface:

```ts
interface VisualizationMode {
  mount(container: HTMLElement, config: DisplayConfig): void;
  update(state: CollectiveState, config: DisplayConfig, context?: PageContext): void;
  unmount(): void;
}
```

| Mode | File | What it shows |
|---|---|---|
| Weather | `src/visualizations/weather.tsx` | Sky scene — sun height, cloud cover, rain |
| Pulse | `src/visualizations/pulse.tsx` | Concentric ripple rings |
| Plant | `src/visualizations/plant.tsx` | Growing plant — stem height, leaf colour |
| Code Native | `src/visualizations/taskNativeCode.tsx` | Editor-style left rail + status bar |

### Signal → visual mappings (per visualisation)

**Weather**
- `avgValence` → sky colour warmth + sun height
- `avgArousal` → cloud drift speed
- `variance` → cloud density; rain appears when variance is high and valence is negative

**Pulse**
- `avgArousal` → ring expansion speed
- `avgValence` → colour hue (blue = negative, warm = positive)
- `solidarity` → max ring radius + opacity
- `variance` → per-ring stroke-width wobble

**Plant**
- `solidarity` → stem height
- `avgValence` → leaf + bud colour; negative = droop
- `avgArousal` → sway speed
- `variance` → leaf spread

**Code Native**
- `avgValence` → rail colour hue
- `avgArousal` → pulse speed
- `solidarity` → rail opacity
- `variance` → flicker noise

---

## Display controls

| Control | Effect |
|---|---|
| Visualisation | Switches viz mode instantly, no page reload |
| Abstraction slider | Passed to each viz — interpretation is per-viz |
| Motion slider | Scales animation speed globally across all vizs |
| Placement | Corner (bottom-right), Edge (right flush), Overlay (centred) |
| Task-native toggle | Hint to vizs to blend into the host page |
| Data source | Static / Live Mock / Manual JSON paste |
| Scenario (mock) | Jump to calm / tension / recovery / divergence |

---

## How to make common edits

### Change what a visualisation looks like

Open the relevant file in `src/visualizations/`. Each file has a comment at the top listing the signal → visual mappings and how to adjust them.

### Add a new visualisation

1. Create `src/visualizations/myViz.tsx` implementing `VisualizationMode`
2. Export it from `src/visualizations/index.ts`
3. Add it to `VIZ_MAP` in `src/content/OverlayHost.tsx`
4. Add its ID to the `VisualizationMode` union in `src/state/types.ts`
5. Add a button in the `VIZ_OPTIONS` array in `src/sidepanel/Controls.tsx`

### Add a new experiment control (slider/toggle)

1. Add the field to `DisplayConfig` in `src/state/types.ts`
2. Add the control to `Controls.tsx` (use `SliderRow` or `ToggleRow`)
3. Wire it up in `src/sidepanel/index.tsx` (pass from store to Controls)
4. Use the value in the relevant visualisation's `update()` method

### Add a new mock scenario

Open `src/data/mockGenerator.ts`. Add a new `Scenario` object to the `SCENARIOS` array — it will automatically appear in the side panel.

### Change the static sample data

Edit `src/data/sample-session.json`. Valid valence range: `[-1, 1]`, arousal: `[0, 1]`.

### Add a new aggregate signal

1. Add the field to `CollectiveState` in `src/state/types.ts`
2. Compute it in `src/state/aggregate.ts`
3. Use it in any visualisation's `update()` method

### Connect a real backend (future)

1. Fetch data from your API
2. Call `adaptRaw()` from `src/state/adapter.ts` on the response
3. Pass the result to `store.setSession()`

No other part of the pipeline needs to change.

---

## Project structure

```
src/
  background/
    index.ts              — service worker (opens side panel on click)
  content/
    index.tsx             — content script entry; mounts overlay on load
    OverlayHost.tsx       — shadow DOM widget + viz lifecycle manager
  sidepanel/
    index.html            — HTML entry for the side panel
    index.tsx             — App root; data pipeline + broadcast logic
    Controls.tsx          — Side panel UI (pure presentational)
  data/
    sample-session.json   — bundled static session data
    localFileSource.ts    — static + manual data loaders
    mockGenerator.ts      — dynamic mock data (4 scenarios)
  state/
    types.ts              — all shared TypeScript types
    adapter.ts            — validates + normalises raw input
    aggregate.ts          — SessionData → CollectiveState
    store.ts              — Zustand store
  visualizations/
    index.ts              — VisualizationMode interface + exports
    weather.tsx
    pulse.tsx
    plant.tsx
    taskNativeCode.tsx
  utils/
    pageContext.ts         — URL-based page type detection
manifest.json
vite.config.ts
```
Developed with the assistance of Claude Code# kindred-emotion-extension-full
