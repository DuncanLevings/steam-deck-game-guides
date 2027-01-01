// Content loading (with in-memory cache) and derived game logic.
import { useEffect, useState } from 'preact/hooks';
import type {
  CoverageItem, Library, GameManifest, CompiledPhase, CompiledHandbook, CompiledDb, CompiledBuild, SearchDoc, StepMeta, PhaseMeta, DbEntry,
  AreaBlock, PhaseBlock, TrackMeta,
} from '../content-types';
import { evalWhen } from './when';
import type { GameProgress } from './store';
import { hasStory, orderedTrackSteps, trackOf } from './tracks';

const cache = new Map<string, Promise<unknown>>();

function load<T>(path: string): Promise<T> {
  let p = cache.get(path) as Promise<T> | undefined;
  if (!p) {
    p = fetch(`content/${path}`).then((r) => {
      if (!r.ok) throw new Error(`${r.status} loading ${path}`);
      return r.json() as Promise<T>;
    });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return p;
}

export const loadLibrary = () => load<Library>('library.json');
export const loadManifest = (g: string) => load<GameManifest>(`${g}/manifest.json`);
export const loadPhase = (g: string, p: string) => load<CompiledPhase>(`${g}/phases/${p}.json`);
export const loadBuild = (g: string, b: string) => load<CompiledBuild>(`${g}/builds/${b}.json`);
export const loadHandbook = (g: string, t: string) => load<CompiledHandbook>(`${g}/handbook/${t}.json`);
export const loadDb = (g: string, d: string) => load<CompiledDb>(`${g}/data/${d}.json`);
export const loadSearch = (g: string) => load<{ docs: SearchDoc[]; index: unknown }>(`${g}/search.json`);

export interface Async<T> { data?: T; error?: Error; loading: boolean }

export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]): Async<T> {
  const [state, setState] = useState<Async<T>>({ loading: true });
  useEffect(() => {
    let alive = true;
    setState((s) => ({ data: s.data, loading: true }));
    fn().then(
      (data) => alive && setState({ data, loading: false }),
      (error: Error) => alive && setState({ error, loading: false }),
    );
    return () => { alive = false; };
  }, deps);
  return state;
}

// ---------- derived logic

export function phaseIndex(m: GameManifest, phaseId: string): number {
  return m.phases.findIndex((p) => p.id === phaseId);
}

export function phaseVisible(p: PhaseMeta, mods: string[]): boolean {
  return evalWhen(p.when, mods);
}

/** The step's `verify` note, if it applies under the active mods. */
export function activeVerify(s: StepMeta, mods: readonly string[]): string | undefined {
  return s.verify && evalWhen(s.verifyWhen, mods) ? s.verify : undefined;
}

export function stepVisible(m: GameManifest, s: StepMeta, mods: string[]): boolean {
  if (s.deprecated) return false;
  const phase = m.phases.find((p) => p.id === s.phase);
  return evalWhen(s.when, mods) && (!phase || evalWhen(phase.when, mods));
}

export function visibleSteps(m: GameManifest, p: PhaseMeta, mods: string[]): StepMeta[] {
  if (!phaseVisible(p, mods)) return [];
  return p.steps.map((id) => m.steps[id]).filter((s) => stepVisible(m, s, mods));
}

/** The phase's steps on the story path: all of them, unless the game has tracks (lib/tracks.ts). */
export function storySteps(m: GameManifest, p: PhaseMeta, mods: string[]): StepMeta[] {
  return visibleSteps(m, p, mods).filter((s) => !trackOf(m, s.id));
}

/** Highest phase index the player has reached (via explicit reveal or any step status).
 *  Only the story path counts: a goal's steps sit in late phases, and ticking one must not open the story up to it. */
export function maxReachedIndex(m: GameManifest, prog: GameProgress): number {
  let max = 0;
  m.phases.forEach((p, i) => {
    if (hasStory(m, p) && (prog.reachedPhases.includes(p.id) || p.steps.some((s) => prog.steps[s] && !trackOf(m, s)))) max = i;
  });
  return max;
}

/** A phase is open (full title/content shown) if reached, the next one on the story path, or its opensAfter step is
 *  settled. A phase that holds only goal steps is open once one of them is. */
export function phaseOpen(m: GameManifest, prog: GameProgress, phaseId: string): boolean {
  const phase = m.phases.find((p) => p.id === phaseId);
  if (!phase) return true;
  if (!hasStory(m, phase)) return phase.steps.some((id) => stepOpen(m, prog, m.steps[id]));
  const max = maxReachedIndex(m, prog);
  const next = m.phases.findIndex((p, i) => i > max && hasStory(m, p));
  if (phaseIndex(m, phaseId) <= Math.max(max, next)) return true;
  return !!phase.opensAfter && isSettled(prog, phase.opensAfter);
}

