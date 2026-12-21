# Phase notes — 21 (Stormheart), 24 to 26 (Act 6), 27 (Story of D)

Research pass 2026-12-21. Evidence: stages.md (W001 Act 6; Stormheart; Story of D), W001 raw Act 6, Story of the Stormheart, In the Name of D and MapName pages, W002 infoboxes, S001 shrines, chests and area levels, endgame.md, missables.md, game text (names), game files (D001): `areadnpcclone.lua` (Stormheart chain), `areafnpcspecial.lua` (Story of D), `areacquestinfestedfields.lua` (Stormheart urn), Act 6 `.qst` objective strings, Heart of Darkness blueprint (`craft_material_special.dbr`), boss skill records via `gd.py`. Fandom pages read one by one in the built-in browser: Fringes of Sanity, Mourndale, Malmouth Outskirts, Malmouth Sewers, Candle District, Steelcap District, Crown Hill, The Infestation, Fleshworks, Malmouth Harbor, Sanctum of Flesh, Cinder Wastes, Lone Watch, Swelling Depths, Ransacked Lighthouse, Tomb of Herald Mathis, Tip of the Spear, The Living Factory, Someone on the Inside, Bollag, Mad Ramblings, Savior, Survivors, Arming the Resistance, Liberate the Liberators, Bring Out Your Dead, The Other You, The Bloodsworn Damned, The Blackiron Docks.

## Split
- 24: Lone Watch (Ulgrim), Mourndale (Daila: A Sister's Love, Family Matters, A Mother's Gift), Burning Cellar (letter, Terrnox), Cinder Wastes (Bandragos), Fringes of Sanity (Nimia, Lunal'Valgoth; rift near the middle of the Cinder Wastes), Outskirts bridge, Sewers (Galakros behind a 3-Dynamite detonation site), Sewer Hideout.
- 25: Candle District (wagons, Savior, Bollag at the portcullis control, bridge), Steelcap base (For the People), hideout quests, Steelcap (Vivian/Rictor, arcane supplies, Swelling Depths, Ransacked Lighthouse shrine), Harbor (Hyram/Nadia, weapon supplies, Rictor's Stash, Ivonda's memory, Exalted Stash), Tomb of Herald Mathis (Ivonda's Hideaway), hand-ins, Blackiron Docks (Respected).
- 26: Tip of the Spear, Crown Hill (vents, shrine, Valaxteria), The Other You (Coven Honored), Infestation (stash; Ultimate shrine; Allostria), Fleshworks (Krieg, Burn the Womb, guardians), Sanctum of Flesh (Theodin, Master's Collection), Creed hand-in, Rise of the Insurgence (Honored).

## Settled from the game files
- Stormheart urn (`areacquestinfestedfields.lua`, token `AREAD_DAILASWORD` from `sq_missingdiary.qst`): Ultimate only, Act 4 area, once per character. W001 "コルヴァークの墓" = Tomb of Korvaak (MapName); slashingcreeps agrees.
- The Necropolis ghost needs all three letters plus the base `d010_sword` (`revealRitual`), so the letters must be kept too.
- Clone boss level = player level × 1.02 + 4, with player level floored at 85; killing it unlocks two chests and a shortcut.
- Story of D: Sahdina's Memento needs Act 5 started on Ultimate (`AREAE_NPCS`/`AREAE_INTRO`); the urn needs the Heart of Darkness in the inventory and is once per character; Heart of Darkness = Ancient Heart + Black Tallow + Consecrated Wrappings + 50,000 Iron (smith Arcturus); the zombie is "Flameond Bleu"; Lokarr (`livingplant_02`) 80% all resistances, hero-clone adds from four spawners on a timer.

## Open
- Which urn in the Tomb of Korvaak holds the Stormheart (verify on `21-stormheart-secret-sword`).
- Hargate's Mysteries and Kasparov's Gamble (Act 6 follow-ups of The Origin of the Slith, Devil's Crossing Honored) aren't routed: Origin of the Slith has no route step yet.
