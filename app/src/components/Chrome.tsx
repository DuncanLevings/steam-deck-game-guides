// App chrome: top bar, game navigation (bottom bar, or left rail in wide landscape via CSS),
// "Next" button (floating, or at the foot of the rail), toast and update bar.
import type { ComponentChildren } from 'preact';
import type { GameManifest } from '../content-types';
import { activeCharacter, getSave, type GameProgress } from '../lib/store';
import { goBack, navigate, route } from '../lib/router';
import { hasCharacterChoices, resumeStep } from '../lib/content';
import { stepPath } from '../lib/actions';
import { useEffect, useMemo } from 'preact/hooks';
import { toast, dismissToast, celebration, sheet } from '../lib/ui';
import { padActive } from '../lib/controller';
import { enabled, status } from '../lib/sync';
import { Icon } from './Icon';
import { routeTab } from './RouteSwitch';
import { buildOf } from '../lib/route';
import { goalCounts } from '../lib/build-plan';

interface TopBarProps {
  title: string;
  back?: string; // fallback route when there's no in-app history
  actions?: ComponentChildren;
  meta?: ComponentChildren; // compact status beside the title; shown only in the wide layout
}

export function TopBar({ title, back, actions, meta }: TopBarProps) {
  return (
    <header class="topbar">
      {back !== undefined ? (
        <button class="icon-btn" aria-label="Back" onClick={() => goBack(back)}><Icon name="back" /></button>
      ) : <span class="topbar-spacer" />}
      <div class="topbar-heading">
        <h1 class="topbar-title">{title}</h1>
        {meta && <div class="topbar-meta">{meta}</div>}
      </div>
      <div class="topbar-actions">
        {enabled.value && <button class="sync-chip" aria-label={'Cloud sync · ' + status.value}
          title={status.value} onClick={() => navigate('/settings?sync=1')}>
          {['Pending', 'Syncing', 'Synced'].includes(status.value)
            ? <span aria-hidden="true">Sync {status.value === 'Synced' ? '✓' : '·'}</span>
            : status.value}
        </button>}
        {actions}</div>
    </header>
  );
}

export function GameTopActions({ m, prog }: { m: GameManifest; prog: GameProgress }) {
  return (
    <>
      {hasCharacterChoices(m) && <CharacterChip m={m} />}
      {hasCharacterChoices(m) && <GoalsChip m={m} prog={prog} />}
      {prog.activeMods.length > 0 && (
        <button class="mods-chip" onClick={() => navigate(`/g/${m.id}/settings`)} aria-label="Active mods">
          <Icon name="mod" size={15} /> {prog.activeMods.length}
        </button>
      )}
      <button class="icon-btn" aria-label="Search" onClick={() => navigate(`/g/${m.id}/search`)}><Icon name="search" /></button>
    </>
  );
}

/** Open build goals, in the warning colour (with an icon) when one is overdue. Opens the build view. */
function GoalsChip({ m, prog }: { m: GameManifest; prog: GameProgress }) {
  const build = buildOf(m, prog.build);
  if (!build?.goals.length) return null;
  const { open, overdue } = goalCounts(m, prog, build);
  if (!open) return null;
  const label = `${open} open build ${m.tracks ? 'target' : 'goal'}${open === 1 ? '' : 's'}${overdue ? `, ${overdue} overdue` : ''}`;
  return (
    <button class={`mods-chip goals-chip ${overdue ? 'is-warn' : ''}`} aria-label={label} title={label} onClick={() => navigate(`/g/${m.id}/build`)}>
      <Icon name={overdue ? 'warn' : 'trophy'} size={15} /> {open}
    </button>
  );
}

/** Games with characters: who you're playing as; opens the character list. */
function CharacterChip({ m }: { m: GameManifest }) {
  const name = activeCharacter(getSave(m.id)).name;
  return (
    <button class="mods-chip char-chip" onClick={() => navigate(`/g/${m.id}/characters`)} aria-label={`Character: ${name}. Change character`}>
      <Icon name="user" size={15} /> <span>{name}</span>
    </button>
  );
}

// Build (games with builds, options or choices only): the character's page, with the character list under it.
const TABS = [
  { key: 'route', label: 'Route', icon: 'route', match: ['route', 'phase', 'game', 'goals', 'now', 'power', 'track'] },
  { key: 'build', label: 'Build', icon: 'user', match: ['build', 'characters'] },
  { key: 'hb', label: 'Handbook', icon: 'book', match: ['hbIndex', 'hbTopic'] },
  { key: 'db', label: 'Data', icon: 'data', match: ['dbIndex', 'dbList', 'dbEntry'] },
  { key: 'progress', label: 'Progress', icon: 'chart', match: ['progress'] },
  { key: 'more', label: 'More', icon: 'more', match: ['more', 'notes', 'gameSettings', 'search'] },
];

