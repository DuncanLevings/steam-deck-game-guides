// A walkthrough step: check circle, title, badges. Tap to expand, long-press for actions,
// swipe left = done, swipe right = skip. Every gesture also has a visible button.
import { useEffect, useRef } from 'preact/hooks';
import type { GameManifest, StepMeta } from '../content-types';
import { received, type GameProgress } from '../lib/store';
import { activeVerify, skipImpacts, unmetRequires } from '../lib/content';
import { changeStepStatus, pickOption, stepPath } from '../lib/actions';
import { buildOf, pickKey } from '../lib/route';
import { tieInOf, type TieIn } from '../lib/build-plan';
import { useGestures, SWIPE_THRESHOLD } from '../lib/gestures';
import { openSheet } from '../lib/ui';
import { Html } from './Html';
import { Icon } from './Icon';
import { Badges } from './Badges';

interface Props {
  m: GameManifest;
  prog: GameProgress;
  s: StepMeta;
  titleHtml: string;
  html: string;
  /** The build's note on this step, once its file is loaded. */
  noteHtml?: string;
  expanded: boolean;
  onToggle: () => void;
  /** Called when the step becomes done/skipped/later (by any route: button, swipe, sheet), not on mount. */
  onFinished: () => void;
  highlight?: boolean;
  /** The route's current step: marked "you are here". */
  current?: boolean;
  /** Set on an area's last step (the area's title): flagged so the player knows the area ends with it. */
  endsArea?: string;
}

/** On an area's last step the flag already says "last", so a leading "Last" in its `at` is dropped. */
function atText(at: string | undefined, endsArea?: string): string | undefined {
  if (!at || !endsArea) return at;
  const rest = at.replace(/^last\b[\s:,;]*/i, '');
  return rest ? rest[0].toUpperCase() + rest.slice(1) : undefined;
}

export function StepCard({ m, prog, s, titleHtml, html, noteHtml, expanded, onToggle, onFinished, highlight, current, endsArea }: Props) {
  const status = prog.steps[s.id]?.status;
  const at = atText(s.at, endsArea);
  const tie = tieInOf(buildOf(m, prog.build), s.id);

  const prevStatus = useRef(status);
  useEffect(() => {
    if (!received.has(prog) && status && status !== prevStatus.current) onFinished();
    prevStatus.current = status;
  }, [status]);

  const openActions = () => openSheet({ kind: 'step', game: m.id, step: s.id, phase: s.phase });
  const { dx, handlers } = useGestures({
    onTap: onToggle,
    onLongPress: openActions,
    onSwipe: (dir) => changeStepStatus(m, s, dir === 'left' ? 'done' : 'skipped'),
  });
  const swipeClass = dx === 0 ? '' : `${dx < 0 ? 'done' : 'skip'}${Math.abs(dx) >= SWIPE_THRESHOLD ? '' : '-pre'}`;

  return (
    <article id={`step-${s.id}`} class={`step ${status ? `is-${status}` : ''} ${expanded ? 'is-open' : ''} ${highlight ? 'is-target' : ''} ${current ? 'is-current' : ''} ${endsArea ? 'is-area-end' : ''}`}>
      <div class={`swipe-bg ${swipeClass}`} aria-hidden="true">
        <span><Icon name="skip" /> Skip</span>
        <span>Done <Icon name="check" /></span>
      </div>
      <header class="step-head" style={dx ? { transform: `translateX(${dx}px)` } : undefined}>
        <button
          class="check" aria-pressed={status === 'done'}
          aria-label={status === 'done' ? `Undo done: ${s.title}` : `Mark done: ${s.title}`}
          onClick={() => changeStepStatus(m, s, status === 'done' ? null : 'done')}
        >
          {status === 'done' && <Icon name="check" />}
          {status === 'skipped' && <Icon name="skip" size={18} />}
          {status === 'later' && <Icon name="clock" size={18} />}
        </button>
        <div
          class="step-title-area" role="button" tabIndex={0} aria-expanded={expanded} {...handlers}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(); } }}
        >
          <h3 class="step-title"><Html inline html={titleHtml} m={m} prog={prog} /></h3>
          {endsArea && <p class="step-ends"><Icon name="pin" size={13} /> Last step in {endsArea}</p>}
          {at && <p class="step-at"><Icon name="clock" size={13} /> {at}</p>}
          <Badges m={m} s={s} status={status} terms={prog.terms} tied={!!tie} />
        </div>
        <button class="icon-btn step-more" aria-label="Step actions" onClick={openActions}>
          <Icon name="more" />
        </button>
      </header>
      {expanded && <StepBody m={m} prog={prog} s={s} html={html} status={status} tie={tie} noteHtml={noteHtml} />}
    </article>
  );
}

/** What the character's build wants from this shared step: items it uses, goals due here, and its note. */
function BuildTie({ m, prog, tie, noteHtml }: { m: GameManifest; prog: GameProgress; tie: TieIn; noteHtml?: string }) {
  const word = m.tracks ? 'Target' : 'Goal';
  return (
    <div class="build-tie" role="note" aria-label="For your build">
      <p class="eyebrow"><Icon name="user" size={13} /> For your build</p>
      {tie.uses.map((u, i) => <p key={i}>{u.slot && <strong>{u.slot}: </strong>}<Html inline html={u.item} m={m} prog={prog} /></p>)}
      {tie.goals.map((g) => <p key={g.id}><strong>{prog.goals[g.id]?.status === 'done' ? `${word} reached` : `${word} due here`}: </strong><Html inline html={g.target} m={m} prog={prog} /></p>)}
      {noteHtml && <Html html={noteHtml} m={m} prog={prog} />}
    </div>
  );
}

