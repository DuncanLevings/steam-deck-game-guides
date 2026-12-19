// Steam Deck controller (Gamepad API, standard mapping) and the keys a Steam Input layout sends.
// On a phase page the D-pad or left stick moves between steps, reading through long open steps first:
// A ticks the selected step, X opens or closes it, Y opens its actions. Everywhere else (other pages,
// sheets, dialogs) the D-pad moves through the buttons and links in reading order and A presses one.
// B closes a sheet or goes back, L1/R1 page, Start (Menu) goes to the current step, Select (View)
// opens search, and the right stick scrolls.
// Keys: arrows, Enter, Space, Y, Escape, N, S, Page Up/Down (native).
import { signal } from '@preact/signals';
import { closeSheet, sheet } from './ui';

type Action = 'prev' | 'next' | 'left' | 'right' | 'tick' | 'open' | 'actions' | 'pageUp' | 'pageDown' | 'back' | 'current' | 'search';

/** True while the controller (or its keys) was the last input; touching the screen clears it. Shows the button hints. */
export const padActive = signal(false);

// Standard-mapping button indexes.
const BUTTONS: [number, Action][] = [
  [0, 'tick'], [1, 'back'], [2, 'open'], [3, 'actions'], [4, 'pageUp'], [5, 'pageDown'],
  [8, 'search'], [9, 'current'], [12, 'prev'], [13, 'next'], [14, 'left'], [15, 'right'],
];
const KEYS: Record<string, Action> = {
  ArrowUp: 'prev', ArrowDown: 'next', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'tick', ' ': 'open',
  y: 'actions', Escape: 'back', n: 'current', s: 'search',
};
const REPEATS = new Set<Action>(['prev', 'next', 'left', 'right', 'pageUp', 'pageDown']);
const STICK = 0.6;
const SCROLL_DEAD = 0.2;
const SCROLL_SPEED = 1600; // px per second at full tilt
const REPEAT_DELAY = 350;
const REPEAT_EVERY = 120;
// A data attribute, because Preact rewrites the class list when an element re-renders.
const SELECTED = 'data-selected';
// Shown once the phase is complete; the selection moves to it after the last step.
const NEXT_PHASE = '.next-phase';
// Overlays that take the controller while they are up, topmost first.
const MODALS = '.celebrate, .intro, .image-viewer, .sheet';
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

let selected: HTMLElement | null = null;
/** The page selection held while a sheet or dialog is up, restored when it closes. */
let behind: HTMLElement | null = null;

const modal = () => document.querySelector<HTMLElement>(MODALS);

function steps() {
  // Steps in a collapsed area stay in the page but take no space.
  return [...document.querySelectorAll<HTMLElement>('.step')].filter(el => el.getClientRects().length);
}

/** Phase pages move step by step; everything else moves through its controls. */
const stepMode = () => !modal() && steps().length > 0;

const nextPhase = () => document.querySelector<HTMLElement>(NEXT_PHASE);
const isNextPhase = (el: HTMLElement | null) => !!el?.matches(NEXT_PHASE);
const isStep = (el: HTMLElement | null) => !!el?.matches('.step');

function select(el: HTMLElement) {
  selected?.removeAttribute(SELECTED);
  selected = el;
  el.setAttribute(SELECTED, '');
  (isStep(el) ? el.querySelector<HTMLElement>('.step-title-area') : el)?.focus({ preventScroll: true });
  el.scrollIntoView({ block: 'nearest' });
}

function clearSelection() {
  selected?.removeAttribute(SELECTED);
  selected = null;
  behind = null;
  padActive.value = false;
}

// ---------- scrolling ----------

/** The scrolling area: a sheet's body, the image viewer, or the page. */
function scroller(): HTMLElement | null {
  return modal()?.querySelector<HTMLElement>('.sheet-body, .viewer-scroll') ?? null;
}

/** The visible band of the scrolling area, below the page's top bar. */
function viewBand(box: HTMLElement | null) {
  if (box) {
    const r = box.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: r.height };
  }
  const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
  return { top, bottom: innerHeight, height: innerHeight - top };
}

