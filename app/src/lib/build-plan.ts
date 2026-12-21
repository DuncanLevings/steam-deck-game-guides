// A build's plan against the character's progress: current stage and bracket, goals that are due, catch-up,
// the loot watch for where the player is, how to play the build at this stage, and the keep list.
import type { BuildGoal, BuildMeta, GameManifest, KeepItem, StepMeta } from '../content-types';
import type { GameProgress } from './store';
import { isSettled, nextStep, phaseIndex, visibleSteps } from './content';
import { evalWhen } from './when';

type Bracket = BuildMeta['brackets'][number];

/** A stage that starts at a goal waits for it; one that starts at a level is the player's call, so it counts as started. */
export function stageStarted(build: BuildMeta, prog: GameProgress, stageId: string): boolean {
  const goal = /^goal:(.+)$/.exec(build.stages.find((s) => s.id === stageId)?.from ?? '')?.[1];
  return !goal || prog.goals[goal]?.status === 'done';
}

/** The first unticked bracket of a started stage. */
export function currentBracket(build: BuildMeta, prog: GameProgress): Bracket | undefined {
  return build.brackets.find((b) => !prog.steps[b.id] && stageStarted(build, prog, b.stage));
}

/** The stage of the current bracket; with every bracket ticked, the last started stage. */
export function currentStage(build: BuildMeta, prog: GameProgress): string | undefined {
  return currentBracket(build, prog)?.stage ?? [...build.stages].reverse().find((s) => stageStarted(build, prog, s.id))?.id;
}

/** The route in order, and how far the player has got: the index of the furthest settled step. */
function position(m: GameManifest, prog: GameProgress) {
  const order = m.phases.flatMap((p) => visibleSteps(m, p, prog.terms));
  let at = -1;
  order.forEach((s, i) => { if (isSettled(prog, s.id)) at = i; });
  return { order, at };
}

/** True once the route has moved past a step or phase: the step is settled, or a later step is. */
export function passed(m: GameManifest, prog: GameProgress, id: string): boolean {
  if (m.steps[id] && isSettled(prog, id)) return true;
  const { order, at } = position(m, prog);
  const target = m.steps[id] ? order.findIndex((s) => s.id === id) : order.map((s) => s.phase).lastIndexOf(id);
  return target >= 0 && target < at;
}

export function goalOverdue(m: GameManifest, prog: GameProgress, g: BuildGoal): boolean {
  return !prog.goals[g.id] && !!g.by && passed(m, prog, g.by);
}

/** Open goals and how many of them are overdue, for the goals badge. */
export function goalCounts(m: GameManifest, prog: GameProgress, build: BuildMeta) {
  const open = build.goals.filter((g) => !prog.goals[g.id]);
  return { open: open.length, overdue: open.filter((g) => goalOverdue(m, prog, g)).length };
}

/** Build steps behind the furthest settled step that aren't settled: what a build change left behind. */
export function catchUp(m: GameManifest, prog: GameProgress, build: BuildMeta): StepMeta[] {
  const { order, at } = position(m, prog);
  return order.slice(0, Math.max(at, 0)).filter((s) => s.build === build.id && !isSettled(prog, s.id));
}

/** Where the player is: the route index of the phase holding the next step; past the end once every step is handled. */
export function currentPhaseIndex(m: GameManifest, prog: GameProgress): number {
  const next = nextStep(m, prog);
  return next ? phaseIndex(m, next.phase) : m.phases.length;
}

type Loot = BuildMeta['loot'][number];

/** The build's loot blocks split around the player's place: blocks already behind, the one covering it, and those ahead. */
export function lootByPlace(m: GameManifest, prog: GameProgress, build: BuildMeta): { earlier: Loot[]; current?: Loot; later: Loot[] } {
  const at = currentPhaseIndex(m, prog);
  const out: { earlier: Loot[]; current?: Loot; later: Loot[] } = { earlier: [], later: [] };
  for (const l of build.loot) {
    if (phaseIndex(m, l.to) < at) out.earlier.push(l);
    else if (phaseIndex(m, l.from) > at) out.later.push(l);
    else out.current = l;
  }
  return out;
}

type Play = BuildMeta['play'][number];

/** How-to-play blocks in the order the Build tab shows them: the block for every stage, the current stage's (open),
 *  then the other stages' (closed, marked Earlier or Later). The every-stage block opens only when no stage block is
 *  current, so the bracket below stays close on a short screen. */
export function playByStage(build: BuildMeta, prog: GameProgress): { play: Play; open: boolean; when?: 'Now' | 'Earlier' | 'Later' }[] {
  const stageAt = (x?: string) => build.stages.findIndex((s) => s.id === x);
  const at = stageAt(currentStage(build, prog));
  const staged = build.play.filter((p) => p.stage).map((play) => {
    const i = stageAt(play.stage);
    return { play, open: i === at, when: i === at ? 'Now' as const : i < at ? 'Earlier' as const : 'Later' as const };
  });
  const now = staged.filter((r) => r.open);
  const all = build.play.filter((p) => !p.stage).map((play) => ({ play, open: !now.length }));
  return [...all, ...now, ...staged.filter((r) => !r.open)];
}

/** The phase a keep-list item can first be had in (its where= is a step or a phase). */
export const keepPhase = (m: GameManifest, k: KeepItem) => m.steps[k.where]?.phase ?? k.where;

/** Keep-list items for the active mods; with ahead, only those at or after the player's place on the route. */
export function keepItems(m: GameManifest, prog: GameProgress, ahead: boolean): KeepItem[] {
  const at = currentPhaseIndex(m, prog);
  return (m.keep ?? []).filter((k) => evalWhen(k.when, prog.terms) && (!ahead || phaseIndex(m, keepPhase(m, k)) >= at));
}
