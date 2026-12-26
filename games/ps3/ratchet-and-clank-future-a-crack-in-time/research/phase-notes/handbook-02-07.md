# Phase note: handbook topics 02-07 (Stage 4, 2026-12-26)

Tags: D§n = `data.md`, CC§n = `confirm-code.md`, SY = `systems.md`, DF = `difficulty.md`, TX = US text bank `source-notes/data/text_all.tsv`, S002 / WH0nn as in `source-manifest.md`.

## 02-basics
- Controls table, control schemes, no crouch: WH028 (Ratchet and Clank tables), SY01; scheme names TX (CLASSIC, DEFAULT, SHOOTER).
- Wrench 5 + 10% max HP: D§4. Weapon XP to held weapon only: CC§8.
- Quick Select rings, map/planetoid view: WH028. Vendor customise: TX ("Come see me at the Weapons Shop", CUSTOMIZE).
- Saving: TX autosave overwrite line, quit line, SAVE/LOAD; checkpoints S002 General Tips; nothing missable `missables.md`, D§9; warp-back D§3. Crashes P-DEV-03.
- 100% groups: `coverage.json` group counts (37 trophies, 278 collectibles); Captain Ratchet excluded (intake gate answer). Run shape: `skeleton.md`.
- Difficulty summary: DF01-DF06, CC§1-2.

## 03-health-and-armour
- Hero table: `acit_tables.txt` Hero levels (D§7). Cap 19, no first-run cap, pool falloff 25% / 10%, CM ×2 and no falloff: CC§8, CC§3. Zoni XP and full heal: SY04, SY14 (exact Zoni XP left unstated: D§7 says the number's meaning was not traced). Clock and Battleplex 0 XP: `level.csv` pools (SY04, SY18).
- Hard numbers: DF table (column 10); deaths shift inside Hard without changing values: CC§2, DF04.
- Armour table: D§6, SY11 (WH027 names). 62% figure = 1.25 × 0.5 (arithmetic). Hyperflux bolt check: DF "How Hard shifts the route".

## 04-weapons
- Names C6, prices, sale places, XP, Omega prices, damage, ammo: D§4, SY07, SY08. Descriptions: S002 weapon notes (paraphrased), level-5 effects from S002 and TX (Plasma Slayer armour-piercing).
- Preferred Customer set: CC§5. Fastoon: CC§5. Omega gate and no discount: CC§3, CC§12. Totals 320,500 / 2,204,000 / 5,105,000: SY05, SY08.
- Usage advice: DF "Weapons that carry" (S002, WH023, S005). RYNO frame drop: DW-04.
- Open: Dynamo of Doom behaviour with motion off (written as to be confirmed while playing; tracked in 00-setup motion item).

## 05-constructo
- Slot and part names: TX (… TRIGGER / CHAMBER / BARREL / PAYLOAD / UPGRADE, the 21 "acquired" lines). Starting parts: D§5 (six owned) matched to TX names (Pull Trigger, Coil Chamber, Contact Trigger, Explosive Payload, Spread Barrel, Pellet Chamber). The Upgrade slot starting empty is inferred from no starting clip part in D§5.
- Effects: `acit_tables.txt` Constructo parts stats where the internal name matches unambiguously (rapid, charge, blast, beam, slugs, wide = Double, narrow = Choke, flechettes = Lance, shockwave, pillar = Skyburst, mine = Proximity, grenade = Timed) plus TX part descriptions for the rest (paraphrased).
- Places: S002 Constructo Mods section; per-place counts match `level.csv` (stages.md C-ST1, C-ST2). Which part a given pickup holds is a pvar (C-ST12): written as "follows the walkthroughs".
- Set-ups: S002 shotgun note (Double for groups, Choke for big enemies); the rest is reasoning from the stats, labelled as starting points.

## 06-gadgets
- Hoverboots: WH018 (boost R2, ramps, kick and boost pads, bolt-crank swing, no weapons but the wrench), SY12 (glide until Clank returns, no upgrades D§4), DW-02 boost-pad fault.
- OmniSoaker: WW028 (three liquids and uses), stages ST-12 (Vogal Caves, Lumos), returns from stages (Molonoth HP2, Korthos Gamma Zoni).
- Swingshot colours: WW033. Heli-Pack high/long jump: WH028. Rail drop-through: DW-03.
- Items: S002 Items table, WH008, WH015, WH016, WW031, SY12; prize challenge names S002 / stages §D.

## 07-clank
- Clank controls: WH028 Clank table. Recordings, record-over, timing: S002 Great Clock Sector Two and Three walkthrough (paraphrased); one Time Bomb at a time: TX and S002. Bypass Puzzle costs the reward and may block skill points: TX.
- Chronoscepter, repairs, reflection: S002 Sector Two/Three, WH014. Custodian of Time 50 repairs: stages ST-06.
- Time Bomb 8, ×0.25, 15 s: D§4. Ratchet gets them after Vapedia: stages ST-18 (Lua VALKYRIE_FLEET).
- Planet repair: S002 Sector Three (controls, colour priority, Seekers). Anomaly gold bolts: stages ST-01, ST-07, ST-09.
- Bonus rooms: D§10 (1/5/8/3), stages ST-27 (Clock on the map once the final mission opens), skeleton (four bonus bolts in 24). Skill points Braniac, Temporal Pacifism: stages ST-06, ST-17.

## To-confirm
- None added in the handbook beyond the 00-setup motion item (Dynamo of Doom with motion off).
