// Root: route switch, per-game loading/theming, global overlays (sheets, toast, update bar, intro).
import { useEffect } from 'preact/hooks';
import type { VNode } from 'preact';
import { useRegisterSW } from 'virtual:pwa-register/preact';
import type { GameManifest } from './content-types';
import { viewRevision } from './lib/sync';
import { route, navigate } from './lib/router';
import {
  settings, storageReady, getProgress, updateProgress, updateSettings, type GameProgress,
  initStore, setScope, loadFailed, saveFailed, saving, retrySave,
} from './lib/store';
import { loadManifest, useAsync, nextStep, hasCharacterChoices } from './lib/content';
import { applyTheme } from './lib/theme';
import { stepPath } from './lib/actions';
import { hasStory, trackOf } from './lib/tracks';
import { routeFor } from './lib/route';
import { registrationFailed, updateReady, watchInstallation } from './lib/device';
import { SheetHost } from './components/Sheets';
import { ToastHost, Celebration, Loading, ErrorView, PadHints } from './components/Chrome';
import { Library } from './views/Library';
import { SettingsView, exportBackup } from './views/Settings';
import { HelpView } from './help/Help';
import { Intro } from './help/Intro';
import { RouteIndex } from './views/RouteIndex';
import { PhaseView } from './views/PhaseView';
import { GoalsView, NowView, PowerView } from './views/Goals';
import { TrackPage } from './views/TrackView';
import { HandbookIndex, HandbookTopic } from './views/Handbook';
import { DbIndex, DbList, DbEntryView } from './views/Data';
import { SearchView } from './views/Search';
import { ProgressView } from './views/Progress';
import { NotesView, MoreView, GameSettingsView } from './views/GameMisc';
import { CharactersView } from './views/Characters';
import { BuildView } from './views/BuildView';

/** Routes not worth resuming to. */
const NO_RESUME = new Set(['game', 'step', 'search', 'gameSettings', 'characters']);

export function App() {
  const s = settings.value;
  useEffect(() => {
    document.documentElement.style.fontSize = `${s.fontSize}px`;
    document.documentElement.dataset.variant = s.variant;
    document.documentElement.dataset.cards = s.cardSize;
  }, [s.fontSize, s.variant, s.cardSize]);

  if (loadFailed.value) return (
    <main class="page">
      <h1>Couldn’t read saved progress</h1>
      <p>Check site storage permissions and free space. Your existing data has not been replaced.</p>
      <button class="btn primary" onClick={() => void initStore()}>Retry loading</button>
    </main>
  );
  if (!storageReady.value) return <Loading />;
  const r = route.value;

  return (
    <>
      {r.params.game ? <GameRoute key={r.params.game + viewRevision.value} id={r.params.game} /> : <TopLevel name={r.name} platform={r.params.platform} series={r.params.series} group={r.params.group} />}
      {saveFailed.value && (
        <div class="save-warning" role="alert">
          <span>Changes unsaved. Free space or export before closing.</span>
          <button class="btn" disabled={saving.value} onClick={retrySave}>Retry save</button>
          <button class="btn" onClick={exportBackup}>Export</button>
        </div>
      )}
      <SheetHost />
      <ToastHost />
      <PadHints />
      <Celebration />
      <UpdateBar />
      {!s.seenIntro && <Intro />}
    </>
  );
}

function Redirect({ to }: { to: string }) {
  useEffect(() => navigate(to, { replace: true }), [to]);
  return null;
}

function TopLevel({ name, platform, series, group }: { name: string; platform?: string; series?: string; group?: string }) {
  useEffect(() => applyTheme(), []);
  if (name === 'settings') return <SettingsView />;
  if (name === 'help') return <HelpView />;
  if (name === 'platform' && platform) return <Library platform={platform} />;
  if (name === 'series' && platform && series) return <Library platform={platform} series={series} />;
  if (name === 'versions' && platform && group) return <Library platform={platform} group={group} />;
  if (name !== 'library') return <Redirect to="/" />;
  return <Library />;
}

function GameRoute({ id }: { id: string }) {
  const res = useAsync(() => loadManifest(id), [id]);
  const m = res.data;
  const prog = getProgress(id);
  const r = route.value;

  useEffect(() => {
    if (!m) return;
    applyTheme(m.theme);
    if (settings.value.lastGame !== id) updateSettings({ lastGame: id });
  }, [m]);

  // Remember the last meaningful position for resume.
  useEffect(() => {
    if (m && !NO_RESUME.has(r.name) && prog.lastRoute !== r.path) updateProgress(id, (p) => ({ ...p, lastRoute: r.path }));
    // Games with tracks: Next continues where the player last was, in the story or in a goal.
    if (m?.tracks && (r.name === 'phase' || r.name === 'track')) setScope(id, r.params.track);
  }, [m, r.path]);

  if (res.error) return <ErrorView error={res.error} />;
  if (!m) return <Loading />;
  return renderGameView(m, prog);
}

