import type { SparkKind } from "./types";

export interface CatalogEntry { id: string; name: string; kind: SparkKind; }
// Keep this list intentionally local and editable as IDs are confirmed.
export const SKILL_CATALOG: CatalogEntry[] = [
  { id: "1001", name: "Corner Adept", kind: "white" },
  { id: "1002", name: "Straightaway Energy", kind: "white" },
  { id: "1003", name: "Concentration", kind: "white" },
  { id: "1004", name: "Speed Star", kind: "white" },
  { id: "1005", name: "Good Position", kind: "white" },
];

export const STAT_OPTIONS = ["speed", "stamina", "power", "guts", "wisdom"] as const;
export const APTITUDE_OPTIONS = ["distance", "surface", "strategy"] as const;
export const GREEN_OPTIONS = ["Unique skill", "Uma skill"];
export const catalogName = (id: string) => SKILL_CATALOG.find((entry) => entry.id === id)?.name ?? `Unknown skill #${id}`;