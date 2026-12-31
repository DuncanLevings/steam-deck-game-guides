# To confirm — Hades

## Open

### 00-setup (step written in Stage 4)
- **Question**: does the game survive R4 freezing and resuming it, on Vulkan and on DirectX?
- **Tried**: ProtonDB, PCGamingWiki, developer FAQ, Steam forum. Only desktop reports of trouble when switching windows
- **Untried**: none possible from here. It needs a test on the owner's Deck

### 00-setup, old save (step written in Stage 4)
- **Question**: does Steam Cloud copy the 2021 save to the Deck, and does it ask first?
- **Tried**: developer FAQ and support thread
- **Untried**: none possible from here. It needs the first launch on the owner's Deck, after a backup

### 00-setup-mods-import
- **Question**: does the Linux mod importer run on a Deck?
- **Tried**: the import passed on a PC copy of the game files; web search found no Deck guide for it. No Linux system on the owner's PC to test with
- **Untried**: none possible from here. It needs a run on the owner's Deck

### 00-setup-mods-check
- **Question**: do Steam achievements unlock with the mods?
- **Tried**: the game scripts call the unlock directly with no mod check; a text search of the engine files showed no mod-related achievement message; one web search found nothing. This suggests yes but does not prove it
- **Untried**: none possible from here. It needs the first achievement in a modded game

## Resolved

- Sixteen Heat on the tenth escape counts for Skelly's second prize: the scene (BossHadesPeaceful) calls RecordRunCleared, and the statue check reads the Heat of any recorded win. 2026-12-30.
- Codex places count once per attempt; a Broker purchase counts as one trade whatever its size. 2026-12-30.
- Lost fish, epilogue gods, benefit perks, fish odds, quitting: see data.md and missables.md. 2026-12-30.
