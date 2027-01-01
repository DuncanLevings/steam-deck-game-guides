// Games with tracks: switches the Route tab between the story path, the goals and "What now?". The tab reopens the last one.
import { useEffect } from 'preact/hooks';
import type { GameManifest } from '../content-types';
import { settings, updateSettings } from '../lib/store';

type View = 'route' | 'goals' | 'now';

/** The Route tab's address: the view used last in games with tracks. */
export const routeTab = (m: GameManifest): View => (m.tracks && settings.value.routeView) || 'route';

export function RouteSwitch({ m, view }: { m: GameManifest; view: View }) {
  const saved = view === 'route' ? undefined : view;
  useEffect(() => {
    if (m.tracks && settings.peek().routeView !== saved) updateSettings({ routeView: saved });
  }, [saved]);
  if (!m.tracks) return null;
  const tabs: [View, string][] = [['route', 'Story'], ['goals', 'Goals'], ...(m.tracks.now.length ? [['now', 'What now?'] as [View, string]] : [])];
  return (
    <nav class="route-switch" aria-label="Route views">
      {tabs.map(([v, label]) => <a key={v} href={`#/g/${m.id}/${v}`} class={v === view ? 'active' : ''} aria-current={v === view ? 'page' : undefined}>{label}</a>)}
    </nav>
  );
}
