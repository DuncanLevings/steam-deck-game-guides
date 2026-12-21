// Build tab (games with characters): everything about the active character. Who it is and where it is, how to play
// the build, the current bracket, the loot watch, the gear plan, goals, catch-up, stages, the keep list and the build's sources.
import { useState } from 'preact/hooks';
import type { BuildGoal, BuildMeta, CompiledBuild, GameManifest, KeepItem } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { PlanRow } from '../components/PlanRow';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading } from '../components/Chrome';
import { activeCharacter, getSave, type GameProgress } from '../lib/store';
import { loadBuild, phaseOpen, useAsync } from '../lib/content';
import { buildOf } from '../lib/route';
import { catchUp, currentBracket, currentPhaseIndex, currentStage, goalOverdue, keepItems, keepPhase, lootByPlace, playByStage, stageStarted } from '../lib/build-plan';
import { stepPath, togglePlanItem } from '../lib/actions';

const GOAL_KIND: Record<BuildGoal['kind'], string> = { rep: 'Reputation', item: 'Item', currency: 'Currency', other: 'Goal' };
/** Text of inline HTML for accessible names; spoilers stay hidden. */
const plain = (html: string) => html.replace(/<span class="spoiler"[^>]*>[\s\S]*?<\/span>/g, 'hidden name').replace(/<[^>]+>/g, '');

export function BuildView({ m, prog }: GameViewProps) {
  const build = buildOf(m, prog.build);
  const res = useAsync(() => (build ? loadBuild(m.id, build.id) : Promise.resolve(undefined)), [m.id, build?.id]);
  return (
    <GamePage m={m} prog={prog} title="Build">
      <CharacterHeader m={m} prog={prog} build={build} />
      {build
        ? <BuildPlan m={m} prog={prog} build={build} compiled={res.data} />
        : <p class="muted">This character doesn't follow a build. Tap the row above to pick one; its brackets, loot watch, gear plan and goals then show here.</p>}
      <KeepList m={m} prog={prog} />
      {build && (
        <section>
          <h2 class="section-title">Sources</h2>
          <ul class="link-list">
            {build.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer"><span class="ll-title">{s.title}</span>{s.patch && <span class="ll-sub">Patch {s.patch}</span>}</a></li>
            ))}
          </ul>
          {build.online && <p class="muted small">Online at: {build.online}</p>}
        </section>
      )}
    </GamePage>
  );
}

/** Who you're playing as, their build and the pass (difficulty) they're on; opens the character list. */
function CharacterHeader({ m, prog, build }: GameViewProps & { build?: BuildMeta }) {
  const pass = m.phases[currentPhaseIndex(m, prog)]?.pass;
  const passLabel = pass && m.characters?.passes?.find((x) => x.id === pass)?.label;
  return (
    <ul class="link-list character-header">
      <li>
        <a href={`#/g/${m.id}/characters`}>
          <span class="ll-title"><Icon name="user" size={16} /> {activeCharacter(getSave(m.id)).name}</span>
          <span class="ll-sub">{[build?.title ?? 'No build: tap to pick one', passLabel].filter(Boolean).join(' · ')}</span>
        </a>
      </li>
    </ul>
  );
}