/** A goal opens when its story step is settled, or early if the player started it or ticked one of its steps. */
export function trackOpen(m: GameManifest, prog: GameProgress, t: TrackMeta): boolean {
  return isSettled(prog, t.opensAfter) || !!prog.tracks[t.id] || t.steps.some((id) => prog.steps[id]);
}

/** Whether a step may be shown. A goal's step waits for its goal and for the story steps it requires, then for the
 *  story to reach its phase (or, in a phase with no story steps, for the phase's opensAfter). */
export function stepOpen(m: GameManifest, prog: GameProgress, s: StepMeta): boolean {
  const t = trackOf(m, s.id);
  if (!t) return phaseOpen(m, prog, s.phase);
  if (prog.steps[s.id]) return true;
  const phase = m.phases.find((p) => p.id === s.phase);
  if (!phase || !trackOpen(m, prog, t)) return false;
  if (s.requires?.some((id) => !trackOf(m, id) && !isSettled(prog, id))) return false;
  return hasStory(m, phase) ? phaseIndex(m, phase.id) <= maxReachedIndex(m, prog) : !phase.opensAfter || isSettled(prog, phase.opensAfter);
}

/** A track's steps for this character, in playing order. Steps the story hasn't reached yet are left out with openOnly. */
export function trackSteps(m: GameManifest, prog: GameProgress, t: TrackMeta, openOnly = false): StepMeta[] {
  return orderedTrackSteps(m, t, (id) => trackOf(m, id)?.id).map((id) => m.steps[id])
    .filter((s) => stepVisible(m, s, prog.terms) && (!openOnly || stepOpen(m, prog, s)));
}

/** The first open step of a goal the player hasn't handled. */
export function nextInTrack(m: GameManifest, prog: GameProgress, t: TrackMeta): StepMeta | undefined {
  return trackSteps(m, prog, t, true).find((s) => !prog.steps[s.id]);
}

/** Started or paused by the player; a goal with ticks but no record counts as started. */
export function trackStatus(prog: GameProgress, t: TrackMeta): 'active' | 'paused' | undefined {
  return prog.tracks[t.id]?.status ?? (t.steps.some((id) => prog.steps[id]) ? 'active' : undefined);
}

/** A phase's time: its own estimate, or the sum of its story steps when goals hold some of its steps. */
export function phaseMinutes(m: GameManifest, prog: GameProgress, p: PhaseMeta): number {
  const split = p.steps.some((id) => trackOf(m, id));
  return split ? storySteps(m, p, prog.terms).reduce((n, s) => n + parseEst(s.est), 0) : parseEst(p.est);
}

/** What Next opens: the goal the player was last in, else the story, else any other started goal. */
export function resumeStep(m: GameManifest, prog: GameProgress): StepMeta | undefined {
  const active = (m.tracks?.list ?? []).filter((t) => trackStatus(prog, t) === 'active');
  const last = active.find((t) => t.id === prog.scope);
  const inLast = last && nextInTrack(m, prog, last);
  if (inLast) return inLast;
  const story = nextStep(m, prog);
  if (story) return story;
  for (const t of active) { const s = nextInTrack(m, prog, t); if (s) return s; }
  return undefined;
}

/** firstSeen gating for handbook topics, db entries and search docs. */
export function gateOpen(m: GameManifest, prog: GameProgress, firstSeen?: string): boolean {
  if (!firstSeen) return true;
  const i = phaseIndex(m, firstSeen);
  return i < 0 || i <= maxReachedIndex(m, prog) || (!hasStory(m, m.phases[i]) && phaseOpen(m, prog, firstSeen));
}

/** Done or skipped. A step saved for later is passed over by the route but isn't settled. */
export function isSettled(prog: GameProgress, stepId: string): boolean {
  const st = prog.steps[stepId]?.status;
  return st === 'done' || st === 'skipped';
}

/** The first step on the story path the player hasn't handled. */
export function nextStep(m: GameManifest, prog: GameProgress): StepMeta | undefined {
  for (const p of m.phases) {
    for (const s of storySteps(m, p, prog.terms)) if (!prog.steps[s.id]) return s;
  }
  return undefined;
}

/** A phase's progress on the story path. */
export function phaseStats(m: GameManifest, prog: GameProgress, p: PhaseMeta) {
  return stepStats(prog, storySteps(m, p, prog.terms));
}

