# Difficulty — Ratchet & Clank Future: A Crack in Time (PS3)

Updated 2026-12-26 (Stage 2; executable pass, `confirm-code.md`). Tags as in `systems.md` (D§n = `data.md`, TX = text bank line, C6–C10 there, C1–C5 in `source-notes/facts.md`).

## What "max difficulty" means here

| Id | Claim | Evidence |
|---|---|---|
| DF01 | The game has a difficulty menu: **Casual, Medium, Hard** on a new game, plus **Hardcore**, which unlocks after the first completion and applies to new games and existing saves | D§8 (three names, `get_difficulty()` 0–2); TX L219 "Hardcore" (C9); WH017 L41; WH014 Gameplay; S002 L658 |
| DF02 | **Story run: Hard.** Hardcore cannot be chosen on the first run (it is a completion unlock), so Hard is the maximum available. Hard is also what Q-Force Champion needs | DF01; trophy id 35 |
| DF03 | **Challenge Mode run: Hardcore is the max-policy default; owner decision open.** CM is a separate setting layered on the difficulty: the CM enemy HP and damage scale comes from the difficulty column (Hard ×2.25, Hardcore ×2.5). No trophy is tied to Hardcore, and Glutton for Punishment has no difficulty condition (S005 GT05). Under the max-difficulty rule (`AGENTS.md`) the CM run would be on Hardcore; intake recorded Hard as the default with Hardcore open. Present it at the research gate. **Settled by the executable:** Hardcore is selectable for CM (new-game menu after the first clear, and the pause menu while in CM; `confirm-code.md` §2) | `difficulty.csv` ChallengeHPScale / ChallengeDmgScale (D§8); WH017 table; S005 GT05 L879-895; `../intake.md` |
| DF04 | No hidden time-based dynamic difficulty as in ToD (WH017 L62). **Settled by the executable:** the 11-step rating does move inside a setting's range, driven by recent deaths, not time. It sits at the top of the range with no deaths (Casual 3, Medium 7, **Hard 10**) and drops one step per death above a threshold in a weighted average over the last four level segments (Hard: 9 above 2 deaths, 8 above 4). **Hardcore is fixed at 11** | WH017 L62; D§8; `confirm-code.md` §2 |

## The difficulty table (`difficulty.csv`, 11 columns)

Column ranges per setting from WH017 (C10). Values are the disc's.

| Variable | Casual (1–3) | Medium (4–7) | **Hard (8–10)** | **Hardcore (11)** |
|---|---|---|---|---|
| Ratchet's damage to enemies | ×1.5 / 1.25 / 1.25 | ×1 / 1 / 1 / 0.9 | **×0.8** | **×0.7** |
| Enemy damage to Ratchet | ×0.5 / 0.75 / 0.75 | ×1 / 1 / 1 / 1.1 | **×1.25** | **×1.5** |
| Health per nanotech crate (share of max) | 60% | 35% / 35% / 35% / 30% | **25%** | **20%** |
| Ammo per crate | ×1.2 | ×1 | **×1.3** | **×1.0** |
| Enemy projectile speed (row not read by the game, see below) | ×0.6–0.8 | ×0.9–1.2 | ×1.3–1.5 | ×1.6 |
| CM enemy HP | ×1.5 | ×2 | **×2.25** | **×2.5** |
| CM enemy damage (replaces the row above in CM) | ×1.5 | ×2 | **×2.25** | **×2.5** |

- **Known:** every value above (D§8); the setting names and that Hardcore is the post-completion setting (DF01).
- **Route on:** Hard = column 10: ×0.8 dealt, ×1.25 taken, 25% heals, ×1.3 ammo (columns 8 and 9 have the same four values, so a run of deaths changes nothing that matters). Hardcore = column 11.
- **Settled by the executable** (`confirm-code.md` §2–3): the column ranges above are right (WH017), Hard plays as **column 10** unless deaths pile up, Hardcore is column 11. The projectile-speed row is **ignored** (the game has no field for it). In CM the enemy HP scale multiplies enemy HP, and the CM damage scale **replaces** the enemy damage factor (it does not stack with it). Still open: what triggers the "adjust difficulty?" prompt (TX L193).
- Script-level Hard changes (D§8): no help pop-ups on Nefarious Station, no extra seconds in the Axiom timed rounds (Casual +10 s, Medium +5 s), the Battleplex sinking-platform challenge sinks faster, and several space help lines only show below Hard.

