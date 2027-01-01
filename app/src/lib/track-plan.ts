// Goals beside the story path: how far each one is, the recommended power order, and the "What now?" suggestions.
import type { BuildMeta, GameManifest, NowLine, PowerLine, StepMeta, TrackMeta } from '../content-types';
import type { GameProgress } from './store';
import { isSettled, nextInTrack, nextStep, stepOpen, stepStats, trackOpen, trackStatus, trackSteps } from './content';

export type TrackGroup = 'active' | 'open' | 'locked' | 'finished';

export interface TrackView {
  track: TrackMeta;
  group: TrackGroup;
  paused: boolean;
  next?: StepMeta;
  stats: ReturnType<typeof stepStats>;
  /** The stopping point is reached: good enough for now. */
  enough: boolean;
  /** Steps the story hasn't reached yet. */
  waiting: number;
}

export function trackView(m: GameManifest, prog: GameProgress, track: TrackMeta): TrackView {
  const all = trackSteps(m, prog, track);
  const stats = stepStats(prog, all);
  const status = trackStatus(prog, track);
  const group = stats.complete ? 'finished' : !trackOpen(m, prog, track) ? 'locked' : status === 'active' ? 'active' : 'open';
  return {
    track, group, paused: status === 'paused', stats, next: nextInTrack(m, prog, track),
    enough: !!track.enoughAt && isSettled(prog, track.enoughAt), waiting: all.filter((s) => !stepOpen(m, prog, s)).length,
  };
}

/** The pack's power order with the build's changes: dropped lines left out, moved ones placed before their target. */
export function powerOrder(m: GameManifest, build?: BuildMeta): { title: string; lines: PowerLine[] }[] {
  const stages = (m.tracks?.power ?? []).map((st) => ({ ...st, lines: st.lines.filter((l) => !build?.power?.drop?.includes(l.id)) }));
  for (const [id, target] of Object.entries(build?.power?.before ?? {})) {
    const from = stages.find((st) => st.lines.some((l) => l.id === id)), to = stages.find((st) => st.lines.some((l) => l.id === target));
    if (!from || !to || id === target) continue;
    const [line] = from.lines.splice(from.lines.findIndex((l) => l.id === id), 1);
    to.lines.splice(to.lines.findIndex((l) => l.id === target), 0, line);
  }
  return stages;
}

export const powerDone = (prog: GameProgress, l: PowerLine) => l.steps.every((id) => isSettled(prog, id));

/** The step that moves a power line on, if it's open. */
export const powerStep = (m: GameManifest, prog: GameProgress, l: PowerLine): StepMeta | undefined =>
  l.steps.map((id) => m.steps[id]).find((s) => !isSettled(prog, s.id) && stepOpen(m, prog, s));

/** The first upgrade in the order that is open and not done. */
export function nextUpgrade(m: GameManifest, prog: GameProgress, build?: BuildMeta): { line: PowerLine; step: StepMeta } | undefined {
  for (const line of powerOrder(m, build).flatMap((st) => st.lines)) {
    const step = powerStep(m, prog, line);
    if (step) return { line, step };
  }
  return undefined;
}

export interface Suggestion { kind: 'upgrade' | 'story' | 'other'; title: string; text?: string; step?: StepMeta }

const MAX_SUGGESTIONS = 3;

/** The first few lines of a session that are open and unfinished. */
export function suggestions(m: GameManifest, prog: GameProgress, lines: NowLine[], build?: BuildMeta): Suggestion[] {
  const out: Suggestion[] = [];
  for (const l of lines) {
    if (out.length === MAX_SUGGESTIONS) break;
    if (!('use' in l)) {
      if (isSettled(prog, l.opens) && !(l.until && isSettled(prog, l.until))) out.push({ kind: 'other', title: l.title, text: l.text, step: l.step ? m.steps[l.step] : undefined });
    } else if (l.use === 'power') {
      const up = nextUpgrade(m, prog, build);
      // The upgrade may be the very step the story is on: one line is enough.
      if (up && !out.some((x) => x.step === up.step)) out.push({ kind: 'upgrade', title: up.line.title, text: up.line.why, step: up.step });
    } else {
      const step = nextStep(m, prog);
      if (step && !out.some((x) => x.step === step)) out.push({ kind: 'story', title: step.title, step });
    }
  }
  return out;
}
