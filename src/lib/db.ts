import Dexie, { type EntityTable } from "dexie";
import type { Build } from "./types";

const database = new Dexie("uma-build-catalog") as Dexie & { builds: EntityTable<Build, "buildId"> };
database.version(1).stores({ builds: "buildId, outfitId, updatedAt" });
export const buildDb = database;
export const saveBuild = (build: Build) => database.builds.put(build);
export const deleteBuild = (buildId: string) => database.builds.delete(buildId);
export const loadBuilds = () => database.builds.orderBy("updatedAt").reverse().toArray();