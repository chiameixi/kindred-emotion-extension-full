import type { CollectiveState, DisplayConfig, PageContext } from "../state/types";

/**
 * Visualisation interface — every visualisation must implement this.
 *
 * Lifecycle: mount → update (many times) → unmount
 *
 *   mount()   — called once when the viz is selected. Build DOM/SVG inside
 *               the provided container. Set up animation loops here.
 *
 *   update()  — called on every state or config change. Update visuals to
 *               reflect new CollectiveState and DisplayConfig.
 *               Never read raw participant data — only CollectiveState.
 *
 *   unmount() — called when switching away. Cancel animation frames, remove
 *               listeners, and clean up any DOM nodes you created.
 *
 * To add a new visualisation:
 *  1. Create src/visualizations/myViz.tsx implementing this interface
 *  2. Export the class from this file
 *  3. Add it to VIZ_MAP in src/content/OverlayHost.tsx
 *  4. Add its id to the VisualizationMode union in src/state/types.ts
 *  5. Add a button to VIZ_OPTIONS in src/sidepanel/Controls.tsx
 */
export interface VisualizationMode {
  id: string;
  name: string;
  mount(container: HTMLElement, config: DisplayConfig): void;
  update(state: CollectiveState, config: DisplayConfig, context?: PageContext): void;
  unmount(): void;
}

export { WeatherViz }        from "./weather";
export { PulseViz }          from "./pulse";
export { PlantViz }          from "./plant";
export { TaskNativeCodeViz } from "./taskNativeCode";
export { PlutchikWheelViz }  from "./plutchikWheel";
export { ParticipantsViz }   from "./participants";
export { BstViz }            from "./bst";
export { EmojiViz }          from "./emoji";
