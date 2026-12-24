# Difficulty — Secret Agent Clank (PSP, USA UCUS-98697 v1.01)

Updated 2026-12-24 (Stage 2). Numbers from `data.md` (owner's disc); S001, S003, S004 cross-check. Tags as in `systems.md`. Owner decision (intake): story, then one full Challenge Mode run; more CM loops only if something needs them. Hardcore Mode excluded.

## No difficulty setting
The game has no difficulty menu. The only harder states are **Challenge Mode** (the replay offered after the credits, TX 485-487) and the **Hardcore Mode** cheat (65 skill points). So "max difficulty" = story at its only setting, then Challenge Mode.

## What Challenge Mode changes

| Claim | Story | Challenge Mode | Evidence |
|---|---|---|---|
| D-1 Enemies | base | hit harder and take more damage. SAC's enemy stat tables were **not decoded** (in SM they were per-planet health/attack factors); the size of the jump is unmeasured | S004 L67-68; D§11 |
| D-2 Max health | Ratchet 60, Clank 60 | Ratchet **90**, Clank **85** (the cap index switches once the replay count ≥ 1) | D§6 |
| D-3 Bolt multiplier | none | x1 → x12 over 50 kills (damage reset assumed, as in SM) | D§7 CM-3, CM-4; S004 L73-75 |
| D-4 Vendor | story stock | adds RYNO (2,000,000), Hot Foot 2.1 Beta; Titan (Ratchet) and Proto (Clank) upgrades for every V4 weapon | D§5, CM-3, CM-6; S004 L67-70 |
| D-5 Carried over | — | weapons, bolts, skill points (game text); levels and health carry by the hero tables | TX 485; D§6 |
| D-6 Skill point threshold | Min Maxing 1,075 | 1,550 ("Replay Mode") | D§7 CM-7; S003 L647-648 |
| D-7 New collectibles | — | Therm-Optic Shades in Boltaire, 27 alien codes, then the HIG Treehouse | D§9; S004 L40-46 |
| D-8 Listings gated by "beaten or replay" (replay count ≥ 1, so CM only: D§13) | — | Robo-Ratchet and Klunk skins, Hot Foot (earlier than level 16), the alien code counter | D§7 CM-3, D§9, D§13 |

## Why this plan is max difficulty
- **Challenge Mode is the hardest enemy state the guide can route.** Hardcore Mode is a separate new game with no saving and one life (TX 489-491; S003 L885-886); the owner never plays optional Hardcore modes. Whether Hardcore also uses CM enemy values was not traced (D§7), but it is excluded either way.
- **A second CM adds nothing found in the data.** Every replay test read so far is "replay count > 0" (health cap index, multiplier, vendor, listings: D§6, D§7 CM-3). No test of the count past 1 was found (not searched exhaustively). So a CM2 only adds grind time; it is routed only if the money or XP grind is not finished at the end of CM1 (owner rule: "only if needed").
- **The multiplier rewards no-hit play**, so the money plan and max-difficulty play pull the same way.
- **Story and CM are both calibrated without help items.** There is no armour system in this game's data (no armour table found), so health levels, stealth and weapons are the only mitigation.

## Consequences for the route
- Story strategies assume the 60-health story caps and story vendor, no multiplier, no Titans/Protos.
- **Story-first skill points:** Min Maxing at 1,075 (CM needs 1,550). Anything needing a no-hit or no-detection run is easier on story enemies; the route plans most skill points in the story visit or a story replay, with CM as fallback.
- **CM shifts:** pick up the Therm-Optic Shades early in Boltaire (D-7) and collect each level's three codes on the CM pass; build x12 early and keep it (money plan, `rates.md`); buy Protos of the main Clank weapons first (S004 L77-81 suggests Tie-A-Rang, Cufflink Bomb, Tanglevine); keep ammo money for the final boss (S004 L89-91), and the Agency PDA for in-fight ammo (S001 L482-486).
- **Ratchet's arenas in CM** are worth replaying for Ratchet hero XP (health 90) and Titan XP; won challenges pay ×0.25 of their XP and CM clears every win (D§13), so CM arenas pay in full until won again.
- **Hardcore Mode:** never selected, even though it unlocks at 65 skill points alongside Ratchet Pack.

## Open
- CM enemy health/damage factors (not decoded: SAC's tables were not located). Not needed for the route; strategies carry a fallback (more health levels, Protos, PDA ammo).
- Whether the story eases after repeated deaths (not searched; no source mentions it).
- ~~Whether the arenas, Gadgebot and vehicle challenges reset to "not done" in CM~~ **Answered (D§13):** all cleared at the CM start.
