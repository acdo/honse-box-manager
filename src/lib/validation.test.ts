import { describe, expect, it } from "vitest";
import { matchesFilters } from "./filters";
import { validateImport } from "./validation";
import type { Build } from "./types";

const build = (skills = ["9999"], white: boolean): Build => ({ buildId: "b1", outfitId: "TK-01", speed: 1200, stamina: 800, power: 900, guts: 400, wisdom: 1100, strategy: "Senkou", distanceAptitude: "A", surfaceAptitude: "A", strategyAptitude: "A", skills, notes: "", sparks: [{ kind: "blue", value: "speed", rarity: 3 }, { kind: "pink", value: "distance", rarity: 2 }, { kind: "green", value: "Unique skill", rarity: 1 }, ...(white ? [{ kind: "white" as const, value: "1001", rarity: 2 as const }] : [])], createdAt: "2025-01-01", updatedAt: "2025-01-02" });

describe("build data", () => {
  it("accepts zero white sparks and ignores legacy fields", () => {
    const result = validateImport({ format: "uma-build-catalog", version: 1, exportedAt: "", builds: [{ ...build([], false), mood: "good", forcedSkillPositions: [1] }] });
    expect(result.builds[0].sparks).toHaveLength(3);
    expect(result.builds[0].skills).toEqual([]);
  });

  it("requires exactly one blue, pink, and green spark", () => {
    expect(() => validateImport({ format: "uma-build-catalog", version: 1, builds: [{ ...build([], false), sparks: build([], false).sparks.filter((spark) => spark.kind !== "pink") }] })).toThrow(/exactly one blue/);
  });

  it("combines outfit/skill search with spark filters", () => {
    expect(matchesFilters(build(["9999"], true), { query: "9999", sort: "updated", spark: { blue: { value: "speed", rarity: 3 }, white: { value: "1001" } } })).toBe(true);
    expect(matchesFilters(build(["9999"], false), { query: "TK-01", sort: "updated", spark: { white: { value: "1001" } } })).toBe(false);
  });
});