# Uma Build Catalog

Local-first catalog for current in-game Umamusume builds. Data stays in the browser through IndexedDB (Dexie); there is no account or hosted backend.

## Setup

Requires Node.js 20+. Run `npm install`, then `npm run dev`.

Checks: `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.

## Data model

Exports use `{ format: "uma-build-catalog", version: 1, exportedAt, builds }`. Each build has a generated `buildId`; `outfitId` is an external reference and may repeat. Imports retain unknown numeric skill IDs and ignore legacy `mood` and `forcedSkillPositions`. A valid build has exactly one blue, pink, and green spark; white base-skill sparks are optional. The editable skill mapping is in `src/lib/catalog.ts`.