function BuildPlan({ m, prog, build, compiled }: GameViewProps & { build: BuildMeta; compiled?: CompiledBuild }) {
  const behind = catchUp(m, prog, build);
  const stage = currentStage(build, prog);
  const bracket = currentBracket(build, prog);
  const bracketHtml = (id: string) => compiled?.brackets.find((x) => x.id === id)?.html;
  return (
    <>
      {build.summary && <p>{build.summary}</p>}
      {build.masteries?.length ? <p class="muted small">{build.masteries.join(' · ')}</p> : null}

      {build.play.length > 0 && <HowToPlay m={m} prog={prog} build={build} compiled={compiled} />}

      {bracket && (
        <section aria-label="Current bracket">
          <h2 class="section-title">Current bracket</h2>
          <BracketRow key={bracket.id} m={m} prog={prog} b={bracket} html={bracketHtml(bracket.id)}
            sub={build.stages.find((s) => s.id === bracket.stage)?.title} />
        </section>
      )}

      {build.loot.length > 0 && <LootWatch m={m} prog={prog} build={build} compiled={compiled} />}

      {build.gear.length > 0 && (
        <section>
          <h2 class="section-title">Gear plan</h2>
          {build.gear.map((slot) => (
            <div key={slot.slot} class="gear-card">
              <h3>{slot.slot}</h3>
              {slot.tiers.map((t, i) => (
                <div key={i} class={`gear-tier ${t.stage === stage ? 'is-current' : ''}`}>
                  <p class="eyebrow">{build.stages.find((s) => s.id === t.stage)?.title ?? t.stage}</p>
                  <p><Html inline html={t.item} m={m} prog={prog} /></p>
                  {t.via && <p class="small">From: <Html inline html={t.via} m={m} prog={prog} /></p>}
                  {t.fallback && <p class="small muted">Fallback: <Html inline html={t.fallback} m={m} prog={prog} /></p>}
                </div>
              ))}
            </div>
          ))}
        </section>
      )}

      {build.goals.length > 0 && (
        <section>
          <h2 class="section-title">Goals</h2>
          {build.goals.map((g) => <GoalRow key={g.id} m={m} prog={prog} g={g} />)}
        </section>
      )}

      {behind.length > 0 && (
        <section>
          <h2 class="section-title">Catch-up</h2>
          <p class="muted small">Steps this build adds behind where you are. Do them, or skip them in the route.</p>
          <ul class="link-list">
            {behind.map((s) => (
              <li key={s.id}><a href={`#${stepPath(m, s)}`}><span class="ll-title">{s.title}</span><span class="ll-sub">{m.phases.find((p) => p.id === s.phase)?.title}</span></a></li>
            ))}
          </ul>
        </section>
      )}

      {build.stages.length > 0 && <Stages m={m} prog={prog} build={build} current={stage} html={bracketHtml} />}
    </>
  );
}

/** A phase's name, or its spoiler-safe name while it's ahead of the player. */
function phaseName(m: GameManifest, prog: GameProgress, id: string) {
  const p = m.phases.find((x) => x.id === id);
  return p ? (phaseOpen(m, prog, id) ? p.title : p.spoilerTitle) : id;
}

/** The loot block for where the player is, open; the others as one-row items that open in place. Not checkable. */
function LootWatch({ m, prog, build, compiled }: GameViewProps & { build: BuildMeta; compiled?: CompiledBuild }) {
  const { earlier, current, later } = lootByPlace(m, prog, build);
  const row = (l: BuildMeta['loot'][number], when: string, open: boolean) => {
    const html = compiled?.loot.find((x) => x.id === l.id)?.html;
    const span = l.from === l.to ? phaseName(m, prog, l.from) : `${phaseName(m, prog, l.from)} – ${phaseName(m, prog, l.to)}`;
    return (
      <details key={l.id} class="plan-row info-row" open={open}>
        <summary class="plan-title"><span class="ll-title">{span}</span><span class="ll-sub">{when}</span></summary>
        <div class="plan-body">{html === undefined ? <Loading /> : <Html html={html} m={m} prog={prog} />}</div>
      </details>
    );
  };
  return (
    <section>
      <h2 class="section-title">Loot watch</h2>
      {current ? row(current, 'Now', true) : <p class="muted small">Nothing to watch for on this stretch of the route.</p>}
      {earlier.map((l) => row(l, 'Earlier', false))}
      {later.map((l) => row(l, 'Later', false))}
    </section>
  );
}

/** How to play the build: the current stage's block open; the every-stage block and other stages' as one-row items. Not checkable. */
function HowToPlay({ m, prog, build, compiled }: GameViewProps & { build: BuildMeta; compiled?: CompiledBuild }) {
  return (
    <section>
      <h2 class="section-title">How to play</h2>
      {playByStage(build, prog).map(({ play, open, when }) => {
        const html = compiled?.play.find((x) => x.id === play.id)?.html;
        return (
          <details key={play.id} class="plan-row info-row" open={open}>
            <summary class="plan-title">
              <span class="ll-title">{play.stage ? build.stages.find((s) => s.id === play.stage)?.title ?? play.stage : 'Every stage'}</span>
              {when && <span class="ll-sub">{when}</span>}
            </summary>
            <div class="plan-body">{html === undefined ? <Loading /> : <Html html={html} m={m} prog={prog} />}</div>
          </details>
        );
      })}
    </section>
  );
}

