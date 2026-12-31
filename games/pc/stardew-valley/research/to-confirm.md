# To confirm — Stardew Valley

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 03-y1-spring-mines-20-druid
- **Question**: do the first druid scenes start in the farm cave on this farm, with the button we moved the rite to?
- **Tried**: the mod's code (DRU-01), its read-me and its text
- **Untried**: none without playing: start the game with the mods

### 00-setup-libraries, -mod-settings, -buttons, -wheel
- **Question**: does the whole mod set load together, and do the changed settings and buttons work as written?
- **Tried**: every mod's manifest, settings file and patch conditions
- **Untried**: none without playing: start the game with the mods

### 00-setup-stream, -app-switching
- **Question**: does streaming to the Deck work with this game, and does R4 switch between the stream and the guide?
- **Tried**: general guides; R4 was checked with another game
- **Untried**: none without playing: try it on the Deck

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

- **16-y1-summer-the-old-tractor-woods** (2026-12-30): yes, one night. The mod's source checks the chest in the Secret Woods overnight and swaps the items for the working engine (`RestoreTractorQuestController.CheckForest`).
- **06-y1-spring-villages-ridgeside, -sunberry, -east-scarp, -vineyard** (2026-12-30): open. `tools/walk.py` walks the merged town, bus stop and beach maps from the normal entrance to each exit; the cone barricade on the East Scarp road is switched off when East Scarp is installed.
- **06-y1-spring-villages-bush** (2026-12-30): 12 days. Custom Bush compares the bush's age with `AgeToProduce`, which is 12.
- **57-y3-spring-spring-shipping-list-charm** (2026-12-30): the truck stays. It is tile 105,51 on the town map (1935) and on the theater's map piece (2270), and `Town` handles both the same way. Secret Note 20 must have been read.
- **92-y4-fall-half-of-the-clock-trio** (2026-12-30): every kill drops the trophy. Farm Type Manager rolls a chance only when a drop has one, and these have none.


<!-- Move entries here when settled: answer, source, date. -->
