import type { SessionData } from "../state/types";
import { adaptRaw } from "../state/adapter";
import staticData from "./sample-session.json";

/**
 * Local file data sources — no network required.
 *
 * loadStaticSession() loads the bundled sample JSON (src/data/sample-session.json).
 *   Edit that file to change what "Static JSON" mode shows.
 *
 * parseManualInput() validates and parses a raw JSON string typed by the user
 *   in the side panel. It throws on invalid JSON or out-of-range values so the
 *   UI can display an error.
 */

/** Returns the bundled static session, validated through the adapter */
export function loadStaticSession(): SessionData {
  return adaptRaw(staticData);
}

/**
 * Parse a JSON string pasted by the user into the side panel.
 * Expected shape: { participants: [{id, state: {valence, arousal}}], updatedAt }
 * Throws a descriptive Error if the input is invalid.
 */
export function parseManualInput(jsonString: string): SessionData {
  // JSON.parse throws SyntaxError if the string is malformed — let it bubble up
  const raw = JSON.parse(jsonString);
  // adaptRaw validates ranges and normalises the structure
  return adaptRaw(raw);
}