/** Items worth stashing for future builds: from the player's place on, or all of them. Kept is ticked once per game. */
function KeepList({ m, prog }: GameViewProps) {
  const [all, setAll] = useState(false);
  if (!m.keep?.length) return null;
  const items = keepItems(m, prog, !all);
  const total = all ? items.length : keepItems(m, prog, false).length;
  return (
    <section>
      <h2 class="section-title">Keep for later builds</h2>
      <p class="muted small">{all ? 'The whole list.' : 'From where you are on.'} Tick an item once it's in your stash; every character shares the ticks.</p>
      {items.map((k) => <KeepRow key={k.id} m={m} prog={prog} k={k} />)}
      {!items.length && <p class="muted small">Nothing more to keep from here on.</p>}
      {(all || total > items.length) && (
        <button class="btn block keep-toggle" onClick={() => setAll(!all)}>{all ? 'Show only what’s ahead' : `Show all (${total})`}</button>
      )}
    </section>
  );
}

function KeepRow({ m, prog, k }: GameViewProps & { k: KeepItem }) {
  const phase = keepPhase(m, k);
  const open = phaseOpen(m, prog, phase);
  const step = m.steps[k.where];
  const where = open && step ? step.title : phaseName(m, prog, phase);
  return (
    <PlanRow
      done={prog.kept[k.id]?.status === 'done'} label={plain(k.item)} verb="kept"
      title={<Html inline html={k.item} m={m} prog={prog} />} sub={[k.group, where].filter(Boolean).join(' · ')}
      onToggle={() => togglePlanItem(m.id, 'keep', k.id)}
    >
      <p><Html inline html={k.why} m={m} prog={prog} /></p>
      {k.source && <p class="small">From: <Html inline html={k.source} m={m} prog={prog} /></p>}
      {open && <p class="small"><a href={step ? `#${stepPath(m, step)}` : `#/g/${m.id}/p/${phase}`}>{where}</a></p>}
    </PlanRow>
  );
}

function GoalRow({ m, prog, g }: { m: GameManifest; prog: GameProgress; g: BuildGoal }) {
  const by = g.by && (m.steps[g.by]?.title ?? m.phases.find((p) => p.id === g.by)?.title);
  const overdue = goalOverdue(m, prog, g);
  return (
    <PlanRow
      done={prog.goals[g.id]?.status === 'done'} label={plain(g.target)} warn={overdue}
      title={<Html inline html={g.target} m={m} prog={prog} />}
      sub={[GOAL_KIND[g.kind], by && `${overdue ? 'Overdue: by' : 'By'} ${by}`].filter(Boolean).join(' · ')}
      onToggle={() => togglePlanItem(m.id, 'goal', g.id)}
    >
      {(g.unlocks || g.steps?.length) && (
        <>
          {g.unlocks && <p>Unlocks: <Html inline html={g.unlocks} m={m} prog={prog} /></p>}
          {g.steps?.map((id) => m.steps[id] && <p key={id}><a href={`#${stepPath(m, m.steps[id])}`}>{m.steps[id].title}</a></p>)}
        </>
      )}
    </PlanRow>
  );
}

function Stages({ m, prog, build, current, html }: GameViewProps & { build: BuildMeta; current?: string; html: (id: string) => string | undefined }) {
  return (
    <section>
      <h2 class="section-title">Stages</h2>
      {build.stages.map((st) => {
        const brackets = build.brackets.filter((b) => b.stage === st.id);
        const done = brackets.filter((b) => prog.steps[b.id]?.status === 'done').length;
        return (
          <details key={st.id} class="stage" open={st.id === current}>
            <summary>
              <span class="ll-title">{st.title}</span>
              <span class="ll-sub">From {st.from.replace(/^goal:(.+)$/, (_, id) => plain(build.goals.find((g) => g.id === id)?.target ?? id))}
                {brackets.length > 0 && ` · ${done}/${brackets.length} brackets`}
                {!stageStarted(build, prog, st.id) && ' · not started'}</span>
            </summary>
            {brackets.map((b) => <BracketRow key={b.id} m={m} prog={prog} b={b} html={html(b.id)} />)}
          </details>
        );
      })}
    </section>
  );
}

function BracketRow({ m, prog, b, html, sub }: { m: GameManifest; prog: GameProgress; b: BuildMeta['brackets'][number]; html?: string; sub?: string }) {
  return (
    <PlanRow
      done={prog.steps[b.id]?.status === 'done'} label={`Levels ${b.levels}`} title={`Levels ${b.levels}`} sub={sub}
      onToggle={() => togglePlanItem(m.id, 'bracket', b.id)}
    >
      {html === undefined ? <Loading /> : <Html html={html} m={m} prog={prog} />}
    </PlanRow>
  );
}