function renderGameView(shared: GameManifest, saved: GameProgress): VNode {
  // The active character's route: the build's order and steps, and its picks (route.ts).
  const { m, prog } = routeFor(shared, saved);
  const { name, params } = route.value;
  const props = { m, prog };
  switch (name) {
    case 'game': return <Redirect to={resumeTarget(m, prog)} />;
    case 'step': {
      const s = m.steps[params.step];
      return <Redirect to={s ? stepPath(m, s) : `/g/${m.id}/route`} />;
    }
    case 'route': return <RouteIndex {...props} />;
    case 'goals': case 'now': case 'power': case 'track': {
      if (!m.tracks) return <Redirect to={`/g/${m.id}/route`} />;
      if (name === 'track') return <TrackPage key={route.value.path} {...props} trackId={params.track} stepId={params.step} />;
      return name === 'goals' ? <GoalsView {...props} /> : name === 'power' ? <PowerView {...props} /> : <NowView {...props} />;
    }
    case 'phase': {
      const moved = movedToTrack(m, params.phase, params.step);
      if (moved) return <Redirect to={moved} />;
      return <PhaseView key={route.value.path} {...props} phaseId={params.phase} stepId={params.step} />;
    }
    case 'hbIndex': return <HandbookIndex {...props} />;
    case 'hbTopic': return <HandbookTopic key={route.value.path} {...props} topic={params.topic} anchor={params.anchor} />;
    case 'dbIndex': return <DbIndex {...props} />;
    case 'dbList': return <DbList {...props} db={params.db} />;
    case 'dbEntry': return <DbEntryView {...props} db={params.db} entry={params.entry} />;
    case 'search': return <SearchView {...props} />;
    case 'progress': return <ProgressView {...props} />;
    case 'notes': return <NotesView {...props} />;
    case 'more': return <MoreView {...props} />;
    case 'gameSettings': return <GameSettingsView {...props} />;
    case 'characters': return hasCharacterChoices(m) ? <CharactersView {...props} /> : <Redirect to={`/g/${m.id}/route`} />;
    case 'build': return hasCharacterChoices(m) ? <BuildView {...props} /> : <Redirect to={`/g/${m.id}/route`} />;
    default: return <Redirect to={`/g/${m.id}/route`} />;
  }
}

/** Links to a phase page whose step, or every step, belongs to a goal lead to the goal. */
function movedToTrack(m: GameManifest, phaseId: string, stepId?: string): string | undefined {
  if (stepId) return trackOf(m, stepId) && stepPath(m, m.steps[stepId]);
  const phase = m.phases.find((p) => p.id === phaseId);
  return phase && !hasStory(m, phase) ? `/g/${m.id}/t/${trackOf(m, phase.steps[0])!.id}` : undefined;
}

/** Opening a game: mod setup first (if needed), then last position, then first incomplete step. */
function resumeTarget(m: GameManifest, prog: GameProgress): string {
  if (m.mods.length && !prog.modsChosen) return `/g/${m.id}/settings?setup=1`;
  if (prog.lastRoute) return prog.lastRoute;
  const s = nextStep(m, prog);
  return s ? stepPath(m, s) : `/g/${m.id}/route`;
}

// The plugin reloads only for updates Workbox calls its own. Updates found more than a minute after
// opening (every check in a long session) count as external, so reload once the new worker takes over.
function reloadToUpdate(updateServiceWorker: (reload?: boolean) => Promise<void>) {
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  void updateServiceWorker(true);
}

function UpdateBar() {
  const { needRefresh: [needRefresh, setNeedRefresh], updateServiceWorker } = useRegisterSW({
    onRegisteredSW: watchInstallation, onRegisterError: registrationFailed,
  });
  if (!(needRefresh || updateReady.value) || saveFailed.value) return null;
  return (
    <div class="update-bar" role="status">
      <span>Update available</span>
      <button class="btn small primary" onClick={() => reloadToUpdate(updateServiceWorker)}>Reload</button>
      <button class="btn small" onClick={() => { setNeedRefresh(false); updateReady.value = false; }}>Later</button>
    </div>
  );
}
