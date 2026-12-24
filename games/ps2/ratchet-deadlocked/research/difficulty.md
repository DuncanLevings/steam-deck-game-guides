# Difficulty — Ratchet: Deadlocked

Stage 2, 2026-12-23. Owner decision (intake): story on **Hero**, then Challenge Mode on **Exterminator**.

## Why Hero, then Exterminator in Challenge Mode
- The menu has five settings; Exterminator shows as "????" until a menu flag is set (T3). Sources put the unlock at the end of the story (S003 L107; intake findings); the code that sets the flag was not traced. So the strongest setting available for the story is Hero.
- Challenge Mode is the hardest content: per-planet enemy health and stat factors from 6.0× (DreadZone Station) down to 2.0× on top of the difficulty row (T3). It is also where the remaining 100% lives (Megas, V99, alpha mods, cards, wrench and bot tiers 5-7).

## What the settings change (T3, Hero → Exterminator)
| Effect | Hero | Exterminator |
|---|---|---|
| Damage Ratchet takes | 1.75× | 2.0× |
| Damage Ratchet deals | 0.5× | 0.4× (enemies 1.25× tougher) |
| Health pickup restores (probable) | 15% of max | 10% |
| Health-drop frequency field (probable) | 3 | 2.5 |
| Enemy speed/reaction scale (probable) | 1.4 | 1.6 |
| Enemy aim bonus (probable) | +0.35 | +0.5 |

Easier settings also raise enemy health by a counter that Hero and Exterminator ignore (T3 `D_0021EBE4`): there is **no hidden easing on Hero or Exterminator**.

## The lower-difficulty offer
After a failed challenge the game can ask "Would you like to lower the game's difficulty?" (text 12958, prompt at L01 0x5844AC). It is a choice, not a forced change. **The guide always answers No.** The difficulty can also be changed when loading a save (intake findings); the guide never does this except to raise it.

## Items that need Exterminator
- Skill points: Tough As Nails (Catacrom Four), Don't Be A Wimp (Orxon), Hard Luck (Torval) (T6, S003). They close three planet-Ace achievements.
- Slugga card and `ra-slugga`: every counted challenge with best difficulty Exterminator (T5).
- `ra-hey-nice-digs`: skins need the stars that only all-Exterminator wins give (S002).
- RA: `ra-maniac-contestant`, `ra-the-butcher-of-bogon`, `ra-you-re-the-hero-now`, `ra-you-re-exterminated` (10/25/50/75 Exterminator wins); `ra-it-is-an-acceptable-risk`, `ra-pure-madness`; eight per-planet Omega-only runs (`ra-parental-supervision-recommended`, `ra-under-my-spell`, `ra-eight-gigavolts`, `ra-transmuted`, `ra-boom-boom-boom`, `ra-feel-the-chill`, `ra-tick-tock`, `ra-the-action-is-hot`) and `ra-the-impossible-has-been-achieved`.

All of them fall in the Challenge Mode run, which is on Exterminator throughout.

## Calibration notes for the route
- Story skill points and RA tasks are done on Hero; nothing is moved to a lower setting. Where S002 or S003 suggests lowering the difficulty (Reactionary, Ace In The Hole, Ring My Bell, Time Will Tell and others), the guide gives a stronger loadout or a later return instead.
- Challenge Mode is hardest at the start (DreadZone Station 6.0×, Catacrom 5.3×) when weapons are V10 and Megas are not yet bought. Expect to buy the first Megas and alpha mods before Catacrom and to replay early tournaments for money (rates.md).
