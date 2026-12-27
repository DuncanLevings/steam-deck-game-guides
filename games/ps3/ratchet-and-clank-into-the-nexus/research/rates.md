# Rates — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01)

Updated 2026-12-27 (Stage 2). Prices, prizes, rewards, drop tables and XP thresholds are game data (`data.md`, D§n; AR, EN as in `stages.md`). **No source in the library times a grind or measures a bolt, XP or raritanium rate** (P03:289 states 50,000–60,000 bolts per Iron Lombax clear, with no time). Checked: S001 (states it has no farming advice, FW §6), W077 Bolts, W003 Raritanium, W007 Challenge mode, W015 trophy tips, IGN/007, 008, 014, 021, 022, 024, 026, and a text search of the IGN and RG captures for farm, grind, experience, multiplier. So every rate below is a **planning budget**, labelled, with its assumptions; times are budgets, never `verify` (hard rule 4). Owner rules: intended farms allowed, glitches excluded, in-game saves only.

**Assumptions used below** (each re-budgeted after the first measured hour):
- **A-ECON:** `economy.csv` per-level ranges are cumulative expected totals for drops (bolts, XP, raritanium) at the end of each level.
- **A-ULTRA (settled):** CM multiplies by the ULTRA column (×4 scripted rewards and arena first prizes, ×2 XP, ×1.5 raritanium drops); arena repeat prizes are not scaled (`confirm-code.md` §1, §8).
- **A-CUPS / A-THRAM:** CM resets cup wins and the Thram chain (unknown; ACiT reset its cups in CM).
- **A-MULT:** average multiplier ×4 across a CM run (cap ×10, m kills per step at ×m, 45 kills from ×1 to ×10, any damage resets it: `confirm-code.md` §4).
- **A-WXP:** each kill gives the weapon in hand the same XP as the hero (as ACiT's executable showed).

## 0. Time budgets (planning budgets)

No sourced anchor. Budgets assume a guided run at max difficulty with the collectibles and skill points that fit each visit. Phases stay under about 90 minutes, so long stops split at mission boundaries.

| Stretch | Budget | Notes |
|---|---|---|
| Nebulox Seven | 30 min | 1 holo-plan |
| Yerek, first visit | 120 min | 2 GB, 1 RP, 11 Rar, VH1–VH3, Party Crasher, Droppin' Dropships, Assassin of Leisure, Drop Zone, Voltanoid |
| Kragg Bronze + Silver | 60 min | 9 challenges; Exterminator and Snowman City attempts |
| Silox | 120 min | 3 GB, 2 RP, 11 Rar, Vandal, Vote Gumblebrick, Running on Empty, HC1, Neftin |
| Thram story + side chain | 150 min | 100 horns, 3 satellites, 5 keys, parrot, 2 GB, 2 RP, 7 Rar, Ramping up, Jetpack Maverick |
| Kragg Gold | 45 min | 6 challenges; Doom Canyon and Knock 'Em Back |
| Yerek ramp GB, Thram vault, RYNO | 30 min | |
| Igliak and Mr. Eye | 120 min | 2 GB, 2 RP, 6 Rar, Dead like Disco, Glass Ball Buster, Don't Try This at Home, Eye for an Eye |
| Post-credits clean-up | 45 min | leftovers |
| **Story total** | **≈ 12 h** | |
| CM story run (hardest setting) | 420 min | Omegas as bolts allow, Nightmare Box leftovers |
| Platinum Cup | 60 min | 5 challenges |
| Netherverse skill points | 90 min | 18 in `CLANK_PUZZLES`, fewer if done on the first pass |
| CM farms (R1 + R3 + R4 together) | 240–300 min | split into phases of at most 90 min |
| **CM total** | **≈ 13–14 h** | |

## R1. Bolts

**Story (no grind).**
- Purchases 446,000 (D§4, D§5). Income ≈ 0.6–0.75 M under A-ECON: drops up to 543,000; story cups 127,000; Thram 68,000; Netherverse 6,000; Neftin and Mr. Eye 17,500 (`endgame.md`).
- **Bolt checks:** before Thram (Vortex 75,000 + Warmonger 70,000; the Gold Cup's 65,000 helps, W062:26) and before Igliak (Terachnoid 70,000 + Netherbeast 85,000). If short, buy armour first and the weapon at the Rendezvous vendor (`difficulty.md`).
- Fallback if short: Silver and Gold Cup repeats (1,000–2,000 bolts each; Gold repeats pay raritanium only, AR).

**CM (the Omega and armour grind).**
- **Need:** Omegas 3,250,000 + Nether armour 1,500,000 = **4,750,000** (D§4, D§5).
- **Income from one CM run** (planning): carry-over about 0.2 M; drops about 0.5 M × A-MULT ×4 = 2.0 M; Platinum 440,000 (A-ULTRA); cups and Thram again up to 0.78 M (A-CUPS, A-THRAM); Netherverse 24,000. Total **≈ 2.9–3.4 M**, shortfall **≈ 1.4–1.9 M**.
- **Farm (intended):** replay **Iron Lombax** with the multiplier built and kept. Repeat prize 7,500 (repeats are not scaled by the ×4 reward size, `confirm-code.md` §8), plus kill drops at up to ×10, which is where most of P03's per-clear figure comes from. IGN names it the best place for Greed and Up Your Arsenal (IGN/024); W names Iron Lombax for weapon XP (W015:125). **Planning budget 0.5 M bolts/h** → about **3–4 h**, shared with R3. P03:289: about 50,000–60,000 bolts per clear, depending on keeping the multiplier; at that figure the 1.4–1.9 M shortfall is about 25–38 clears (inference). Time one clear in T-FARM.
- **Alternative to measure:** W's claim that the Winterizer's Deck the Halls presents on Igliak netherbeasts pay about 100,000 bolts per enemy at the maximum multiplier (W077:183). Unverified; one source. If it holds, it replaces the Iron Lombax loop for bolts. Measure in the first farm phase (**T-FARM**).
- **CM horn sales:** ×4 (`confirm-code.md` §8). P02:84, P02:350 say 10× (superseded: likely ×4 combined with the kill multiplier on loot, or misremembered).
- **Done when:** all 12 Omegas and the Nether armour are bought. **If skipped:** Up Your Arsenal and Armored and Dangerous stay open (and so does the platinum).

## R2. Greed (1,000,000 bolts collected)

- Lifetime total (`TROP.SFM` 018; NS:1138; W077:185-193). The story gives about 0.6–0.75 M, so it lands early in the CM run (IGN/024). **No separate grind.** Whether multiplier bolts count, and collected vs held: Q5; every source says collected.

## R3. XP: weapons to V6 and hero to L20

- **Need:** weapon V6 thresholds sum to about 14,015 (V3 total 3,310), if cumulative (Q2). The RYNO alone needs 3,000; Netherbeast 1,600; Warmonger 1,531.3; Nether Blades 1,312.5. Hero L20 = 12,500.
- **Flow:** story up to about 2,710 (A-ECON); CM ×2 (A-ULTRA) about 5,400. Each kill feeds the weapon in hand (A-WXP), so rotate weapons below their cap. Story weapons stop at V3 until their Omega (IGN/021-022), so XP earned on a capped weapon is lost (the engine clamps it at the cap threshold, `confirm-code.md` §2): switch off a V3 weapon in the story.
- **Shortfall:** about 6,000 weapon XP (and about 4,400 hero XP, earned by the same kills).
- **Farm (intended):** the same Iron Lombax loop as R1 with the lowest-level weapons in hand. Alternatives: The Bigger They Are (Prog Bot 125 XP, ×2 in CM; repeatable), and W's Mr. Eye tip, where a checkpoint restart after he flees keeps XP and refills ammo (W015:127).
- **Planning budget 1,500 weapon XP/h** in CM → about **4 h**, overlapping R1 (one combined farm block of 4–5 h).
- **Weapon choice (P03:249-251):** Iron Lombax for all but Plasma Striker, RYNO and Singularity (Vortex) Grenade; level those three on The Bigger They Are (RYNO on the boss only).
- **Arena quirk:** loadout challenges set fixed weapons and levels, and a V6 reached inside the arena only registers later (IGN/021-022; the engine skips the V6 trophy check while a loadout challenge is active, `confirm-code.md` §5). Farm with Iron Lombax, which has no loadout (AR), and finish each weapon's last level on a planet when possible.
- **Done when:** all 12 weapons show V6 (Up Your Arsenal) and the hero is L20 (200 HP). **If skipped:** Up Your Arsenal stays open.

## R4. Raritanium

- **Need:** 599 for the 12 weapon grids (`systems.md` C-DATA3); Precious Metal at 200 collected.
- **Flow:**
  - Story: up to about 216 (A-ECON), which includes the 35 placed crystals and drops; plus 30 from story cup first prizes.
  - CM: drops ×1.5 (A-ULTRA), about 300; Platinum 22; cup prizes again if A-CUPS.
  - Enemy drop chances per kill in EN: Netherbrute class 1.15–3.5, gargathon 1.68, Mr. Eye 10.
  - The grid's "Raritanium" node raises drop rates (W025:450-451): buy it early on the weapons used most.
- **Estimate:** about 550–600 from both runs against 599. **Contingency farm (intended):** Gold Cup repeats (1 raritanium each, The Bigger They Are 2) plus drops during R1/R3. **Planning budget 30 raritanium/h**, contingency **1 h**.
- **Paste claims:** P02:414 says the CM multiplier raises raritanium, so the contingency would be unlikely to be needed (superseded: `confirm-code.md` §4, loot bolts only; CM raritanium drops are ×1.5 through ULTRA, §1). P03:309 expects 600–800 collected.
- **Precious Metal** lands late in the story or early in CM (IGN/026). No grind.
- **Done when:** every grid cell is bought. **If skipped:** strongest state only; no trophy.

## R5. Thram horns (100)

Fixed: 20 gargathons × 3 + 40 fossils (D§10). The Treasure Mapper (Gold Cup) shows them (W033:24; IGN/008). Inside the Thram budget (§0); no rate needed.

## R6. Skill-point retries

Netherverse time trials and gravity limits (D§9), Doom Canyon (60 s on Legend), Exterminator (30 s on Legend), Knock 'Em Back (cumulative over tries, W014:230), Vandal (41 windows), Glass Ball Buster, Ramping up (41 ramps), Jetpack Maverick (15 arches). Retries are inside §0; the Netherverse set has its own 90 min.

## R7. Fixed one-off items (no rate needed)

12 gold bolts, 9 holo-plans, 6 vault keys, 3 satellites, the parrot, 20 challenges, 6 segments: counts in D§10 and per stop in `stages.md`.

## Exploit classification of the fastest methods

| Method | Class | Evidence |
|---|---|---|
| Building and keeping the CM bolt multiplier (kill without being hit) | **intended**: CM's announced system (TX#1651) | TX; W007:153 |
| Iron Lombax and other arena replays for repeat prizes, drops and XP | **intended**: cups have a designed repeat-prize tier (AR) | AR; IGN/024; W015:125 |
| Deck the Halls presents for bolts (Winterizer upgrade) | **intended**: a weapon upgrade's effect; the rate is unverified | W077:183; W025:492-496 |
| Mr. Eye checkpoint restart for XP (W015:127) | **intended**: the game's own continue-from-checkpoint after a death or fall, not a save state; XP is banked on each kill. Not needed if Iron Lombax suffices | W015:127; W023:2100-2104 |
| Selling surplus horns (500 each) | **intended**: Smuggler trade (D§10) | D§10 |
| Netherverse checkpoint reload at the nether with the current shift count (W014:241) | **intended** checkpoint behaviour, but it may be an oversight in the counter. **Not routed**; segments are done straight | W014:241 |
| Knock 'Em Back counting across attempts | **intended** cumulative counter (W says so) | W014:230 |
| Galactic Marksman on the Iron Lombax first wave | **intended** | W014:174-176 |
| Lowering the difficulty for CM, Exterminator or bosses (IGN) | intended by the game, **excluded by policy** (max difficulty) | IGN/013-014, IGN/027 |
| In-game cheats (Unlimited Ammo and others, unlocked by skill points) | intended feature, **excluded by policy** (they remove the difficulty); effect on trophies unknown (Q7) | D§10; W024 |
| Arena weapon-level quirk (V6 registers after a kill elsewhere, IGN/021-022) | a **display or trigger quirk**, not used to gain anything; the route just finishes weapons on planets | IGN |
| Arena and CM methods in P02 and P03 | **intended** game systems; their Cadet advice is **excluded by policy** (max difficulty) | P03:41-43 |

No glitch-based farm appears in any source read. Nothing routed relies on a bug.

## Open items (for `gate.md`; measurable in play or answered by the EBOOT)

- **T-FARM:** measured bolts/h and XP/h of the Iron Lombax loop and the Deck the Halls claim (play; budgets, never `verify`).
- **T-CMRESET:** whether CM resets cup wins and the Thram chain (play at the first CM Kragg and Thram visits; A-CUPS, A-THRAM).
- **T-ULTRA:** settled, CM reads ULTRA on top of the chosen setting (`confirm-code.md` §1).
- **T-XPCUM:** settled, weapon XP is one cumulative total (`confirm-code.md` §2).
- **T-ECON:** the A-ECON reading (in play: bolts held at the end of Yerek against 8,000–51,000). The engine uses `economy.csv` against lifetime bolts and raritanium as a story-only rubber band on drop size (off in CM; `confirm-code.md` §4).