function scrollStep(top: number) {
  const box = scroller();
  if (box) box.scrollBy({ top });
  else scrollBy({ top });
}

function canScroll(dir: 1 | -1) {
  const box = scroller();
  const [pos, max] = box
    ? [box.scrollTop, box.scrollHeight - box.clientHeight]
    : [scrollY, document.documentElement.scrollHeight - innerHeight];
  return dir > 0 ? pos < max - 2 : pos > 2;
}

function page(dir: 1 | -1) {
  scrollStep(dir * viewBand(scroller()).height * 0.8);
}

// ---------- phase pages: step by step ----------

/** The selected step if it is still on screen, else the first step in view. */
function current(list: HTMLElement[]) {
  if (selected && list.includes(selected)) return selected;
  if (behind?.isConnected && list.includes(behind)) return behind;
  return list.find(el => el.getBoundingClientRect().bottom > innerHeight * 0.2) ?? list[0];
}

function moveStep(dir: 1 | -1) {
  const list = steps();
  // From the next-phase button, Up goes back to the last step.
  if (isNextPhase(selected) && selected!.isConnected) return dir < 0 ? select(list[list.length - 1]) : undefined;
  const at = current(list);
  if (at !== selected) return select(at);
  // Read through a long open step before jumping past it.
  const rect = at.getBoundingClientRect();
  const top = parseFloat(getComputedStyle(at).scrollMarginTop) || 0; // clears the sticky bars
  if (dir > 0 ? rect.bottom > innerHeight - 8 : rect.top < top - 8) return scrollBy({ top: dir * innerHeight * 0.4 });
  const next = list[list.indexOf(at) + dir] ?? (dir > 0 ? nextPhase() : null);
  if (next) select(next);
  else scrollBy({ top: dir * innerHeight * 0.4 }); // reach the page's header or footer
}

/** Ticking opens the next unfinished step, so the selection follows it; after the phase's last
 * step it moves to the Continue button. An untick stays put. */
function tick(at: HTMLElement) {
  const wasDone = at.classList.contains('is-done');
  at.querySelector<HTMLElement>('.check')?.click();
  if (wasDone) return;
  // Wait for the re-render: the finished step closes, the next one opens, a finished area may fold.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const following = steps().filter(el => at.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    const next = following.find(el => el.classList.contains('is-open')) ?? following.find(el => !el.classList.contains('is-done'));
    if (next) select(next);
    else waitFor(nextPhase, performance.now() + RENDER_WAIT);
  }));
}

// Elements that appear a little after the action that causes them (Continue, a sheet's buttons).
const RENDER_WAIT = 600;
function waitFor(find: () => HTMLElement | null | undefined, until: number) {
  const el = find();
  if (el) select(el);
  else if (performance.now() < until) requestAnimationFrame(() => waitFor(find, until));
}

function runStep(action: Action) {
  if (isNextPhase(selected) && selected!.isConnected) {
    if (action === 'tick' || action === 'open') selected!.click();
    return;
  }
  const at = current(steps());
  if (at !== selected) select(at);
  if (action === 'tick') return tick(at);
  if (action === 'actions') {
    behind = at;
    at.querySelector<HTMLElement>('.step-more')?.click();
    return waitFor(firstInNewModal(null), performance.now() + RENDER_WAIT);
  }
  // The title area opens on Enter, the same path as a keyboard user.
  at.querySelector('.step-title-area')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
}

// ---------- everything else: control by control ----------

function focusables(root: HTMLElement | null) {
  return [...(root ?? document.body).querySelectorAll<HTMLElement>(FOCUSABLE)].filter(el =>
    el.getClientRects().length && !el.closest('[inert], [aria-hidden="true"], .sheet-handle')
    // Behind an overlay, only the overlay counts.
    && (root || !el.closest(MODALS)));
}

