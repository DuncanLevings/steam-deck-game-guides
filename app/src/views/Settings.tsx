// Global settings, everyday options first: display, guides, updates and offline files, sync, backup, help, then advanced.
import { useEffect, useRef, useState } from 'preact/hooks';
import { SyncPanel } from '../components/SyncPanel';
import { TopBar } from '../components/Chrome';
import { SettingsFold, SettingsGroup, SettingsRow, SettingsToggle } from '../components/SettingsGroup';
import { HelpLevelPicker } from '../components/HelpLevelPicker';
import { FontSizePicker } from '../components/FontSizePicker';
import { CardSizePicker } from '../components/CardSizePicker';
import { ProgressBar } from '../components/ProgressBar';
import {
  settings, updateSettings, makeBackup, parseBackup, mergeBackup, storagePersisted, saveFailed, saving, stepCount, type Backup,
} from '../lib/store';
import { online, openSheet, showToast } from '../lib/ui';
import { gamepadNames } from '../lib/controller';
import { checkForUpdates, checkOfflineFiles, downloadProgress, lifecycle, offlineFiles, returns, updateStatus } from '../lib/device';

declare const __BUILD_TIME__: string;

export function SettingsView() {
  const s = settings.value;

  return (
    <div class="screen">
      <TopBar title="Settings" back="/" />
      <main class="page">
        <SettingsGroup title="Display" icon="monitor">
          <FontSizePicker />
          <CardSizePicker />
          <SettingsToggle title="Dim mode" sub="Softer colours for playing at night" checked={s.variant === 'dim'} onChange={(v) => updateSettings({ variant: v ? 'dim' : 'normal' })} />
          <SettingsToggle title="Haptic feedback" sub="A short buzz on long-press and swipe" checked={s.haptics} onChange={(v) => updateSettings({ haptics: v })} />
        </SettingsGroup>

        <SettingsGroup title="Boss help" icon="skull">
          <p class="setting-note">How much of a tough fight's strategy shows by default. Each game can override this in its Game settings.</p>
          <HelpLevelPicker value={s.helpLevel} onChange={(v) => v && updateSettings({ helpLevel: v })} />
        </SettingsGroup>

        <SettingsGroup title="Library" icon="book">
          <SettingsToggle title="Show draft guides" sub="Guides that are still being written" checked={s.showDrafts} onChange={(v) => updateSettings({ showDrafts: v })} />
          <SettingsToggle title="Show demo guide" checked={s.showDemo} onChange={(v) => updateSettings({ showDemo: v })} />
        </SettingsGroup>

        <SettingsGroup title="Updates and offline" icon="download">
          <SettingsRow live title="Guide updates" sub={updateStatus.value || `This version was built ${new Date(__BUILD_TIME__).toLocaleString()}`}>
            <button class="btn" onClick={checkForUpdates}>Check for updates</button>
          </SettingsRow>
          <DownloadStatus />
          <SettingsRow live title="Offline files" sub={offlineFiles.value}>
            <button class="btn" onClick={checkOfflineFiles}>Check offline files</button>
          </SettingsRow>
        </SettingsGroup>

        <SyncPanel />
        <BackupGroup />

        <SettingsGroup title="Help" icon="help">
          <SettingsRow title="How to use" sub="Gestures, buttons, badges and offline use"><a class="btn" href="#/help">Open</a></SettingsRow>
          <SettingsRow title="Intro cards" sub="The short tour from the first launch">
            <button class="btn" onClick={() => updateSettings({ seenIntro: false })}>Show again</button>
          </SettingsRow>
        </SettingsGroup>

        <SettingsGroup title="Advanced" icon="gear">
          <SettingsFold title="Device info"><DeviceInfo /></SettingsFold>
          <SettingsFold title="Switch diagnostics">
            <p class="small muted">Time from the browser’s return event to its next animation frame. Time the Steam menu and game controls separately.</p>
            <p>Last {returns.value.length} returns (ms) · {returns.value.join(', ') || 'Switch away and back to start'}</p>
            <ol class="small">{lifecycle.value.map((event, i) => <li key={i}>{event}</li>)}</ol>
            <button class="btn" onClick={() => { returns.value = []; lifecycle.value = []; }}>Clear measurements</button>
          </SettingsFold>
          <SettingsRow title="Device preview" sub="Show the app at Steam Deck size on a desktop"><a class="btn" href="?preview=deck">Open</a></SettingsRow>
        </SettingsGroup>
      </main>
    </div>
  );
}

