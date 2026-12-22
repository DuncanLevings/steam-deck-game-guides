# To confirm — Ratchet & Clank: Going Commando (PS2)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 00-setup-install-launcher
- **Question**: does Going Commando run well on the Deck in OpenRAC at 1280×800?
- **Tried**: OpenRAC launcher 1.2.0 README and port docs, one web search (device-compat.md).
- **Blocked**: none read; Reddit, YouTube and OpenRAC's Discord not searched.

### 00-setup-build-game
- **Question**: does Play appear for the NTSC-U v2.00 disc without developer tools? The launcher README contradicts itself.
- **Tried**: launcher README at tag launcher-v1.2.0.

### 00-setup-steam-shortcut
- **Question**: does the launcher's Add to Steam entry start the game, and with the Mods switch honoured?
- **Tried**: launcher source `steam.rs`, `shortcut.rs`, `config.rs`.

### 00-setup-app-switching
- **Question**: R4 switching, background input and sleep/wake with OpenRAC running.
- **Tried**: port docs (runs in the background, `mute_unfocused`); first game's same open item.

### 00-setup-saves
- **Question**: exact place of Save Game / Load Game in the pause menu.
- **Tried**: the game's text block (strings exist), decomp autosave call sites (phase-notes/00-setup.md). Menu layout not traced.