function StepBody({ m, prog, s, html, status, tie, noteHtml }: { m: GameManifest; prog: GameProgress; s: StepMeta; html: string; status?: string; tie?: TieIn; noteHtml?: string }) {
  const impacts = skipImpacts(m, prog, s.id);
  const missingReqs = unmetRequires(m, prog, s);
  const verify = activeVerify(s, prog.terms);
  const showIfSkipped = s.ifSkipped && s.priority !== 'required';
  const build = buildOf(m, prog.build);
  const suggestedSkip = !status && build?.skip.find((x) => x.step === s.id);

  return (
    <div class="step-body">
      {impacts.map((i) => (
        <div class="impact" key={i.id}><strong>You skipped “{i.title}”.</strong> {i.ifSkipped}</div>
      ))}
      {missingReqs.length > 0 && (
        <div class="callout callout-warn">
          Do first: {missingReqs.map((r, i) => (
            <span key={r.id}>{i > 0 && ', '}<a href={`#${stepPath(m, r)}`}>{r.title}</a></span>
          ))}
        </div>
      )}
      {s.missable && <div class="callout callout-missable"><strong>Missable:</strong> {s.missable}</div>}
      {s.risk && <div class="callout callout-danger"><strong>Risk:</strong> {s.risk}</div>}
      {suggestedSkip && <div class="callout callout-tip"><strong>Build: skip.</strong> {suggestedSkip.why}</div>}
      {verify && (
        <details class="verify-note">
          <summary><Icon name="help" size={16} /> Unverified<span class="verify-hint">: tap for details</span></summary>
          <p>{verify}</p>
        </details>
      )}
      {s.learn?.length ? <LearnChips m={m} learn={s.learn} /> : null}
      {tie && <BuildTie m={m} prog={prog} tie={tie} noteHtml={noteHtml} />}
      <Html html={html} m={m} prog={prog} />
      {s.choice && <ChoiceButtons m={m} prog={prog} s={s} />}
      {(s.grants || showIfSkipped) && (
        <dl class="step-meta">
          {s.grants && <><dt>Gives</dt><dd>{s.grants}</dd></>}
          {showIfSkipped && <><dt>If skipped</dt><dd>{s.ifSkipped}</dd></>}
        </dl>
      )}
      <div class="step-actions">
        {!status && <button class="btn quiet" onClick={() => changeStepStatus(m, s, 'skipped')}>Skip</button>}
        {!status && <button class="btn quiet" onClick={() => changeStepStatus(m, s, 'later')}>Later</button>}
        {status && <button class="btn quiet" onClick={() => changeStepStatus(m, s, null)}>{status === 'later' ? 'Resume' : 'Reset'}</button>}
        {status !== 'done' && !s.choice && <button class="btn primary" onClick={() => changeStepStatus(m, s, 'done')}><Icon name="check" size={18} /> Done</button>}
      </div>
    </div>
  );
}

/** One full-width button per option; the build's pick is marked and comes first. */
function ChoiceButtons({ m, prog, s }: { m: GameManifest; prog: GameProgress; s: StepMeta }) {
  const choice = m.characters?.choices?.find((c) => c.id === s.choice);
  const key = pickKey(m, s);
  if (!choice || !key) return null;
  const build = buildOf(m, prog.build);
  const suggested = build?.picks[key];
  const picked = prog.steps[s.id]?.status === 'done' ? prog.picks[key] : undefined;
  const options = [...choice.options].sort((a, b) => Number(b.id === suggested) - Number(a.id === suggested));
  return (
    <div class="choice-options" role="group" aria-label={choice.label}>
      {options.map((o) => (
        <button key={o.id} class={`btn block choice-option ${picked === o.id ? 'primary' : ''}`} aria-pressed={picked === o.id} onClick={() => pickOption(m, s, o.id)}>
          {picked === o.id && <Icon name="check" size={18} />} {o.label}
          {o.id === suggested && <span class="badge b-build"><Icon name="user" size={13} /> {build!.title}</span>}
        </button>
      ))}
    </div>
  );
}

function LearnChips({ m, learn }: { m: GameManifest; learn: string[] }) {
  const topicOf = (l: string) => l.replace(/^hb:/, '').split('#')[0];
  return (
    <div class="learn-links">
      {learn.map((l) => {
        const [topic, anchor] = l.replace(/^hb:/, '').split('#');
        const topicTitle = m.handbook.find((h) => h.id === topic)?.title ?? topic;
        // Two links into one topic would read the same, so name the section.
        const repeated = anchor && learn.filter((x) => topicOf(x) === topic).length > 1;
        const section = repeated ? anchor.replace(/-/g, ' ') : '';
        const title = section ? `${topicTitle}: ${section[0].toUpperCase()}${section.slice(1)}` : topicTitle;
        return (
          <button key={l} class="learn-link" onClick={() => openSheet({ kind: 'hb', game: m.id, topic, anchor })}>
            <Icon name="book" size={15} /> Read first: {title}
          </button>
        );
      })}
    </div>
  );
}
