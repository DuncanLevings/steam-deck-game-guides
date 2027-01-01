// A phase: sticky header with progress, intro, then step cards grouped into area bands.
// Opens on the target step or the first incomplete one. In games with tracks it holds the phase's story steps.
import { GamePage, type GameViewProps } from '../components/GamePage';
import { GoalsDue, StepList } from '../components/StepList';
import { AreaStrip } from '../components/AreaBand';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading, ErrorView } from '../components/Chrome';
import { useAsync, phaseMinutes, phaseOpen, phaseStats, storySteps, phaseVisible, fmtMinutes, groupAreas, isSettled, nextStep } from '../lib/content';
import { markPhaseReached } from '../lib/store';
import { navigate } from '../lib/router';
import { buildOf, loadRoutedPhase } from '../lib/route';
import { checkpoints } from '../lib/build-plan';
import { hasStory, tracksOpenedIn } from '../lib/tracks';

export function PhaseView({ m, prog, phaseId, stepId }: GameViewProps & { phaseId: string; stepId?: string }) {
  const phase = m.phases.find((p) => p.id === phaseId);
  // Keyed on the step list too: a build change inserts or removes steps here.
  const res = useAsync(() => loadRoutedPhase(m, phaseId), [m.id, phaseId, phase?.steps.join()]);

  if (!phase || !phaseVisible(phase, prog.terms)) {
    return <GamePage m={m} prog={prog} title="Not found" back={`/g/${m.id}/route`}><p>This phase isn't part of your current mod setup.</p></GamePage>;
  }

  if (!phaseOpen(m, prog, phaseId)) {
    return (
      <GamePage m={m} prog={prog} title={phase.spoilerTitle} back={`/g/${m.id}/route`}>
        <div class="locked-phase">
          <Icon name="lock" size={40} />
          <h2>{phase.spoilerTitle}</h2>
          <p>This phase is ahead of your progress. Revealing it may show spoilers.</p>
          <button class="btn primary" onClick={() => markPhaseReached(m.id, phaseId)}>Reveal this phase</button>
        </div>
      </GamePage>
    );
  }

  const visible = storySteps(m, phase, prog.terms);
  const currentId = visible.find((s) => !prog.steps[s.id])?.id;
  const groups = res.data ? groupAreas(m, prog, res.data.blocks, visible, currentId) : [];
  // Next is hidden on the phase that holds the current step: you're already there.
  const nextHere = nextStep(m, prog)?.phase === phaseId;
  const st = phaseStats(m, prog, phase);
  const idx = m.phases.indexOf(phase);
  const nextPhase = m.phases.slice(idx + 1).find((p) => phaseVisible(p, prog.terms) && hasStory(m, p));
  // Once every step is done, skipped or saved for later, the phase shows its own "Continue" button,
  // so the floating Next would be redundant. Steps saved for later keep the phase from counting as complete.
  const passed = st.total > 0 && st.done + st.skipped + st.later === st.total;
  const showContinue = passed && !!nextPhase;
  const minutes = phaseMinutes(m, prog, phase);
  const opened = tracksOpenedIn(m, phase).filter((t) => isSettled(prog, t.opensAfter));

  // Phase status: a sticky row under the top bar, or beside the title in the wide layout (saves a row).
  const stats = (
    <>
      <strong>{st.done + st.skipped}/{st.total}</strong>
      {phase.est && <span>{fmtMinutes(minutes)}</span>}
      {phase.recommendedLevel && <span>Lv {phase.recommendedLevel}</span>}
      {st.openMissables > 0 && <span class="warn-text" aria-label={`${st.openMissables} open missable`}><Icon name="warn" size={14} /> {st.openMissables}</span>}
      {phase.deathRisk && <span class={`risk-${phase.deathRisk}`} aria-label={`${phase.deathRisk} death risk`}><Icon name="skull" size={14} /> {phase.deathRisk}</span>}
    </>
  );

  return (
    <GamePage m={m} prog={prog} title={phase.title} back={`/g/${m.id}/route`} fab={!showContinue && !nextHere} meta={stats}>
      <div class="phase-header">
        <div class="phase-header-row">{stats}</div>
      </div>

      {res.error && <ErrorView error={res.error} />}
      {!res.data ? <Loading /> : (
        <>
          <AreaStrip groups={groups} />
          <GoalsDue m={m} prog={prog} phaseId={phase.id} />
          {/* The summary is the route list's one-liner; on the phase page the intro says the same, so show it only when there's no intro. */}
          {phase.summary && !res.data.introHtml && <p class="phase-intro-summary">{phase.summary}</p>}
          {res.data.introHtml && <Html html={res.data.introHtml} m={m} prog={prog} />}
          <StepList m={m} prog={prog} blocks={res.data.blocks} groups={groups} visible={visible} currentId={currentId} stepId={stepId}
            checks={checkpoints(m, buildOf(m, prog.build), phase, visible)} />
          {opened.map((t) => (
            <a key={t.id} class="phase-row goal-opened" href={`#/g/${m.id}/t/${t.id}`}>
              <Icon name="trophy" size={18} /><span class="phase-title">Goal open: {t.title}</span>
            </a>
          ))}
          {showContinue && nextPhase && (
            <button class="btn primary block next-phase" onClick={() => { markPhaseReached(m.id, nextPhase.id); navigate(`/g/${m.id}/p/${nextPhase.id}`); }}>
              {st.complete ? 'Phase complete. ' : ''}Continue to {phaseOpen(m, prog, nextPhase.id) ? nextPhase.title : nextPhase.spoilerTitle} <Icon name="next" size={18} />
            </button>
          )}
        </>
      )}
    </GamePage>
  );
}
