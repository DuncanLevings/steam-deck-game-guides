# Intake — The Legend of Zelda: Majora’s Mask 3D (3DS)

Stage 1 complete (owner, 2026-12-24).

- **Edition / version / DLC:** Nintendo 3DS remake, USA release. No DLC exists. Region/language: USA, English. The exact cartridge/eShop revision is read from the owner's dump in Stage 2 (`research/data.md`) and pinned there; Project Restoration's build is matched to it.
- **Game data:** owner dump received 2026-12-24: USA cartridge image, decrypted (NoCrypto), remaster version 0 (`research/data.md` DATA-001). Stage 2 decodes it first (`research/data.md`): hash, revision, tools and validated tables. ROMs and keys are never downloaded; decoded files, the dump and in-game text are never committed.
- **Runtime:** agent researches and recommends at the gate (draft: Azahar). Dual-screen layout chosen per `docs/agents/research-and-sourcing.md` → Dual-screen systems.
- **Mods planned:** **Project Restoration** as an in-app toggle (slate-approved enhancement); the owner plays with it on. Vanilla and Restoration both supported; Restoration-only movement, control and boss tactics sit behind `when="mod:project-restoration"`. Stage 2 checks the Restoration build against the owner's revision on Azahar before locking it.
- **Already tested on the Steam Deck?:** no (agent researches compatibility)
- **Difficulty:** as shipped. The game has no difficulty menu, Master Quest or Hero Mode, so its only mode is the max. No self-imposed handicaps: every intended tool (Fierce Deity's Mask, Great Fairy's Sword, bottled fairies, Double Defense) is fair game.
- **Permadeath policy:** n/a
- **Save discipline:** in-game saves only, no save states/rewind (fixed owner rule)
  - Game-native undo/rewind mechanic: the three-day cycle (Song of Time) resets the world by design; it is the game's intended structure, not a save-state substitute. Owl statue and Song of Time saves are the in-game saves the route uses. Stage 2 records exactly what each keeps.
  - Emulator save states, load states and rewind: locked out in `00-setup`
- **Replayable, build-driven:** no
- **Grind types to de-prioritise:** none. Every optional grind (Stray Fairies, Gold Skulltula houses, Bombers' Notebook events, Pieces of Heart, masks, minigame records, fishing) stays in the route, skippable.
- **Achievements:** the 3DS release has none; the 100% checklist is collectibles, masks, notebook entries and records, ticked by hand.
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md)
- **Prior experience:** context only; handbooks assume the player has never played the game
- **Starting point:** new game
- **Cover art:** pending (owner to supply; `"cover"` stays out of `game.json` until then)
- **Extra spoiler notes:** none

[Approved Zelda slate](../../../docs/research/zelda-guide-slate.md) · [Research state](research/state.md)