function inBand(el: HTMLElement, band: { top: number; bottom: number }) {
  const r = el.getBoundingClientRect();
  return r.bottom > band.top + 4 && r.top < band.bottom - 4;
}

function moveFocus(dir: 1 | -1) {
  const root = modal();
  const list = focusables(root);
  const box = scroller();
  const band = viewBand(box);
  const area = box ?? document.querySelector<HTMLElement>('main') ?? document.body;
  const at = selected && list.includes(selected) ? selected : null;
  if (!at) {
    // Start from what's on screen, preferring the content over the bars around it.
    const restore = !root && behind?.isConnected && list.includes(behind) ? behind : null;
    if (!root) behind = null;
    const first = restore ?? list.find(el => area.contains(el) && inBand(el, band)) ?? list.find(el => inBand(el, band)) ?? list[0];
    if (first) select(first);
    else scrollStep(dir * band.height * 0.4);
    return;
  }
  const next = list[list.indexOf(at) + dir];
  // Read through the content before leaving it: scroll while the next control is off screen,
  // or lies outside the scrolling area (the top bar, the rail) and there is more to read.
  const offScreen = next && area.contains(next) && !inBand(next, band);
  const leaving = !next || !area.contains(next);
  if ((offScreen || leaving) && canScroll(dir)) return scrollStep(dir * band.height * 0.4);
  if (next) select(next);
}

function press() {
  const el = selected?.isConnected ? selected : null;
  if (!el) return moveFocus(1);
  const wasModal = modal();
  // Remembered so closing a sheet this press opens returns here.
  if (!wasModal) behind = el;
  el.click();
  // A press that opens a sheet moves the selection into it once it has rendered.
  waitFor(firstInNewModal(wasModal), performance.now() + RENDER_WAIT);
}

/** The first control of a sheet or dialog other than `was`, once one is up and has rendered its controls. */
function firstInNewModal(was: HTMLElement | null) {
  return () => {
    const now = modal();
    return now && now !== was ? focusables(now)[0] : null;
  };
}

// ---------- shared actions ----------

function back() {
  if (sheet.value) return closeSheet();
  const overlay = modal();
  if (overlay?.matches('.celebrate')) return overlay.click();
  if (overlay) return;
  document.querySelector<HTMLElement>('.topbar button[aria-label="Back"]')?.click();
}

/** Start: the Next button where there is one, else the step you are on (or Continue, once the phase is done). */
function goCurrent() {
  const fab = document.querySelector<HTMLElement>('.fab, .continue-card');
  if (fab) return fab.click();
  const target = document.querySelector<HTMLElement>('.step.is-current') ?? nextPhase();
  if (target) select(target);
}

function run(action: Action) {
  padActive.value = true;
  if (action === 'back') return back();
  if (modal()) {
    if (action === 'current' || action === 'search' || action === 'actions') return;
  } else {
    if (behind && !behind.isConnected) behind = null;
    if (action === 'current') return goCurrent();
    if (action === 'search') return document.querySelector<HTMLElement>('.topbar button[aria-label="Search"]')?.click();
  }
  if (action === 'pageUp' || action === 'pageDown') return page(action === 'pageUp' ? -1 : 1);
  if (stepMode()) {
    if (action === 'prev' || action === 'next') return moveStep(action === 'prev' ? -1 : 1);
    if (action === 'left' || action === 'right') return;
    return runStep(action);
  }
  if (action === 'actions') return;
  if (action === 'prev' || action === 'left') return moveFocus(-1);
  if (action === 'next' || action === 'right') return moveFocus(1);
  press();
}

// ---------- returning to the guide ----------

/** Back from the game: mark the current step if it is on screen, else the first step in view. Never scrolls. */
function onReturn() {
  if (!stepMode()) return;
  const list = steps();
  const here = document.querySelector<HTMLElement>('.step.is-current');
  const band = viewBand(null);
  const target = (here && inBand(here, band) ? here : null)
    ?? (selected && list.includes(selected) && inBand(selected, band) ? selected : null)
    ?? list.find(el => inBand(el, band));
  if (!target) return;
  selected?.removeAttribute(SELECTED);
  selected = target;
  target.setAttribute(SELECTED, '');
  target.querySelector<HTMLElement>('.step-title-area')?.focus({ preventScroll: true });
}