export function stepStats(prog: GameProgress, steps: StepMeta[]) {
  let done = 0, skipped = 0, later = 0, openMissables = 0;
  for (const s of steps) {
    const st = prog.steps[s.id]?.status;
    if (st === 'done') done++;
    else if (st === 'skipped') skipped++;
    else {
      if (st === 'later') later++;
      if (s.missable) openMissables++;
    }
  }
  const complete = steps.length > 0 && done + skipped === steps.length;
  // Every step is settled or saved for later: shown as done in the route list, with a later marker.
  const parked = later > 0 && done + skipped + later === steps.length;
  return { total: steps.length, done, skipped, later, openMissables, complete, parked };
}

/** A run of phase blocks: the steps under one `::area`, or the loose blocks before the first one. */
export interface AreaGroup {
  area?: AreaBlock;
  blocks: PhaseBlock[];
  steps: StepMeta[];
  state: 'done' | 'current' | 'ahead';
  settled: number;
  /** Unsettled steps worth a reminder before the area ends: missable, optional or recommended. */
  open: StepMeta[];
  openMissable: boolean;
  minutes: number;
}

/** Splits a phase's blocks into areas. `currentId` is the route's current step (first with no status). */
export function groupAreas(m: GameManifest, prog: GameProgress, blocks: PhaseBlock[], visible: StepMeta[], currentId?: string): AreaGroup[] {
  const visibleIds = new Set(visible.map((s) => s.id));
  const groups: AreaGroup[] = [];
  let g: AreaGroup | undefined;
  const start = (area?: AreaBlock) => {
    g = { area, blocks: [], steps: [], state: 'ahead', settled: 0, open: [], openMissable: false, minutes: 0 };
    groups.push(g);
  };
  for (const b of blocks) {
    if (b.type === 'area') { start(b); continue; }
    if (!g) start();
    g!.blocks.push(b);
    if (b.type === 'step' && visibleIds.has(b.id)) g!.steps.push(m.steps[b.id]);
  }
  let seenCurrent = !currentId;
  for (const x of groups) {
    for (const s of x.steps) {
      const settled = isSettled(prog, s.id);
      if (settled) x.settled++;
      else if (s.missable || s.priority !== 'required') x.open.push(s);
      if (!settled && s.missable) x.openMissable = true;
      x.minutes += parseEst(s.est);
    }
    const hasCurrent = x.steps.some((s) => s.id === currentId);
    x.state = hasCurrent ? 'current' : seenCurrent ? 'ahead' : 'done';
    if (hasCurrent) seenCurrent = true;
    if (!currentId) x.state = 'done';
  }
  // An area whose steps are all hidden by the mod setup has nothing to show.
  return groups.filter((x) => x.steps.length || (!x.area && x.blocks.length));
}

export function gameStats(m: GameManifest, prog: GameProgress) {
  let total = 0, done = 0, skipped = 0, later = 0;
  for (const p of m.phases) {
    const s = stepStats(prog, visibleSteps(m, p, prog.terms));
    total += s.total; done += s.done; skipped += s.skipped; later += s.later;
  }
  return { total, done, skipped, later, pct: total ? Math.round((done / total) * 100) : 0 };
}

/** Every step on the route is done or skipped (steps saved for later still count as unfinished). */
export function gameComplete(m: GameManifest, prog: GameProgress): boolean {
  const g = gameStats(m, prog);
  return g.total > 0 && g.done + g.skipped === g.total;
}

/** Skipped steps whose `affects` includes this step. */
export function skipImpacts(m: GameManifest, prog: GameProgress, stepId: string): StepMeta[] {
  return Object.values(m.steps).filter(
    (s) => prog.steps[s.id]?.status === 'skipped' && s.affects?.includes(stepId) && stepVisible(m, s, prog.terms),
  );
}

export function unmetRequires(m: GameManifest, prog: GameProgress, s: StepMeta): StepMeta[] {
  return (s.requires ?? []).map((id) => m.steps[id]).filter((r) => r && !isSettled(prog, r.id));
}

export function coverageStats(m: GameManifest, prog: GameProgress) {
  const calc = (items: GameManifest['coverage']['achievements']) => {
    const vis = items.filter((i) => evalWhen(i.when, prog.terms));
    const counted = vis.filter((i) => !i.excluded);
    const got = counted.filter((i) => coverageStatus(m, prog, i) === 'done');
    return { total: counted.length, got: got.length, excluded: vis.length - counted.length, items: vis };
  };
  const achievements = calc(m.coverage.achievements), collectibles = calc(m.coverage.collectibles);
  // Games with characters: account-scope items count once per game, the rest per character.
  const split = (scope: 'account' | 'character') => {
    const items = [...achievements.items, ...collectibles.items].filter((i) => !i.excluded && (i.scope ?? 'character') === scope);
    return { total: items.length, got: items.filter((i) => coverageStatus(m, prog, i) === 'done').length };
  };
  return { achievements, collectibles, account: split('account'), character: split('character') };
}

