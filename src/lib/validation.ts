import { APTITUDES } from "./types";
import type { Build, BuildInput, ExportFile, Spark } from "./types";

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const isRarity = (value: unknown): value is 1 | 2 | 3 => value === 1 || value === 2 || value === 3;
export function validateBuild(value: unknown): BuildInput {
  if (!isObject(value)) throw new Error("Each build must be an object.");
  const aptitudeFields = ["distanceAptitude", "surfaceAptitude", "strategyAptitude"] as const;
  for (const field of aptitudeFields) if (!APTITUDES.includes(value[field] as never)) throw new Error(`${field} must be an aptitude from G to S.`);
  if (typeof value.outfitId !== "string" || !value.outfitId.trim()) throw new Error("outfitId is required.");
  for (const stat of ["speed", "stamina", "power", "guts", "wisdom"]) if (typeof value[stat] !== "number" || value[stat] < 0) throw new Error(`${stat} must be a non-negative number.`);
  if (typeof value.strategy !== "string" || !Array.isArray(value.skills) || value.skills.some((id) => typeof id !== "string")) throw new Error("Strategy and skill IDs are required.");
  if (!Array.isArray(value.sparks)) throw new Error("Sparks must be an array.");
  const sparks = value.sparks as unknown[];
  if (sparks.filter((spark) => isObject(spark) && spark.kind === "blue").length !== 1 || sparks.filter((spark) => isObject(spark) && spark.kind === "pink").length !== 1 || sparks.filter((spark) => isObject(spark) && spark.kind === "green").length !== 1) throw new Error("A build needs exactly one blue, pink, and green spark.");
  if (sparks.some((spark) => !isObject(spark) || !["blue", "pink", "green", "white"].includes(String(spark.kind)) || typeof spark.value !== "string" || !isRarity(spark.rarity))) throw new Error("Every spark needs a valid type, value, and 1-3 star rarity.");
  return { outfitId: value.outfitId.trim(), speed: value.speed as number, stamina: value.stamina as number, power: value.power as number, guts: value.guts as number, wisdom: value.wisdom as number, strategy: value.strategy, distanceAptitude: value.distanceAptitude as BuildInput["distanceAptitude"], surfaceAptitude: value.surfaceAptitude as BuildInput["surfaceAptitude"], strategyAptitude: value.strategyAptitude as BuildInput["strategyAptitude"], skills: value.skills as string[], notes: typeof value.notes === "string" ? value.notes : "", sparks: sparks as Spark[] };
}
export function validateImport(value: unknown): ExportFile {
  if (!isObject(value) || value.format !== "uma-build-catalog" || value.version !== 1 || !Array.isArray(value.builds)) throw new Error("This is not a supported Uma Build Catalog export.");
  const builds = value.builds.map((raw) => { const input = validateBuild(raw); const record = raw as Partial<Build>; return { ...input, buildId: typeof record.buildId === "string" ? record.buildId : crypto.randomUUID(), createdAt: typeof record.createdAt === "string" ? record.createdAt : new Date().toISOString(), updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : new Date().toISOString() }; });
  return { format: "uma-build-catalog", version: 1, exportedAt: new Date().toISOString(), builds };
}