import type { Build, SparkKind } from "./types";

export interface Filters { query: string; sort: "updated" | "outfit" | "speed"; spark: Partial<Record<SparkKind, { value: string; rarity?: number }>>; }
export const matchesFilters = (build: Build, filters: Filters) => {
  const query = filters.query.trim().toLowerCase();
  const queryMatch = !query || [build.outfitId, ...build.skills].some((value) => value.toLowerCase().includes(query));
  if (!queryMatch) return false;
  return (Object.entries(filters.spark) as [SparkKind, { value: string; rarity?: number }][]).every(([kind, selected]) => build.sparks.some((spark) => spark.kind === kind && spark.value === selected.value && (!selected.rarity || spark.rarity === selected.rarity)));
};