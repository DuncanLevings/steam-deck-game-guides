// The step cards of a phase or a goal, grouped into area bands: what's expanded, which areas are open, the jump to
// the target or current step, and the build's notes and checkpoints between steps.
import { Fragment, type ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { StepCard } from './StepCard';
import { BracketRow } from './BracketRow';
import { AreaBand } from './AreaBand';
import { Html } from './Html';
import type { GameViewProps } from './GamePage';
import { loadBuild, useAsync, type AreaGroup } from '../lib/content';
import type { BuildMeta, PhaseBlock, StepMeta } from '../content-types';
import { revealSpoilers } from '../lib/store';
import { savedPlace, useReadingPlace } from '../lib/reading';
import { buildOf } from '../lib/route';
import { bracketTitle, tieInOf } from '../lib/build-plan';

interface Props extends GameViewProps {
  /** Compiled blocks the groups come from; a new array means new content. */
  blocks: PhaseBlock[];
  groups: AreaGroup[];
  /** The steps shown, in order. */
  visible: StepMeta[];
  currentId?: string;
  /** Step named in the address. */
  stepId?: string;
  /** Build brackets by the step they follow ('' = at the end). */
  checks: Map<string, BuildMeta['brackets']>;
  /** Shown above a group, e.g. a heading where a goal moves on to another phase. */
  before?: (g: AreaGroup, i: number) => ComponentChildren;
}

export function StepList({ m, prog, blocks, groups, visible, currentId, stepId, checks, before }: Props) {
  const build = buildOf(m, prog.build);
  // The build's notes and checkpoint text; the page shows without waiting for them.
  const plan = useAsync(() => (build ? loadBuild(m.id, build.id) : Promise.resolve(undefined)), [m.id, build?.id]).data;
  const noteHtml = (id: string) => plan?.notes.find((n) => n.id === tieInOf(build, id)?.note)?.html;
  const [expanded, setExpanded] = useState(() => new Set(savedPlace(m.id)?.expanded));
  // Areas the player opened or closed by hand; cleared when the route moves into another area.
  const [areaOverride, setAreaOverride] = useState(() => new Map(savedPlace(m.id)?.areas));

  const focusId = stepId ?? currentId;
  const currentArea = groups.find((g) => g.state === 'current')?.area?.id;
  const restored = useReadingPlace(m.id, true, expanded, areaOverride);
  const previousArea = useRef<string | undefined | null>(null);
  useEffect(() => {
    if (previousArea.current !== null && previousArea.current !== currentArea) setAreaOverride(new Map());
    previousArea.current = currentArea;
  }, [blocks, currentArea]);

  // The step you're now on has nothing left to spoil: reveal every spoiler in its title and body.
  const revealStep = (id: string) => {
    const b = blocks.find((x) => x.type === 'step' && x.id === id);
    if (b?.type !== 'step') return;
    const keys = [...(b.titleHtml + b.html + (noteHtml(id) ?? '')).matchAll(/data-sp="([^"]+)"/g)].map((x) => x[1]);
    if (keys.length) revealSpoilers(m.id, keys);
  };

  // Expand + scroll to the focused step whenever the target changes (not on every progress change).
  // Only the current step gets its spoilers revealed, not a future step opened from a link or search.
  useEffect(() => {
    if (!focusId || restored) return;
    setExpanded((prev) => new Set(prev).add(focusId));
    if (focusId === currentId) revealStep(focusId);
    // Starting a phase (its first step, nothing in it settled yet) stays at the top, so the intro is read first.
    const atStart = focusId === visible[0]?.id && !visible.some((s) => prog.steps[s.id]);
    if (stepId && !atStart) requestAnimationFrame(() => document.getElementById(`step-${focusId}`)?.scrollIntoView({ block: 'start' }));
  }, [blocks, stepId]);

  // The build's note arrives on its own: reveal its spoilers too when it belongs to the open current step.
  useEffect(() => {
    if (plan && focusId && focusId === currentId) revealStep(focusId);
  }, [plan, blocks]);

  const toggle = (id: string) => setExpanded((prev) => {
    const next = new Set(prev);
    if (!next.delete(id)) next.add(id);
    return next;
  });
  // Finishing a step collapses it and opens the next unfinished step here (spoilers revealed),
  // scrolling to it if it's out of view.
  const advanceFrom = (id: string) => {
    const next = visible.slice(visible.findIndex((s) => s.id === id) + 1).find((s) => !prog.steps[s.id]);
    setExpanded((prev) => {
      const set = new Set(prev);
      set.delete(id);
      if (next) set.add(next.id);
      return set;
    });
    if (!next) return;
    revealStep(next.id);
    requestAnimationFrame(() => {
      const el = document.getElementById(`step-${next.id}`);
      const top = el?.getBoundingClientRect().top ?? 0;
      // The phase header row is hidden in the wide layout, so take whichever sticky bar reaches lower.
      const headerBottom = Math.max(...['.topbar', '.phase-header'].map((q) => document.querySelector(q)?.getBoundingClientRect().bottom ?? 0));
      if (el && (top < headerBottom || top > innerHeight / 2)) el.scrollIntoView({ block: 'start' });
    });
  };
  const visibleIds = new Set(visible.map((s) => s.id));
  // The current area is open, and so is one holding a step opened from a link or search.
  const areaOpen = (g: AreaGroup) => areaOverride.get(g.area!.id) ?? (g.state === 'current' || g.steps.some((s) => s.id === stepId));
  const toggleArea = (g: AreaGroup) => setAreaOverride((prev) => new Map(prev).set(g.area!.id, !areaOpen(g)));
  const jumpTo = (s: StepMeta) => {
    setExpanded((prev) => new Set(prev).add(s.id));
    requestAnimationFrame(() => document.getElementById(`step-${s.id}`)?.scrollIntoView({ block: 'start' }));
  };
  const checkRows = (after: string) => checks.get(after)?.map((b) => (
    <div key={b.id} class="checkpoint">
      <BracketRow m={m} prog={prog} b={b} html={plan?.brackets.find((x) => x.id === b.id)?.html}
        title={`Build check: ${bracketTitle(b.levels)}`} sub={build!.stages.find((s) => s.id === b.stage)?.title} />
    </div>
  ));
  const renderBlock = (b: PhaseBlock, i: number, endsArea?: { id: string; title: string }) => {
    if (b.type === 'html') return <Html key={i} html={b.html} m={m} prog={prog} />;
    if (b.type === 'area' || !visibleIds.has(b.id)) return null;
    const card = (
      <StepCard
        key={b.id} m={m} prog={prog} s={m.steps[b.id]} titleHtml={b.titleHtml} html={b.html} noteHtml={noteHtml(b.id)}
        expanded={expanded.has(b.id)} onToggle={() => toggle(b.id)} onFinished={() => advanceFrom(b.id)}
        highlight={b.id === stepId} current={b.id === currentId}
        endsArea={endsArea?.id === b.id ? endsArea.title : undefined}
      />
    );
    // After an area's last step the checkpoint goes below the band, which folds once that step is done.
    return checks.has(b.id) && endsArea?.id !== b.id ? <Fragment key={b.id}>{card}{checkRows(b.id)}</Fragment> : card;
  };

  return (
    <>
      {groups.map((g, gi) => (g.area
        ? (
          <Fragment key={g.area.id}>
            {before?.(g, gi)}
            <AreaBand g={g} open={areaOpen(g)} currentId={currentId} onToggle={() => toggleArea(g)} onJump={jumpTo}>
              {g.blocks.map((b, i) => renderBlock(b, i, g.steps.length ? { id: g.steps[g.steps.length - 1].id, title: g.area!.title } : undefined))}
            </AreaBand>
            {checkRows(g.steps[g.steps.length - 1].id)}
          </Fragment>
        )
        : <div key={`loose-${gi}`}>{g.blocks.map((b, i) => renderBlock(b, i))}</div>
      ))}
      {checkRows('')}
    </>
  );
}

/** Build goals to reach by the end of a phase that are still open. */
export function GoalsDue({ m, prog, phaseId }: GameViewProps & { phaseId: string }) {
  const due = buildOf(m, prog.build)?.goals.filter((g) => g.by === phaseId && !prog.goals[g.id]) ?? [];
  if (!due.length) return null;
  return (
    <p class="goals-due small"><strong>{m.tracks ? 'Build targets' : 'Build goals'} due in this phase:</strong> {due.map((g, i) => <Fragment key={g.id}>{i > 0 && '; '}<Html inline html={g.target} m={m} prog={prog} /></Fragment>)}. <a href={`#/g/${m.id}/build`}>Open build</a></p>
  );
}
