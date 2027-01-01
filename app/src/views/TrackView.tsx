// A goal's page: start or pause, what it's for and where to stop, then its steps as normal step cards under the
// phases they come from. Steps the story hasn't reached yet are counted, not shown.
import type { AreaBlock, CompiledPhase, GameManifest, PhaseBlock } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { GoalsDue, StepList } from '../components/StepList';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading, ErrorView } from '../components/Chrome';
import { stepPath } from '../lib/actions';
import { checkpoints } from '../lib/build-plan';
import { groupAreas, nextStep, resumeStep, trackSteps, useAsync, type AreaGroup } from '../lib/content';
import { buildOf, loadRoutedPhase } from '../lib/route';
import { setTrack } from '../lib/store';
import { nextUpgrade, trackView } from '../lib/track-plan';
import { hasStory, trackOf } from '../lib/tracks';

export function TrackPage({ m, prog, trackId, stepId }: GameViewProps & { trackId: string; stepId?: string }) {
  const track = m.tracks?.list.find((t) => t.id === trackId);
  const phaseIds = track ? [...new Set(trackSteps(m, prog, track).map((s) => s.phase))] : [];
  const res = useAsync(async () => {
    const phases = await Promise.all(phaseIds.map((id) => loadRoutedPhase(m, id)));
    return { phases, blocks: phases.flatMap((p) => phaseBlocks(m, p)) };
  }, [m.id, trackId, prog.build, phaseIds.join()]);
  const back = `/g/${m.id}/goals`;
  if (!track) return <GamePage m={m} prog={prog} title="Not found" back={back}><p>This goal isn't in the guide.</p></GamePage>;

  const v = trackView(m, prog, track);
  if (v.group === 'locked') {
    return (
      <GamePage m={m} prog={prog} title={track.spoilerTitle} back={back}>
        <div class="locked-phase">
          <Icon name="lock" size={40} />
          <h2>{track.spoilerTitle}</h2>
          <p>Opens with {track.opens}. If you already have that in the game, open the goal now. It may show spoilers.</p>
          <button class="btn primary" onClick={() => setTrack(m.id, track.id, 'active')}>Open this goal</button>
        </div>
      </GamePage>
    );
  }

  const visible = trackSteps(m, prog, track, true);
  const currentId = v.next?.id;
  const groups = res.data ? groupAreas(m, prog, res.data.blocks, visible, currentId) : [];
  const phaseOf = (g: AreaGroup) => g.steps[0].phase;
  const build = buildOf(m, prog.build);
  // Each phase's checkpoints; one that comes at the end of a phase follows that phase's last step here.
  const checks = new Map(m.phases.filter((p) => phaseIds.includes(p.id)).flatMap((p) => {
    const own = visible.filter((s) => s.phase === p.id);
    return own.length ? [...checkpoints(m, build, p, own, track.id)].map(([after, rows]) => [after || own[own.length - 1].id, rows] as const) : [];
  }));
  const phaseHead = (g: AreaGroup, i: number) => {
    if (i > 0 && phaseOf(groups[i - 1]) === phaseOf(g)) return null;
    const phase = m.phases.find((p) => p.id === phaseOf(g))!;
    const intro = !hasStory(m, phase) && res.data!.phases.find((p) => p.id === phase.id)?.introHtml;
    return (
      <>
        <h2 class="track-phase">{phase.title}</h2>
        <GoalsDue m={m} prog={prog} phaseId={phase.id} />
        {intro && <Html html={intro} m={m} prog={prog} />}
      </>
    );
  };
  const settled = v.stats.done + v.stats.skipped;
  const resume = resumeStep(m, prog);
  const active = v.group === 'active';

  return (
    <GamePage m={m} prog={prog} title={track.title} back={back} meta={<strong>{settled}/{v.stats.total}</strong>}
      fab={!!resume && trackOf(m, resume.id) !== track}>
      <div class="phase-header"><div class="phase-header-row"><strong>{settled}/{v.stats.total}</strong></div></div>
      <Html html={track.introHtml} m={m} prog={prog} />
      {track.enough && !v.enough && <p><strong>Good place to stop:</strong> <Html inline html={track.enough} m={m} prog={prog} /></p>}
      {v.group !== 'finished' && (
        <button class={`btn ${active ? '' : 'primary'}`} onClick={() => setTrack(m.id, track.id, active ? 'paused' : 'active')}>
          <Icon name={active ? 'clock' : 'next'} size={18} /> {active ? 'Pause this goal' : v.paused ? 'Resume this goal' : 'Start this goal'}
        </button>
      )}
      {(v.enough || !v.next) && <MoveOn m={m} prog={prog} finished={v.group === 'finished'} enough={v.enough} trackId={track.id} />}
      {res.error ? <ErrorView error={res.error} /> : !res.data ? <Loading /> : (
        <StepList m={m} prog={prog} blocks={res.data.blocks} groups={groups} visible={visible} currentId={currentId} stepId={stepId} checks={checks} before={phaseHead} />
      )}
      {v.waiting > 0 && <p class="muted small"><Icon name="lock" size={14} /> {v.waiting} more {v.waiting === 1 ? 'step opens' : 'steps open'} later in the story.</p>}
    </GamePage>
  );
}

/** At the stopping point, or when nothing here is left to do for now: what to do instead. */
function MoveOn({ m, prog, finished, enough, trackId }: GameViewProps & { finished: boolean; enough: boolean; trackId: string }) {
  const up = nextUpgrade(m, prog, buildOf(m, prog.build));
  const story = nextStep(m, prog);
  return (
    <div class="callout callout-tip">
      <strong>{finished ? 'Goal finished.' : enough ? 'Good enough for now.' : 'Nothing more to do here yet.'}</strong>
      {!finished && enough && ' The rest can wait until you want it.'}
      <div class="btn-row">
        {up && trackOf(m, up.step.id)?.id !== trackId && <a class="btn small" href={`#${stepPath(m, up.step)}`}>Next upgrade: <Html inline html={up.line.title} m={m} prog={prog} /></a>}
        {story && <a class="btn small" href={`#${stepPath(m, story)}`}>Back to the story</a>}
      </div>
    </div>
  );
}

/** A phase's blocks for a goal's page. Area ids get the phase's id, so two phases can use the same area name;
 *  steps before the first area get one named after the phase. Loose text stays out of phases shared with the story. */
function phaseBlocks(m: GameManifest, p: CompiledPhase): PhaseBlock[] {
  const phase = m.phases.find((x) => x.id === p.id)!;
  const own = !hasStory(m, phase);
  const blocks = p.blocks.filter((b) => b.type !== 'html' || own)
    .map((b) => (b.type === 'area' ? { ...b, id: `${p.id}--${b.id}` } : b));
  const lead: AreaBlock = { type: 'area', id: `${p.id}--start`, title: phase.title };
  return blocks[0]?.type === 'area' ? blocks : [lead, ...blocks];
}
