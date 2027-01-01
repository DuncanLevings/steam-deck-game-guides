// Games with tracks: the goals beside the story path, the recommended power order, and "What now?".
import { useState } from 'preact/hooks';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import { RouteSwitch } from '../components/RouteSwitch';
import { stepPath } from '../lib/actions';
import { stepOpen } from '../lib/content';
import { useReadingPlace } from '../lib/reading';
import { buildOf } from '../lib/route';
import { nextUpgrade, powerDone, powerOrder, powerStep, suggestions, trackView, type TrackGroup, type TrackView } from '../lib/track-plan';

const GROUPS: [TrackGroup, string][] = [['active', 'Active'], ['open', 'Open'], ['locked', 'Not open yet'], ['finished', 'Finished']];

export function GoalsView({ m, prog }: GameViewProps) {
  useReadingPlace(m.id, true);
  const tracks = m.tracks!.list.map((t) => trackView(m, prog, t));
  return (
    <GamePage m={m} prog={prog} title={m.title} fab>
      <RouteSwitch m={m} view="goals" />
      <NextUpgrade m={m} prog={prog} />
      {GROUPS.map(([group, label]) => {
        const rows = tracks.filter((t) => t.group === group);
        return rows.length > 0 && (
          <section key={group}>
            <h2 class="section-title">{label}</h2>
            <ul class="phase-list">{rows.map((v) => <li key={v.track.id}><TrackRow m={m} v={v} /></li>)}</ul>
          </section>
        );
      })}
    </GamePage>
  );
}

function TrackRow({ m, v }: { m: GameViewProps['m']; v: TrackView }) {
  const { track, stats } = v;
  const href = `#/g/${m.id}/t/${track.id}`;
  if (v.group === 'locked') {
    return (
      <a class="phase-row locked" href={href}>
        <Icon name="lock" size={18} />
        <span class="phase-main"><span class="phase-title">{track.spoilerTitle}</span><span class="phase-summary">Opens with {track.opens}</span></span>
      </a>
    );
  }
  const settled = stats.done + stats.skipped;
  const sub = v.group === 'finished' ? undefined
    : v.next ? `${v.paused ? 'Paused · ' : v.enough ? 'Good enough for now · ' : ''}Next: ${v.next.title}`
    : v.waiting ? 'More opens later in the story' : 'Only steps saved for later are left';
  return (
    <a class={`phase-row ${v.group === 'finished' ? 'complete' : ''}`} href={href}>
      <span class="phase-main"><span class="phase-title">{track.title}</span>{sub && <span class="phase-summary">{sub}</span>}</span>
      <span class="phase-count" aria-label={`${settled} of ${stats.total} steps`}>
        {v.group === 'finished' ? <Icon name="check" /> : `${settled}/${stats.total}`}
        <ProgressBar mini pct={stats.total ? Math.round((settled / stats.total) * 100) : 0} complete={v.group === 'finished'} />
      </span>
    </a>
  );
}

function NextUpgrade({ m, prog }: GameViewProps) {
  if (!m.tracks!.power.length) return null;
  const up = nextUpgrade(m, prog, buildOf(m, prog.build));
  return (
    <section class="hero next-upgrade">
      <h2 class="section-title">Next upgrade</h2>
      {up ? (
        <>
          <p class="upgrade-title"><Html inline html={up.line.title} m={m} prog={prog} /></p>
          <p class="muted"><Html inline html={up.line.why} m={m} prog={prog} /></p>
        </>
      ) : <p class="muted">Nothing new to get yet. Follow the story, and the next upgrade shows here when it opens.</p>}
      <div class="btn-row">
        {up && <a class="btn primary" href={`#${stepPath(m, up.step)}`}><Icon name="next" size={18} /> Go to step</a>}
        <a class="btn" href={`#/g/${m.id}/power`}>Show the whole order</a>
      </div>
    </section>
  );
}

export function PowerView({ m, prog }: GameViewProps) {
  useReadingPlace(m.id, true);
  const build = buildOf(m, prog.build);
  const next = nextUpgrade(m, prog, build)?.line.id;
  let n = 0;
  return (
    <GamePage m={m} prog={prog} title="Power order" back={`/g/${m.id}/goals`} fab>
      {m.tracks!.powerIntro && <Html html={m.tracks!.powerIntro} m={m} prog={prog} />}
      {powerOrder(m, build).filter((st) => st.lines.length).map((st) => (
        <section key={st.title}>
          <h2 class="section-title">{st.title}</h2>
          <ol class="power-list">
            {st.lines.map((l) => {
              const done = powerDone(prog, l);
              const step = powerStep(m, prog, l) ?? (done ? l.steps.map((id) => m.steps[id]).find((s) => stepOpen(m, prog, s)) : undefined);
              return (
                <li key={l.id} class={`power-line ${done ? 'is-done' : l.id === next ? 'is-next' : ''}`}>
                  <span class="power-mark" aria-label={done ? 'Done' : step ? 'Open' : 'Not open yet'}>{(n += 1) && done ? <Icon name="check" size={18} /> : step ? n : <Icon name="lock" size={16} />}</span>
                  <div>
                    <p class="upgrade-title"><Html inline html={l.title} m={m} prog={prog} /></p>
                    <p class="small"><Html inline html={l.why} m={m} prog={prog} /></p>
                    <p class="small muted">Good enough: <Html inline html={l.until} m={m} prog={prog} /></p>
                    {step && !done && <p class="small"><a href={`#${stepPath(m, step)}`}>{step.title}</a></p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </GamePage>
  );
}

const KIND = { upgrade: 'Next upgrade', story: 'Next in the story', other: '' };

export function NowView({ m, prog }: GameViewProps) {
  useReadingPlace(m.id, true);
  const { now, nowNotes } = m.tracks!;
  const [at, setAt] = useState(0);
  const items = suggestions(m, prog, now[at]?.lines ?? [], buildOf(m, prog.build));
  return (
    <GamePage m={m} prog={prog} title={m.title} fab>
      <RouteSwitch m={m} view="now" />
      <h2 class="section-title">How long do you have?</h2>
      <div class="chips now-chips" role="group" aria-label="Session length">
        {now.map((s, i) => <button key={s.title} class={`chip ${i === at ? 'active' : ''}`} aria-pressed={i === at} onClick={() => setAt(i)}>{s.title}</button>)}
      </div>
      <ol class="now-list">
        {items.map((x) => (
          <li key={x.title} class="now-item">
            {KIND[x.kind] && <p class="eyebrow">{KIND[x.kind]}</p>}
            <p class="upgrade-title"><Html inline html={x.title} m={m} prog={prog} /></p>
            {x.text && <p><Html inline html={x.text} m={m} prog={prog} /></p>}
            {x.step && stepOpen(m, prog, x.step) && <a class="btn small" href={`#${stepPath(m, x.step)}`}><Icon name="next" size={16} /> Go to step</a>}
          </li>
        ))}
      </ol>
      {!items.length && <p class="muted">Nothing left on this list. Pick a goal instead.</p>}
      {nowNotes && <Html html={nowNotes} m={m} prog={prog} />}
    </GamePage>
  );
}
