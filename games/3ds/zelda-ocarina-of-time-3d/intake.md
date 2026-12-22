# Intake — The Legend of Zelda: Ocarina of Time 3D (3DS)

Stage 1 complete (owner, 2026-12-22).

- **Edition / version / DLC:** Nintendo 3DS remake, USA release. No DLC exists. Region/language: USA, English. The exact cartridge/eShop revision is read from the owner's dump in Stage 2 (`research/data.md`) and pinned there; Ocarina ReFramed's regional build is matched to it.
- **Game data:** owner dump received 2026-12-22: USA, title version v0.1.0, encrypted legit CIA (`research/data.md`). Stage 2 decodes it first (`research/data.md`): hash, revision, tools and validated tables. Decoded files, the dump and in-game text are never committed.
- **Runtime:** agent researches and recommends at the gate (draft: Azahar). Dual-screen layout chosen per `docs/agents/research-and-sourcing.md` → Dual-screen systems.
- **Mods planned:** **Ocarina ReFramed**, single-screen variant, as an in-app toggle (slate-approved enhancement). Vanilla and ReFramed both supported; ReFramed-only text sits behind `when="mod:ocarina-reframed"`. Stage 2 checks its USA build, item use, ocarina input and the Master Quest transition.
- **Already tested on the Steam Deck?:** no (agent researches compatibility)
- **Difficulty:** Master Quest. The game has no difficulty menu; Master Quest (mirrored world, double damage taken, remixed dungeons) unlocks after the first clear. Route shape (owner choice): a fast main-path clear of the normal quest to unlock Master Quest, then the full 100% route in Master Quest. The normal-quest clear collects only what the main path needs.
- **Permadeath policy:** n/a
- **Save discipline:** in-game saves only, no save states/rewind (fixed owner rule)
  - Game-native undo/rewind mechanic: none known
  - Emulator save states, load states and rewind: locked out in `00-setup`
- **Replayable, build-driven:** no
- **Grind types to de-prioritise:** none. Every optional grind (Gold Skulltulas, fishing, Big Poes, Biggoron's trade sequence, Pieces of Heart, Boss Challenge) stays in the route, skippable.
- **Achievements:** the 3DS release has none; the 100% checklist is collectibles and records, ticked by hand.
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md)
- **Prior experience:** context only; handbooks assume the player has never played the game
- **Starting point:** new game
- **Cover art:** pending (owner to supply; `"cover"` stays out of `game.json` until then)
- **Extra spoiler notes:** none

[Approved Zelda slate](../../../docs/research/zelda-guide-slate.md) · [Research state](research/state.md)
