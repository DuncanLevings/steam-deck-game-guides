// Compiled content format: what scripts/build-content.ts writes to app/public/content
// and what the app reads at runtime. Shared by build scripts and app.

export const STEP_KINDS = ['story', 'prep', 'grind', 'collect', 'boss', 'recruit', 'unlock', 'achievement', 'info', 'choice'] as const;
export const PRIORITIES = ['required', 'recommended', 'optional'] as const;
export const COMPAT = ['unknown', 'great', 'good', 'playable', 'poor', 'broken'] as const;
export const DEATH_RISK = ['low', 'medium', 'high'] as const;

export type StepKind = (typeof STEP_KINDS)[number];
export type Priority = (typeof PRIORITIES)[number];
export type Compat = (typeof COMPAT)[number];
export type DeathRisk = (typeof DEATH_RISK)[number];

export interface ModDef {
  id: string;
  name: string;
  /** Other names the content uses for this mod (e.g. an abbreviation); the validator checks they only appear under the mod. */
  aliases?: string[];
  version?: string;
  url?: string;
  summary?: string;
  changes?: string[];
  conflictsWith?: string[];
  /** Ticked in advance when the game first asks which mods are active. */
  defaultOn?: boolean;
  requires?: string[];
  /** Steam Deck, the target device. */
  deviceCompat?: Compat;
  achievements?: string;
}

/** One version of a game that has several guides (vanilla, ROM hacks). Packs sharing `of`
 *  show as a single library tile that opens a version picker. */
export interface VariantRef {
  of: string;      // group id, kebab-case, shared by every version
  ofTitle: string; // the group tile's title, identical across versions
  label: string;   // this version's name in the picker
  summary?: string;
  order?: number;  // picker order (lower first), then by label
}

export interface ThemeRef {
  family: string;
  accent?: string;
}

export interface DbField {
  key: string;
  label: string;
  kind: 'text' | 'number' | 'enum' | 'bool' | 'ref' | 'list';
  ref?: string;
}

export interface DbDef {
  id: string;
  title: string;
  file: string;
  summaryFields?: string[];
  searchFields?: string[];
  /** Entries can be ticked off (quests to finish, items to record); ticks are per game. */
  checklist?: boolean;
  fields: DbField[];
}

/** Lightweight per-step metadata kept in the manifest (for progress, skip propagation, Next). */
export interface StepMeta {
  id: string;
  phase: string;
  title: string;
  kind: StepKind;
  priority: Priority;
  est?: string;
  missable?: string;
  grants?: string;
  ifSkipped?: string;
  affects?: string[];
  requires?: string[];
  learn?: string[];
  achievement?: string[];
  collects?: string[];
  verify?: string;
  /** Show `verify` only under this condition (same syntax as `when`), for a doubt that applies to one mod setup. */
  verifyWhen?: string;
  when?: string;
  risk?: string;
  deprecated?: string;
  /** When in the area's play this step happens ("Turns 1–5"), shown under the title. */
  at?: string;
  /** kind=choice: the choice it decides; picks are keyed "<choice>@<pass>" for per-pass choices. */
  choice?: string;
  /** A step a build inserts: the build, and its anchor (a step or phase id). phase is where it lands. */
  build?: string;
  after?: string;
  before?: string;
}

export interface PhaseMeta {
  id: string;
  title: string;
  spoilerTitle: string;
  summary?: string;
  est?: string;
  recommendedLevel?: string;
  deathRisk?: DeathRisk;
  when?: string;
  /** Copies of a repeated phase: the pass this copy belongs to, and the phase file it came from. */
  pass?: string;
  base?: string;
  /** Step that must be done (or skipped) before this phase opens, even if earlier phases aren't finished. */
  opensAfter?: string;
  steps: string[];
}

export interface HandbookMeta {
  id: string;
  title: string;
  summary?: string;
  firstSeen?: string;
  when?: string;
}

export interface CoverageItem {
  id: string;
  name: string;
  desc?: string;
  group?: string;
  steps?: string[];
  excluded?: string;
  when?: string;
  /** Games with characters: "account" = done once any character completes one of its steps; default "character". */
  scope?: 'account' | 'character';
}

/** A matchup lookup: which attacking type beats which defending type, and by how much. */
export interface MatchupChart {
  id: string;
  title: string;
  /** In listed order. color (#rrggbb) tints the type's chip. */
  types: { id: string; name: string; color?: string }[];
  /** chart[attacker][defender] = multiplier; pairs left out are ×1. */
  chart: Record<string, Record<string, number>>;
  /** How many types a defender can combine (2 for Pokémon). Default 1. */
  maxDefenders?: number;
}