export function BottomNav({ m }: { m: GameManifest }) {
  const current = route.value.name;
  return (
    <nav class="bottomnav" aria-label="Game sections">
      {TABS.filter((t) => t.key !== 'build' || hasCharacterChoices(m)).map((t) => {
        const active = t.match.includes(current);
        return (
          <a key={t.key} href={`#/g/${m.id}/${t.key === 'route' ? routeTab(m) : t.key}`} class={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
            <Icon name={t.icon} />
            <span>{t.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function NextFab({ m, prog }: { m: GameManifest; prog: GameProgress }) {
  const s = resumeStep(m, prog);
  if (!s) return null;
  return (
    <button class="fab" aria-label={`Next step: ${s.title}`} onClick={() => navigate(stepPath(m, s))}>
      <Icon name="next" /> Next
    </button>
  );
}

const PAD_HINTS: Record<'sheet' | 'phase' | 'game' | 'top', [string, string][]> = {
  sheet: [['A', 'Select'], ['B', 'Close'], ['L1/R1', 'Page']],
  phase: [['A', 'Tick'], ['X', 'Open'], ['Y', 'Actions'], ['B', 'Back'], ['≡', 'Next'], ['⧉', 'Search'], ['L1/R1', 'Page']],
  game: [['A', 'Select'], ['B', 'Back'], ['≡', 'Next'], ['⧉', 'Search'], ['L1/R1', 'Page']],
  top: [['A', 'Select'], ['B', 'Back'], ['≡', 'Continue']],
};

/** What the Deck buttons do here, while the controller is in use (lib/controller.ts). */
export function PadHints() {
  if (!padActive.value) return null;
  const r = route.value;
  const where = sheet.value ? 'sheet' : r.name === 'phase' || r.name === 'track' ? 'phase' : r.params.game ? 'game' : 'top';
  // Outside a game, B goes back only below the library and Start only continues from it.
  const hints = where !== 'top' ? PAD_HINTS[where]
    : PAD_HINTS.top.filter(([b]) => (b === 'B' ? r.name !== 'library' : b === '≡' ? r.name === 'library' : true));
  return (
    <div class="pad-hints" aria-hidden="true">
      {hints.map(([button, label]) => <span key={button}><b>{button}</b>{label}</span>)}
    </div>
  );
}

// Small pill above the nav. Taps pass through it (only its button is clickable), and any tap
// elsewhere dismisses it, so it never blocks the next action.
export function ToastHost() {
  const t = toast.value;
  useEffect(() => {
    if (!t) return;
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('.toast')) dismissToast(); };
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, [t]);
  if (!t) return null;
  return (
    <div class="toast" role="status" key={t.id}>
      <span>{t.msg}</span>
      {t.actionLabel && (
        <button onClick={() => { t.action?.(); dismissToast(); }}>{t.actionLabel}</button>
      )}
    </div>
  );
}

const CONFETTI_COLOURS = ['var(--accent)', 'var(--accent-alt)', 'var(--ok)', 'var(--warn)', 'var(--verify)', '#fff'];

// Shown once when the last open step on the route is done or skipped. Tap anywhere to close.
export function Celebration() {
  const c = celebration.value;
  const pieces = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    '--x': `${(Math.random() - 0.5) * 30}vw`,
    '--r': `${Math.round((Math.random() - 0.5) * 1440)}deg`,
    '--t': `${2.2 + Math.random() * 2}s`,
    '--d': `${Math.random() * 1.2}s`,
    background: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
  })), [c]);
  if (!c) return null;
  const close = () => (celebration.value = null);
  return (
    <div class="celebrate" role="dialog" aria-modal="true" aria-labelledby="celebrate-title" onClick={close}>
      {pieces.map((style, i) => <span key={i} class="confetti" style={style} aria-hidden="true" />)}
      <div class="celebrate-card">
        <span class="trophy"><Icon name="trophy" size={56} /></span>
        <h2 id="celebrate-title">Guide complete!</h2>
        <p>You finished every step of <strong>{c.title}</strong>.</p>
        <p class="muted">{c.done} done{c.skipped ? `, ${c.skipped} skipped` : ''}.</p>
        <button class="btn primary" onClick={close} autoFocus>Nice!</button>
      </div>
    </div>
  );
}

export function Loading() {
  return <div class="loading" aria-busy="true">Loading…</div>;
}

export function ErrorView({ error }: { error: Error }) {
  return (
    <div class="page">
      <div class="callout callout-warn">
        <strong>Couldn't load this.</strong> {error.message}
      </div>
      <a class="btn" href="#/">Back to library</a>
    </div>
  );
}
