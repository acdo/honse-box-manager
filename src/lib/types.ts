export const APTITUDES = ["G", "F", "E", "D", "C", "B", "A", "S"] as const;
export type Aptitude = (typeof APTITUDES)[number];
export const STRATEGIES = ["Nige", "Senko", "Senkou", "Sashi", "Oikomi"] as const;
export type Strategy = string;
export type SparkKind = "blue" | "pink" | "green" | "white";

export interface Spark {
  kind: SparkKind;
  value: string;
  rarity: 1 | 2 | 3;
}

export interface Build {
  buildId: string;
  outfitId: string;
  speed: number;
  stamina: number;
  power: number;
  guts: number;
  wisdom: number;
  strategy: Strategy;
  distanceAptitude: Aptitude;
  surfaceAptitude: Aptitude;
  strategyAptitude: Aptitude;
  skills: string[];
  notes: string;
  sparks: Spark[];
  createdAt: string;
  updatedAt: string;
}

export type BuildInput = Omit<Build, "buildId" | "createdAt" | "updatedAt">;
export interface ExportFile { format: "uma-build-catalog"; version: 1; exportedAt: string; builds: Build[]; }