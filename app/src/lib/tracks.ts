// Which goal track a step belongs to (content-schema.md → Tracks). Membership only, shared with the compiler;
// the rules for what is open and what comes next are in content.ts. Games without tracks have every step on the story path.
import type { GameManifest, PhaseMeta, StepMeta, TrackMeta } from '../content-types.ts';

const homes = new WeakMap<GameManifest, Map<string, TrackMeta>>();

function homesOf(m: GameManifest): Map<string, TrackMeta> {
  let home = homes.get(m);
  if (home) return home;
  home = new Map();
  for (const t of m.tracks?.list ?? []) for (const id of t.steps) home.set(id, t);
  // A build's inserted step goes where its anchor is. Anchored to a phase, it follows that phase's nearest step.
  for (const p of home.size ? m.phases : []) {
    const shared = p.steps.filter((id) => !m.steps[id].build);
    for (const id of p.steps) {
      const s = m.steps[id];
      if (!s.build) continue;
      const anchor = s.after ?? s.before!;
      const t = m.steps[anchor] ? home.get(anchor)
        : shared.every((x) => home!.has(x)) ? home.get(s.after ? shared[shared.length - 1] : shared[0]) : undefined;
      if (t) home.set(id, t);
    }
  }
  homes.set(m, home);
  return home;
}

/** The track a step belongs to; undefined on the story path. */
export const trackOf = (m: GameManifest, stepId: string): TrackMeta | undefined => homesOf(m).get(stepId);

/** Whether a phase has any step on the story path. Phases without one leave the Story list. */
export const hasStory = (m: GameManifest, p: PhaseMeta): boolean => !m.tracks || p.steps.some((id) => !trackOf(m, id));

/** The goals a phase's story steps open. */
export const tracksOpenedIn = (m: GameManifest, p: PhaseMeta): TrackMeta[] => (m.tracks?.list ?? []).filter((t) => m.steps[t.opensAfter]?.phase === p.id);

/** A track's steps in the order they're played: its phases in the order the track lists them, each phase's steps in route order. */
export function orderedTrackSteps(m: { phases: PhaseMeta[]; steps: Record<string, StepMeta> }, t: TrackMeta, homeId: (stepId: string) => string | undefined): string[] {
  const phaseIds = [...new Set(t.steps.map((id) => m.steps[id].phase))];
  return phaseIds.flatMap((pid) => m.phases.find((p) => p.id === pid)?.steps.filter((id) => homeId(id) === t.id) ?? []);
}