function DownloadStatus() {
  const progress = downloadProgress.value;
  if (!progress) return null;
  const { done, total } = progress;
  const pct = Math.floor((done / total) * 100);
  return (
    <div class="setting-progress">
      <ProgressBar pct={pct} />
      <p class="muted small">{pct}% · {done.toLocaleString()} of {total.toLocaleString()} files downloaded</p>
    </div>
  );
}

function BackupGroup() {
  const fileInput = useRef<HTMLInputElement>(null);
  const storage = storagePersisted.value === null ? 'Unknown'
    : storagePersisted.value ? 'Protected. The browser won’t clear it automatically.'
    : 'The browser may clear it if space runs low, so keep a backup.';
  return (
    <SettingsGroup title="Backup" icon="data">
      <SettingsRow title="Export" sub="Save all progress and notes to a file"><button class="btn" onClick={exportBackup}>Export</button></SettingsRow>
      <SettingsRow title="Import" sub="Merge a backup, keeping the newest status for each step">
        <button class="btn" onClick={() => fileInput.current?.click()}>Import</button>
        <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={(e) => importBackup(e.currentTarget)} />
      </SettingsRow>
      <SettingsRow title="Storage on this device" sub={storage} />
    </SettingsGroup>
  );
}

function DeviceInfo() {
  const read = () => ({
    w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio,
    mode: ['fullscreen', 'standalone', 'minimal-ui'].find((m) => matchMedia(`(display-mode: ${m})`).matches) ?? 'browser tab',
    pads: gamepadNames(),
  });
  const [info, setInfo] = useState(read);
  useEffect(() => {
    const on = () => setInfo(read());
    const events = ['resize', 'gamepadconnected', 'gamepaddisconnected'];
    for (const e of events) window.addEventListener(e, on);
    return () => { for (const e of events) window.removeEventListener(e, on); };
  }, []);
  return (
    <dl class="fields">
      <div class="field"><dt>Viewport</dt><dd>{info.w} × {info.h} CSS px</dd></div>
      <div class="field"><dt>Pixel ratio</dt><dd>{info.dpr} ({Math.round(info.w * info.dpr)} × {Math.round(info.h * info.dpr)} px)</dd></div>
      <div class="field"><dt>Display mode</dt><dd>{info.mode}</dd></div>
      <div class="field"><dt>Controller</dt><dd>{info.pads.join(', ') || 'None seen. Press a button; if still none, Chrome cannot read the controller and only key presses work.'}</dd></div>
      <div class="field"><dt>Site</dt><dd>{location.origin}{location.pathname}</dd></div>
      <div class="field"><dt>Connection</dt><dd>{online.value ? 'Online' : 'Offline'}</dd></div>
      <div class="field"><dt>Service worker</dt><dd>{navigator.serviceWorker?.controller ? 'Controlling this page' : 'No controller'}</dd></div>
      <div class="field"><dt>Progress</dt><dd>{saveFailed.value ? 'Unsaved changes' : saving.value ? 'Saving…' : 'No pending writes'}</dd></div>
    </dl>
  );
}

export function exportBackup() {
  const blob = new Blob([JSON.stringify(makeBackup(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `game-guides-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importBackup(input: HTMLInputElement) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  let backup: Backup;
  try {
    backup = parseBackup(await file.text());
  } catch (e) {
    showToast((e as Error).message);
    return;
  }
  const games = Object.values(backup.games);
  const steps = games.reduce((n, g) => n + stepCount(g), 0);
  const summary = `${games.length} game(s), ${steps} step records, exported ${new Date(backup.exportedAt).toLocaleString()}.`;
  openSheet({
    kind: 'confirm', title: 'Import backup?', confirmLabel: 'Merge',
    body: `${summary} Merge keeps the newest status per step and keeps your current settings.`,
    onConfirm: () => mergeBackup(backup).then(ok => { if (ok) showToast('Backup merged'); }),
  });
}
