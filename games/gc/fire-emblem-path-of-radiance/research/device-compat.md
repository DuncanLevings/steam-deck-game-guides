# Device compatibility

Researched 2026-12-24 from Dolphin's and EmuDeck's current source and docs. **Nothing here has been tried on the owner's Deck.** Sources S002, S004, S009 to S012 in `source-manifest.md`.

- **DC-01. Runtime.** Dolphin (EmuDeck, or Flathub `org.DolphinEmu.dolphin-emu`). S002 rates the game with no major problems. Dolphin ships no setting overrides for GFEE01.
- **DC-02. Hangs.** One Deck report (S002, old build 5.0-19368) hung on the Steam menu or sleep until dual core was turned off. No newer report either way. EmuDeck has dual core on. Plan: leave it on, and give dual core off as the fix.
- **DC-03. Picture.** Default texture filtering and a whole-number internal resolution (EmuDeck uses 2x). Forced filtering and 8x MSAA or SSAA draw lines on faces. Widescreen hack off.
- **DC-04. Reset.** Primary: Dolphin's **Reset** hotkey, which presses the emulated console's reset button for half a second. EmuDeck: Select + L3. Fallback: hold B + X + Start (S004).
- **DC-05. Save-state lockdown.** Options > Hotkey Settings: clear everything on the **Save and Load State** tab and the **Other State Management** tab (slot select, undo). EmuDeck binds Select + R1 (save), Select + L1 (load) and Start + R1/L1 (slots). Desktop Dolphin has no switch that turns states off, so the menu entries remain. No rewind exists.
- **DC-06. Clean exit.** Finish saving, wait a few seconds, then use the **Exit** hotkey (EmuDeck: Select + Start). Never force-close.
- **DC-07. Memory card.** Default is a GCI folder in Slot A, written about 1 second after the game stops writing. A raw card is written every 15 seconds. Saves: `Emulation/saves/dolphin/GC`.
- **DC-08. R4.** EmuDeck's template sends Tab from R4 and L4. R4 must be cleared for the guide switch. Its L5/R5 send Alt+F4 when held for a second, which would force-close the game: clear them too.
- **DC-09. In-game saves.** Suspend at any time in your own turn; full saves after a chapter, at base and at battle preparations. Up to 5 files (S011, S012; weak sources, seen on first use). No full save in the middle of a map was found on any difficulty.
- **DC-10. GBA link: not confirmed.** Dolphin has a "GBA (Integrated)" controller option, and the Flatpak appears to include it. It needs a GBA BIOS file and the GBA game's save. **No report was found of it working with this game, on a Deck or anywhere else.** Under the owner's rule, Trial Maps 4 to 6 are excluded.
- **Checked by the owner in `00-setup`:** R4 switching, sleep and wake, reset, exit.
