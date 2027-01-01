# Research gate — Subnautica

Prepared 2026-12-31. **Approved by the owner 2026-12-31**, with all three recommendations below: Cyclops Docking out, Aggressive Fauna toned down as proposed, Drillable Scan in with a test.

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

## Decisions (approved)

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

## Open gaps, accepted

- G-01: nothing has been run in the game, with or without mods. No report names this full mod set, and most mods have none naming build 83031.
- G-02: **settled 2026-12-31** from the mod files (MR-Z1 to Z5): three databank texts, and one bite kills.
- G-03: **mostly settled 2026-12-31** (MR-Z6 to Z8). Tablets are used up; thrusters come with the vessel; fins and relays unlock one after another. Still open: the report of an ending scene not playing in 2.1.0 (MR-P15).
- G-04: whether the Sea Emperor, her eggs and infected creatures can be scanned after the hatching and cure. The route scans them first.
- G-05: whether this build still offers the creator hull plates.
- G-06: **settled 2026-12-31**: Auto Craft on, lockers within 100 m, surplus to inventory (MR-G16, G17).

Most of G-03, G-05 and G-06 can be settled from the mod files once the owner has downloaded them into `mods/`.