/** One run of the campaign at one difficulty (e.g. Normal, Elite, Ultimate). */
export interface PassDef { id: string; label: string }

/** A per-character toggle, used as opt:<id> in when. */
export interface OptionDef { id: string; label: string }

/** An exclusive decision. Option ids are unique across the pack, so pick:<option> is unambiguous. */
export interface ChoiceDef {
  id: string;
  label: string;
  per: 'pass' | 'character';
  options: OptionDef[];
}

/** A build file (builds/<id>.md), structured parts. Its inserted steps are in the manifest's steps; their HTML is in builds/<id>.json. */
export interface BuildMeta {
  id: string;
  title: string;
  summary?: string;
  masteries?: string[];
  sources: { title: string; url: string; patch?: string }[];
  online?: string;
  /** Phases moved together: they run back to back from where the first of them sits by default. */
  order: string[];
  /** "<choice>@<pass>" or "<choice>" → option id, used until the player picks. */
  picks: Record<string, string>;
  /** Shared steps this build doesn't need, shown as suggested skips. */
  skip: { step: string; why: string }[];
  /** Inserted steps, in file order. */
  steps: string[];
  /** Parts of the build with their own plan, in order. from: free text ("level 90") or "goal:<goal-id>". */
  stages: { id: string; title: string; from: string }[];
  /** Level bands, in order; ticked like steps (their ids live in the character's steps). HTML in builds/<id>.json.
   *  after: the step or phase the checkpoint row follows on the route. */
  brackets: { id: string; stage: string; levels: string; after?: string }[];
  goals: BuildGoal[];
  gear: { slot: string; tiers: { stage: string; item: string; via?: string; fallback?: string }[] }[];
  /** Loot watch: what to look for and equip over a stretch of the route, phase `from` to phase `to` (inclusive),
   *  in route order without overlaps. HTML in builds/<id>.json. */
  loot: { id: string; from: string; to: string }[];
  /** How to play the build: one block for every stage (no stage) first, then at most one per stage, in stage order.
   *  HTML in builds/<id>.json. */
  play: { id: string; stage?: string }[];
  /** What the build says about a shared step, shown inside it. At most one per step. HTML in builds/<id>.json. */
  notes: { id: string; step: string }[];
  /** Shared steps that give the build something, derived from the gear plan's via links and the loot blocks'
   *  "Equip if found" links. item is inline HTML. */
  uses: BuildUse[];
  /** Changes to the pack's power order (games with tracks): lines to drop, and lines to move before another. */
  power?: { drop?: string[]; before?: Record<string, string> };
}

export interface BuildUse { step: string; item: string; slot?: string }

/** Something that builds up beside the route. target, unlocks and gear text are inline HTML. */
export interface BuildGoal {
  id: string;
  kind: 'rep' | 'item' | 'currency' | 'other';
  target: string;
  /** Phase or step id: the goal is overdue once the route passes it unticked. */
  by?: string;
  unlocks?: string;
  /** Build steps that work towards it. */
  steps?: string[];
}

export interface CompiledBuild { id: string; blocks: PhaseBlock[]; brackets: { id: string; html: string }[]; loot: { id: string; html: string }[]; play: { id: string; html: string }[]; notes: { id: string; html: string }[] }

/** keep.json: an item worth stashing for future builds. item, why and source are inline HTML. */
export interface KeepItem {
  id: string;
  item: string;
  why: string;
  /** Step or phase id: the first place on the route it can be had. */
  where: string;
  /** How it's had there ("Rare drop from the warden"). */
  source?: string;
  group?: string;
  when?: string;
}

/** A goal beside the story path (tracks/<id>.md): steps the player can start, pause and resume in any order.
 *  The steps stay in their phases; a step is in at most one track. */
export interface TrackMeta {
  id: string;
  title: string;
  spoilerTitle: string;
  /** Story step that opens it, and a spoiler-safe text for it ("Opens with …"). */
  opensAfter: string;
  opens: string;
  /** The step after which the goal is good enough for now, and what that means (inline HTML). */
  enoughAt?: string;
  enough?: string;
  introHtml: string;
  steps: string[];
}

/** One upgrade in the recommended power order. title, why and until are inline HTML. Done when all its steps are settled. */
export interface PowerLine { id: string; title: string; why: string; until: string; steps: string[] }

