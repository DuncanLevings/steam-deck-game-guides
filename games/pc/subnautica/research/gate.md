# Research gate — Subnautica

Prepared 2026-12-31. **Waiting for the owner's approval.**

- [x] Core sources in the manifest with status and gaps (`source-manifest.md`, `walkthrough-manifest.md`)
- [x] Game data read from the owner's build and checked (`data.md`)
- [x] Every story stage and area, from game data plus two independent walkthroughs (`stages.md`, `locations.md`)
- [x] Systems, vehicles, power and oxygen (`systems.md`)
- [x] Characters and classes: none in this game
- [x] Achievements, databank and collections each have a method (`endgame.md`, `databank.md`). Phases are assigned in the skeleton
- [x] Missables: no achievement; two databank entries lost at the cure (`missables.md`)
- [x] Replayable builds: not applicable
- [x] Resources: relative spawn weights by area (`rates.md`). No timed rates exist, so grind times will be planning budgets
- [x] End state mapped (`endgame.md`)
- [x] Each mod's changes, from its page and public source where there is any (`mods-story.md`, `mods-convenience.md`)
- [x] Methods checked against the exploit policy: WS10's glitch route is used only for warnings
- [x] Device research done (`device-compat.md`)
- [x] No relay requests needed
- [x] Source registry updated

## Decisions for the owner

1. **Cyclops Docking Mod:** recommended out. Open reports say the hatch, the docked state or the routes break after a reload, and it only adds convenience (MR-C4).
2. **Aggressive Fauna:** recommended night only, with milder values. This is the project's own advice; no source gives values (MR-A3).

   | Setting | Fresh install | Proposed |
   |---|---|---|
   | Day / night | On / On | Off / On |
   | Detection radius | 5 | 2 |
   | Aggression | 10 | 3 |
   | Player prioritisation | 5 | 2 |
   | Attack and bite cooldown | 30% | 70% |
   | Detection through terrain and bases | On | Off |
   | Ignore befriending | On | Off |
   | No fear of electricity | On | Off |
   | Attack unoccupied vehicles | On | Off |
   | Everything bites vehicles, subs | On | Off |
   | Aggression warnings | On | On |
   | Anything else | | Leave as installed |

3. **Drillable Scan:** recommended in, with a quick test. One player on this build says it does nothing, a later one says it works. Removing it should be harmless (MR-V2, V4).

## Open gaps to accept

- G-01: nothing has been run in the game, with or without mods. No report names this full mod set, and most mods have none naming build 83031.
- G-02: The Silence has no public source. Its databank entries and the leviathan's damage are unknown.
- G-03: The Prototype: the unlock spots for two upgrades and the later fins and relays, and whether tablets are used up, weren't traced (MR-P48, P50). An open report says an ending scene didn't play in 2.1.0 (MR-P15).
- G-04: whether the Sea Emperor, her eggs and infected creatures can be scanned after the hatching and cure. The route scans them first.
- G-05: whether this build still offers the creator hull plates.
- G-06: EasyCraft's default settings are published nowhere; read them on first launch.

Most of G-03, G-05 and G-06 can be settled from the mod files once the owner has downloaded them into `mods/`.
