// User actions that combine a state change with feedback (haptics + undo toast).
import type { GameManifest, StepMeta } from '../content-types';
import { setStepStatus, setPick, setGoal, setKept, getProgress, type StepState } from './store';
import { haptic, showToast, celebration } from './ui';
import { gameComplete, gameStats } from './content';
import { trackOf } from './tracks';
import { routeFor, pickKey } from './route';

const LABEL = { done: 'Marked done', skipped: 'Skipped', later: 'Saved for later' } as const;

/** The phase a step's tick marks as reached. A goal's step marks none: it must not open the story up to its phase. */
export const reachedBy = (m: GameManifest, s: StepMeta) => (trackOf(m, s.id) ? undefined : s.phase);

export function changeStepStatus(m: GameManifest, s: StepMeta, status: StepState['status'] | null) {
  const before = routeFor(m, getProgress(m.id)).prog;
  const prev = before.steps[s.id]?.status ?? null;
  if (prev === status) return;
  const wasComplete = gameComplete(m, before);
  const phase = reachedBy(m, s);
  // A choice step that isn't done has no pick: clearing it brings the build's pick (or no branch) back.
  const key = status !== 'done' ? pickKey(m, s) : undefined;
  const prevPick = key ? getProgress(m.id).picks[key] ?? null : null;
  if (key) setPick(m.id, key, null, { id: s.id, phase }, status);
  else setStepStatus(m.id, s.id, status, phase);
  const after = routeFor(m, getProgress(m.id)).prog;
  if (!wasComplete && gameComplete(m, after)) {
    const g = gameStats(m, after);
    haptic([40, 60, 40, 60, 120]);
    celebration.value = { game: m.id, title: m.title, done: g.done, skipped: g.skipped };
    return;
  }
  haptic(status ? 18 : 10);
  showToast(status ? LABEL[status] : 'Reset', 'Undo', () => (key ? setPick(m.id, key, prevPick, { id: s.id, phase }, prev) : setStepStatus(m.id, s.id, prev, phase)));
}

/** Picks an option at a choice step: records it, marks the step done, and offers undo. */
export function pickOption(m: GameManifest, s: StepMeta, option: string) {
  const key = pickKey(m, s);
  if (!key) return;
  const before = getProgress(m.id);
  const prevPick = before.picks[key] ?? null, prevStatus = before.steps[s.id]?.status ?? null;
  if (prevPick === option && prevStatus === 'done') return;
  const step = { id: s.id, phase: reachedBy(m, s) };
  setPick(m.id, key, option, step, 'done');
  haptic(18);
  showToast('Picked', 'Undo', () => setPick(m.id, key, prevPick, step, prevStatus));
}

/** Ticks or unticks a build bracket (kept with the character's steps), a goal, or a keep-list item (per game), with undo. */
export function togglePlanItem(gameId: string, kind: 'bracket' | 'goal' | 'keep', id: string) {
  const p = getProgress(gameId);
  const prev = { goal: p.goals, keep: p.kept, bracket: p.steps }[kind][id]?.status ?? null;
  const set = (status: StepState['status'] | null) =>
    kind === 'goal' ? setGoal(gameId, id, status) : kind === 'keep' ? setKept(gameId, id, status) : setStepStatus(gameId, id, status);
  set(prev === 'done' ? null : 'done');
  haptic(prev ? 10 : 18);
  showToast(prev ? 'Reset' : kind === 'keep' ? 'Marked kept' : LABEL.done, 'Undo', () => set(prev));
}

/** Where a checklist database's tick is stored among the game's kept items. */
export const entryTickId = (key: string) => `db:${key}`;

/** Ticks or unticks an entry of a checklist database (per game), with undo. */
export function toggleEntryTick(gameId: string, key: string) {
  const id = entryTickId(key);
  const prev = getProgress(gameId).kept[id]?.status ?? null;
  setKept(gameId, id, prev ? null : 'done');
  haptic(prev ? 10 : 18);
  showToast(prev ? 'Reset' : LABEL.done, 'Undo', () => setKept(gameId, id, prev));
}

/** Where a step is read: its phase, or its goal's page. */
export const stepPath = (m: GameManifest, s: StepMeta) => {
  const t = trackOf(m, s.id);
  return t ? `/g/${m.id}/t/${t.id}/s/${s.id}` : `/g/${m.id}/p/${s.phase}/s/${s.id}`;
};

export async function copyLink(path: string) {
  const url = `${location.origin}${location.pathname}#${path}`;
  try {
    await navigator.clipboard.writeText(url);
    showToast('Link copied');
  } catch {
    showToast('Could not copy link');
  }
}