/** A "What now?" suggestion: the next upgrade, the next story step, or a written one (inline HTML) shown from the
 *  step that opens it to the one that ends it. step: where it leads. */
export type NowLine = { use: 'power' | 'story' } | { title: string; text: string; opens: string; until?: string; step?: string };

export interface TracksConfig {
  list: TrackMeta[];
  power: { title: string; lines: PowerLine[] }[];
  powerIntro?: string;
  now: { title: string; lines: NowLine[] }[];
  nowNotes?: string;
}

/** Per-character play. Account-scope coverage comes with the last rollout part. */
export interface CharactersConfig {
  passes?: PassDef[];
  options?: OptionDef[];
  choices?: ChoiceDef[];
  builds?: BuildMeta[];
}

export interface GameManifest {
  schemaVersion: 1;
  id: string;
  title: string;
  series: string;
  platform: string;
  edition: string;
  status: 'draft' | 'in-progress' | 'complete';
  demo?: boolean;
  writtenThrough: string | null;
  goal: string;
  /** Steam Deck, the target device. */
  device?: DeviceCompat;
  difficulty?: { setting?: string; notes?: string };
  permadeath?: { enabled: boolean; policy?: string; rewind?: string };
  theme: ThemeRef;
  variant?: VariantRef;
  /** Library card art: served path of a file in the pack's media/ folder (game.json gives "media/<file>"). */
  cover?: string;
  mods: ModDef[];
  glossary: Record<string, string>;
  databases: DbDef[];
  /** Several characters per game, each with its own progress (content-schema.md → Characters, passes and builds). */
  characters?: CharactersConfig;
  /** Interactive matchup lookups (e.g. a type chart), placed in content with ::matchup{id=…}. */
  matchups?: MatchupChart[];
  /** Items worth keeping for future builds (keep.json); games with characters only. */
  keep?: KeepItem[];
  /** Goals beside the story path, the power order and "What now?" (content-schema.md → Tracks). Absent: one ordered route. */
  tracks?: TracksConfig;
  phases: PhaseMeta[];
  handbook: HandbookMeta[];
  steps: Record<string, StepMeta>;
  coverage: { achievements: CoverageItem[]; collectibles: CoverageItem[] };
  media: string[];
  builtAt: string;
}

/** An area (one map, town or dungeon) groups the steps that follow it, up to the next area. */
export interface AreaBlock {
  type: 'area';
  id: string;
  title: string;
  /** What ends play in this area ("Ephraim seizes"); heads the "Before …" list. */
  ends?: string;
}

export type PhaseBlock =
  | { type: 'html'; html: string }
  | { type: 'step'; id: string; titleHtml: string; html: string }
  | AreaBlock;

export interface CompiledPhase {
  id: string;
  introHtml: string;
  blocks: PhaseBlock[];
}

export interface CompiledHandbook {
  id: string;
  html: string;
  headings: { id: string; text: string }[];
}

export interface DbEntry {
  id: string;
  name: string;
  firstSeen?: string;
  when?: string;
  tags?: string[];
  notes?: string;
  variants?: Record<string, Record<string, unknown>>;
  [key: string]: unknown;
}

export interface CompiledDb {
  id: string;
  entries: DbEntry[];
}

export interface SearchDoc {
  type: 'step' | 'hb' | 'db';
  id: string; // step id | topic id | "<db>/<entry>"
  title: string;
  text: string;
  context: string; // phase title / "Handbook" / db title
  gate?: string; // phase id that must be reached
  gateWhen?: Record<string, string | undefined>; // per-mod gate overrides from db entry variants
  when?: string;
}

export interface LibraryEntry {
  id: string;
  title: string;
  series: string;
  platform: string;
  status: GameManifest['status'];
  demo?: boolean;
  theme: ThemeRef;
  variant?: VariantRef;
  cover?: string;
}

export interface Library {
  builtAt: string;
  games: LibraryEntry[];
}

export interface ThemeFamily {
  name: string;
  accent: string;
  accentAlt: string;
  surface: string;
  surfaceAlt: string;
  headingFont?: string;
  radius?: 'sharp' | 'soft';
  ornament?: string; // inline SVG, < 4 KB
  libraryTile?: string; // CSS gradient
}

/** How a game runs on the target device (Steam Deck): `GameManifest.device`. */
export interface DeviceCompat { runsVia?: string; compat?: Compat; notes?: string; verified?: boolean }
