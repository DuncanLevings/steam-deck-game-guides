// Building blocks for settings pages: a titled card, rows with their control on the right, and rows that fold open.
import type { ComponentChildren } from 'preact';
import { Icon } from './Icon';

interface GroupProps { title: string; icon: string; class?: string; children: ComponentChildren }

export function SettingsGroup({ title, icon, class: extra = '', children }: GroupProps) {
  return (
    <section class={`settings-group ${extra}`} aria-label={title}>
      <h2><Icon name={icon} size={18} /> {title}</h2>
      <div class="settings-card">{children}</div>
    </section>
  );
}

interface RowProps {
  title: ComponentChildren;
  sub?: ComponentChildren;
  /** Announce changes to the row's text, for rows that report a status. */
  live?: boolean;
  children?: ComponentChildren;
}

export function SettingsRow({ title, sub, live, children }: RowProps) {
  return (
    <div class="setting-row">
      <div class="setting-text" role={live ? 'status' : undefined}>
        <span class="ll-title">{title}</span>
        {sub && <span class="ll-sub">{sub}</span>}
      </div>
      {children && <div class="setting-control">{children}</div>}
    </div>
  );
}

interface ToggleProps { title: string; sub?: string; checked: boolean; onChange: (v: boolean) => void }

export function SettingsToggle({ title, sub, checked, onChange }: ToggleProps) {
  return (
    <label class="setting-row">
      <span class="setting-text">
        <span class="ll-title">{title}</span>
        {sub && <span class="ll-sub">{sub}</span>}
      </span>
      <input type="checkbox" role="switch" class="switch" checked={checked} onChange={(e) => onChange(e.currentTarget.checked)} />
    </label>
  );
}

export function SettingsFold({ title, open, children }: { title: string; open?: boolean; children: ComponentChildren }) {
  return (
    <details class="setting-fold" open={open}>
      <summary>{title}</summary>
      <div class="setting-fold-body">{children}</div>
    </details>
  );
}
