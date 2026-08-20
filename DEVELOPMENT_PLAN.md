# Uma Build Catalog Development Plan

## Product Goal

Build a local-first web app for managing Umamusume current in-game builds and their inherited sparks. The app supports multiple saved builds for the same outfit.

## Current Scope

- Next.js and TypeScript App Router application
- Browser-local persistence with IndexedDB
- Single-user workflow; no authentication or hosted backend
- Create, edit, and delete build records
- Multiple builds may share the same `outfitId`
- Search by outfit ID and learned skill ID
- Sort by update time, outfit ID, or speed
- Filter by spark category and rarity
- JSON import and export
- Responsive catalog interface
- Local validation for forms and imported data

## Build Data Model

Each record has a generated unique `buildId`. The external `outfitId` is retained as a non-unique identity/reference.

Retained game-build fields:

- `outfitId`
- `speed`
- `stamina`
- `power`
- `guts`
- `wisdom`
- `strategy`
- `distanceAptitude`
- `surfaceAptitude`
- `strategyAptitude`
- `skills`, containing learned skill IDs

App-managed fields:

- `buildId`
- `notes`
- Exactly one blue stat spark
- Exactly one pink aptitude spark
- Exactly one green Uma-specific special-skill spark
- Zero or more white base-skill sparks

All sparks use a rarity from 1 to 3 stars. Aptitude values use `G` through `S`.

The imported `mood` and `forcedSkillPositions` fields are intentionally ignored for now. Unknown learned skill IDs are preserved during import and export.

## Skill Catalog

Skill mappings are maintained locally in `src/lib/catalog.ts`. Each mapping can associate a numeric game ID with a display name and category. Unknown IDs remain visible as unknown skills rather than being discarded.

The app does not scrape GameTora at runtime. Additional skill mappings can be added to the local catalog as needed.

## Completed Work

- [x] Scaffold the Next.js TypeScript application
- [x] Add IndexedDB database access
- [x] Define build and spark types
- [x] Add validation for forms and imported JSON
- [x] Support multiple builds per outfit ID
- [x] Implement catalog search and sorting
- [x] Implement blue, pink, green, and white spark filters
- [x] Implement create, edit, and delete workflows
- [x] Implement versioned JSON import and export
- [x] Preserve unknown learned skill IDs
- [x] Add loading, empty, validation-error, import-error, and delete-confirmation states
- [x] Add project-local agent definitions under `.github/agents/`
- [x] Initialize the Git repository and push the initial project to GitHub

## Next Milestones

### 1. Environment Validation

Install Node.js 20 or newer if it is not already available, then run:

```powershell
npm install
npm test
npm run lint
npm run typecheck
npm run build
```

Fix any issues exposed by the real dependency and build environment.

### 2. Import and Export Verification

Use `Air_Groove.json` as a fixture and verify that:

- All retained stats, strategy, aptitudes, and learned skill IDs are imported
- `mood` and `forcedSkillPositions` do not create app fields
- Unknown skill IDs survive a JSON round trip
- Multiple records with the same `outfitId` can be imported
- Replacement confirmation works before existing local data is overwritten

### 3. Skill Mapping Expansion

Add and verify local mappings for the numeric skill IDs used in real build files. Keep mappings centralized and preserve unknown IDs until a mapping is available.

### 4. Browser Workflow Testing

Run the app and verify:

- Create, edit, and delete behavior
- Persistence after a page reload
- Combined spark filters
- White-spark matching across zero or more sparks
- Search and sorting
- Keyboard accessibility
- Mobile and narrow-screen layout

### 5. Product Refinement

Consider, based on actual use:

- Build labels for distinguishing multiple builds with the same outfit ID
- Grouping or collapsing builds by outfit ID
- More complete skill and outfit catalogs
- Additional export formats only if JSON proves insufficient
- Optional support for retained fields currently ignored, such as mood

## Repository Workflow

The default branch is `main`. Keep changes focused, run the narrowest relevant validation first, then run the full available checks before committing. Do not commit generated directories such as `node_modules`, `.next`, or coverage output.
