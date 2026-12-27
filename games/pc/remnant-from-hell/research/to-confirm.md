# To confirm: Remnant: From Hell

Facts research couldn't settle, each flagged `verify` in its step. Only play or the owner's Deck can answer these.

## Open

### 00-setup, on the Deck itself
Steps `00-setup-set-graphics-frame-cap`, `00-setup-install-from-hell`, `00-setup-app-switching`, `00-setup-start-game-once-airplane`
- **Question**: does the mod run through Proton, at what frame rate, and do R4 switching, sleep and offline play work?
- **Tried**: the mod's page, notes and videos; Deck reports of the normal game, three to five years old. No report of this mod on a Deck.
- **Untried**: none. Needs the device.

### 00-setup, the seven small mods
Steps `00-setup-small-mods-one-by`, `00-setup-mod-intro`, `00-setup-mod-stamina`, `00-setup-mod-beams`, `00-setup-mod-flash`, `00-setup-mod-traits`, `00-setup-mod-slots`, `00-setup-mod-loot`
- **Question**: do they load beside From Hell?
- **Tried**: file comparison (mods.md). Only the trait cap shares files, two of them. The agreed loot beams, No Intro and Auto Loot files weren't available to compare.
- **Untried**: none without running the game.

### 34-corsus-dungeons-kill-margosh
- **Question**: the warning signs of his attacks.
- **Tried**: see the base pack's list. Same boss, same gap.
- **Untried**: none.

### 45-survival-totals-acquire-250-pieces-equipment
- **Question**: do chest finds count towards the 250?
- **Tried**: three sources, which disagree; the award file holds no condition.
- **Untried**: none. The step covers both readings.

### 49-sliver-shop-earn-rest
- **Question**: does a Challenger return when you rest?
- **Tried**: S011 says so for Veil. Challengers sit in the ordinary overworld tables, which fits. Whether a kill is remembered is decided in compiled code.
- **Untried**: none. The step works either way.

## Resolved

Settled from the mod's files on 2026-12-26 and 27.

- **Hell at the start:** the character menu offers it.
- **Relentless Challenger:** named in one table, but its creature isn't in the mod or the base game. Excluded from the checklist.
- **Queensguard's and Corrupted Construct's attacks:** read from their state machines. See phase note 36.
- **Behemoth and The Tumbleweed:** they extend the Ent and Mangler.
- **Every other Challenger:** referenced by at least one live spawn table (chalrefs.mjs).