// ---------- input ----------

const held = new Map<Action, number>();
let lastFrame = 0;

function poll(now: number) {
  const pad = navigator.getGamepads().find(p => p?.mapping === 'standard');
  if (!pad) return;
  const down = new Set<Action>();
  for (const [i, action] of BUTTONS) if (pad.buttons[i]?.pressed) down.add(action);
  const y = pad.axes[1] ?? 0;
  if (y < -STICK) down.add('prev');
  if (y > STICK) down.add('next');
  for (const action of held.keys()) if (!down.has(action)) held.delete(action);
  for (const action of down) {
    const due = held.get(action);
    if (due === undefined) {
      held.set(action, now + REPEAT_DELAY);
      run(action);
    } else if (REPEATS.has(action) && now >= due) {
      held.set(action, now + REPEAT_EVERY);
      run(action);
    }
  }
  // Right stick: smooth scrolling, faster the further it's pushed.
  const ry = pad.axes[3] ?? 0;
  const dt = Math.min(now - lastFrame, 50) / 1000;
  if (Math.abs(ry) > SCROLL_DEAD) {
    const tilt = (Math.abs(ry) - SCROLL_DEAD) / (1 - SCROLL_DEAD);
    scrollStep(Math.sign(ry) * tilt * tilt * SCROLL_SPEED * dt);
    padActive.value = true;
  }
}

let polling = false;

function loop(now: number) {
  if (!navigator.getGamepads().some(Boolean)) {
    polling = false;
    held.clear();
    return;
  }
  // Only the window in front reads the pad, so input meant for the game is ignored.
  if (document.hasFocus()) poll(now);
  else held.clear();
  lastFrame = now;
  requestAnimationFrame(loop);
}

function startPolling() {
  if (polling) return;
  polling = true;
  lastFrame = performance.now();
  requestAnimationFrame(loop);
}

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
}

function onKey(e: KeyboardEvent) {
  const action = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  // Untrusted events include the Enter that runStep sends to the title area.
  if (!action || !e.isTrusted || e.altKey || e.ctrlKey || e.metaKey) return;
  if (isTyping(e.target)) {
    const field = e.target as HTMLElement;
    // Leave a field with Escape (keeping it selected), or a one-line field with Up and Down.
    if (action === 'back') { field.blur(); e.preventDefault(); e.stopPropagation(); return; }
    if (!(field.tagName === 'INPUT' && (action === 'prev' || action === 'next'))) return;
  } else if (sheet.value && action === 'back') {
    return; // the sheet closes itself on Escape
  } else if (action === 'tick' || action === 'open') {
    // Enter and Space act on a selection only while focus sits in it; otherwise they keep their usual meaning.
    if (!(selected?.isConnected && selected.contains(document.activeElement))) return;
  }
  if ((action === 'left' || action === 'right') && stepMode()) return;
  e.preventDefault();
  e.stopPropagation();
  run(action);
}

export function watchController() {
  addEventListener('pointerdown', clearSelection, { passive: true });
  // Keys for a Steam Input layout that sends keyboard presses, so nothing depends on Chrome
  // seeing the controller. Capture phase, so Enter ticks instead of the title area opening.
  addEventListener('keydown', onKey, true);
  addEventListener('focus', onReturn);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') onReturn(); });
  if (!('getGamepads' in navigator)) return;
  addEventListener('gamepadconnected', startPolling);
  if (navigator.getGamepads().some(Boolean)) startPolling();
}

/** For Settings → Device info: the controllers Chrome can read, if any. */
export function gamepadNames() {
  if (!('getGamepads' in navigator)) return [];
  return navigator.getGamepads().filter(p => p !== null).map(p => `${p.id} (${p.mapping || 'no standard mapping'})`);
}
