// Shared app-wide font-size control with a live reading sample. Renders rows for a SettingsGroup.
import { Icon } from './Icon';
import { SettingsRow } from './SettingsGroup';
import { DEFAULT_FONT_SIZE, FONT_SIZES, settings, updateSettings } from '../lib/store';

export function FontSizePicker() {
  const size = settings.value.fontSize;
  const smaller = [...FONT_SIZES].reverse().find((value) => value < size);
  const larger = FONT_SIZES.find((value) => value > size);

  return (
    <>
      <SettingsRow title="Font size" sub="Applies to all guides on this device">
        {size !== DEFAULT_FONT_SIZE && <button class="btn quiet" onClick={() => updateSettings({ fontSize: DEFAULT_FONT_SIZE })}>Reset to {DEFAULT_FONT_SIZE}px</button>}
        <div class="stepper" role="group" aria-label="Adjust font size">
          <button class="icon-btn" aria-label="Smaller text" disabled={smaller === undefined} onClick={() => smaller !== undefined && updateSettings({ fontSize: smaller })}><Icon name="minus" /></button>
          <output aria-live="polite" aria-label="Current font size">{size}px</output>
          <button class="icon-btn" aria-label="Larger text" disabled={larger === undefined} onClick={() => larger !== undefined && updateSettings({ fontSize: larger })}><Icon name="plus" /></button>
        </div>
      </SettingsRow>
      <p class="font-size-preview">Read each step at your own pace. Mark it done when you’re ready to continue.</p>
    </>
  );
}