/** Resolve a db entry with mod variants applied. */
export function resolveEntry(e: DbEntry, mods: string[]): DbEntry {
  if (!e.variants) return e;
  let out = { ...e };
  for (const [when, patch] of Object.entries(e.variants)) if (evalWhen(when, mods)) out = { ...out, ...patch };
  return out;
}

/** Last matching mod override of a firstSeen gate, else the base gate. Same order as resolveEntry. */
export function modGate(base: string | undefined, byMod: Record<string, string | undefined> | undefined, mods: string[]): string | undefined {
  let gate = base;
  for (const [when, g] of Object.entries(byMod ?? {})) if (evalWhen(when, mods)) gate = g;
  return gate;
}

/** A db entry's firstSeen gate under the active mods (a variant may move it). */
export function entryGate(e: DbEntry, mods: string[]): string | undefined {
  const byMod: Record<string, string | undefined> = {};
  for (const [when, patch] of Object.entries(e.variants ?? {})) if ('firstSeen' in patch) byMod[when] = patch.firstSeen as string | undefined;
  return modGate(e.firstSeen, byMod, mods);
}

export function parseEst(est?: string): number {
  if (!est) return 0;
  const m = /^(?:(\d+)h)?(?:(\d+)m)?$/.exec(est);
  return m ? Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0) : 0;
}

export function fmtMinutes(min: number): string {
  if (!min) return '';
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `${h}h${m ? ` ${m}m` : ''}` : `${m}m`;
}


/** Only current-mod tasks contribute to an outcome; deprecated and hidden tasks never block it. */
export function coverageSteps(m: GameManifest, prog: GameProgress, item: CoverageItem): StepMeta[] {
  return (item.steps ?? []).map((id) => m.steps[id]).filter((s): s is StepMeta => !!s && stepVisible(m, s, prog.terms));
}

export function coverageStatus(m: GameManifest, prog: GameProgress, item: CoverageItem): 'done' | 'later' | 'skipped' | 'unfinished' | 'excluded' {
  if (item.excluded) return 'excluded';
  // Account scope: done once any character (current, other or removed) has done one of its steps, on any route.
  if (item.scope === 'account' && item.steps?.some((id) => prog.accountSteps[id])) return 'done';
  const steps = coverageSteps(m, prog, item);
  if (!steps.length) return 'unfinished';
  if (steps.every((s) => prog.steps[s.id]?.status === 'done')) return 'done';
  if (steps.some((s) => prog.steps[s.id]?.status === 'skipped')) return 'skipped';
  if (steps.some((s) => prog.steps[s.id]?.status === 'later')) return 'later';
  return 'unfinished';
}

export type ProgressFilter = 'attention' | 'missables' | 'later' | 'skipped' | 'unfinished' | 'completed';

/** Task review never exposes locked phases or inactive-mod tasks. */
export function progressTasks(m: GameManifest, prog: GameProgress): StepMeta[] {
  if (m.tracks) return m.phases.flatMap((p) => visibleSteps(m, p, prog.terms).filter((s) => stepOpen(m, prog, s)));
  return m.phases.flatMap((p) => phaseOpen(m, prog, p.id) ? visibleSteps(m, p, prog.terms) : []);
}

export function filterProgressTasks(tasks: StepMeta[], prog: GameProgress, filter: ProgressFilter): StepMeta[] {
  return tasks.filter((s) => {
    const status = prog.steps[s.id]?.status;
    const missable = !!s.missable && status !== 'done';
    switch (filter) {
      case 'attention': return missable || status === 'later' || status === 'skipped';
      case 'missables': return missable;
      case 'later': return status === 'later';
      case 'skipped': return status === 'skipped';
      case 'unfinished': return status !== 'done';
      case 'completed': return status === 'done';
    }
  });
}

/** Whether the player picks anything per character (builds, options, choices). A game that only repeats its route
 *  as passes keeps one character, so the Build tab, character chip and character list stay hidden. */
export function hasCharacterChoices(m: GameManifest): boolean {
  const c = m.characters;
  return !!c && !!(c.builds?.length || c.options?.length || c.choices?.length);
}