## Trophy implications

| Id | Claim | Evidence | Status |
|---|---|---|---|
| DF05 | Q-Force Cadet / Hero / Champion are awarded "or higher": a Hard clear gives all three, **and so does a Hardcore clear** | WH017 L78; S005 notes L105-109, GT04 L867-874; `confirm-code.md` §1 | **Settled by the executable:** the award reads a stored trophy-difficulty value; Hard or Hardcore gives all three, Medium Hero + Cadet, Casual Cadet |
| DF06 | **Never lower the difficulty during the story run.** The game warns that changing difficulty "may affect which trophies are unlocked" | TX L1173; D§8; `confirm-code.md` §1 | **Settled by the executable:** the trophy tier is the **lowest setting ever used** on the save (any lowering is permanent; raising back does not restore it). Route rule stands |
| DF07 | After a point, the game says a change "will not affect trophies" | TX L4262; `confirm-code.md` §1 | Partly settled by the executable: raising the setting never changes the trophy tier, which fits this text; which prompt is shown when was not traced. Not needed by the route |
| DF08 | Hardcore has no trophy | WH017 L78 | Accepted |
| DF09 | Glutton for Punishment: complete a CM playthrough on any setting | S005 GT05; trophy id 36; `confirm-code.md` §1 | **Settled by the executable:** the end-of-game call awards it whenever the save is in CM, no difficulty check |
| DF10 | Terraklon Assassin has no difficulty condition; S005 suggests dropping to Casual for Vorselon 3. **Not routed** (max-difficulty policy); Vorselon 3 is fought on the run's setting | S005 L770-800 | Policy |
| DF11 | `beat_game_trophy()` also fires at the end of a CM clear, so a CM clear can award difficulty trophies too | D§9; `confirm-code.md` §1 | Settled by the executable: it awards by the CM save's trophy-difficulty value, carried over from the story save. Not needed (the Hard story gives them) |

## How Hard shifts the route

- **Armour first, every tier, on arrival.** On Hard Ratchet takes ×1.25 damage and crates heal only 25%, so armour is the biggest survivability lever: Ectoflux 10,000 at Axiom City (−15%), Thermaflux 50,000 at the Battleplex (−30%), Hyperflux 250,000 at Gimlick Valley (−50%; S002 L2083 buys it there "if you have a spare 250,000"). Weapons the route doesn't need yet wait; the vendors stay, so Preferred Customer can be finished later (D§4, D§6; WH027).
- **Bolt timing.** Story purchases total 666,000 (591,000 with a ToD save, `endgame.md`). Hyperflux at Gimlick is the one tight buy (250,000 on top of the Mag-Net 74,000 and Rift Inducer 91,000 opening at Valkyrie and Nefarious). The route keeps a running bolt check before Valkyrie and holds the Rift Inducer if Hyperflux would be short (`rates.md` R1).
- **Health.** Story XP pools give about 430,000 hero XP; the designers expect level 13 (100 HP) from one run (D§7). Zoni heal fully when collected (WH006), so Zoni pickups before a hard fight are a free refill.
- **Weapons that carry (sourced).** Mr. Zurkon out at all times (S005 Terraklon tips; WH023 recommends Zurkon and Tesla Spikes as support in several challenges); Groovitron + Plasma Striker against the war grok (WH023 L156); Dynamo of Doom and Constructo Bomb as crowd damage (WH023 L136, L156); Negotiator, Constructo Shotgun and Buzz Blades for respawning waves (S002 L1690, L2019); RYNO V for Vorselon 3 (S005). Level the weapons in use: XP spent on a level-5 weapon in the story is lost until its Omega (S002 L406-408), so the story rotates toward weapons below level 5 once a carry weapon caps.
- **Ammo.** Hard gives ×1.3 ammo per crate (more than Medium), and vendors sell ammo cheaply for most weapons (D§4); the Groovitron (400 per unit) and Rift Inducer (500) are the expensive refills.
- **CM on Hardcore (if chosen):** ×2.5 enemy HP and damage, ×0.7 damage dealt, 20% heals and only ×1.0 ammo. Omega upgrades and the hero levels 14–19 carry the run; buy Omegas for the carry weapons first (`endgame.md`).
- **Bosses:** no source gives fixed boss damage numbers; strategies come from S002, S003 and the W-B pages, with readiness handled by step fallbacks (hard rule 4).
