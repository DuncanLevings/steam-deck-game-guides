# Mods

Decided 2026-12-30. The owner chose Pony's Quality of Life with two time-savers and RoomSecretIndicator, then accepted balance and progression mods as well. Each is a toggle in the app; the guide works with any mix, or none. Numbers come from the mods' own files, run with the owner's build (D1), not from their pages.

## Active set

| ID | Mod | Version | Source |
|---|---|---|---|
| `pony-qol` | Pony's Quality of Life | 2.6.4 | Nexus 43, GitHub commit ac38926 |
| `room-secret-indicator` | RoomSecretIndicator | 1.3.0+ | Nexus 111, GitHub commit 4cdafa7 |
| `electros-tweaks` | Electro's Tweaks | 3.0.0 | Nexus 69, GitHub commit b2450d1 |
| `pony-balance` | Pony's Adjustable Balance | commit ac38926 | Nexus 108 |
| loaders | Mod Importer 1.6.1, ModUtil 2.9.0 | | Nexus 26, 27, GitHub |

Files: `mods/source/`, `mods/loaders/`. **`mods/ready/Content` holds everything with the settings below already applied** (git-ignored).

## Settings and why

- **pony-qol**: `PostBossWeaponSelect`, `BloodRefund` and `GodKeepsakes` off, because they remove a choice the guide plans around or make runs easier. `CompleteAllBounties` and `AlwaysEncounterStoryRooms` on: they save repetition. Everything that forces rewards or disables achievements stays off
- **electros-tweaks**: `AspectLevels` off (the author warns that the unmodded game can't handle such a save). `KeepsakeLevels` off: Friends Forever needs all 25 keepsakes at the top, and five ranks would raise 1,875 encounters to 6,250. `ZagreusAspects`, `GodKeepsakeRarity`, `MirrorTalents` on
- **pony-balance**: the author's published settings, with one change: its two extra hammers are **off**. Heavy Caliber (Hestia rail) uses three settings missing from this version, and Echoing Perfection (bow) adds to a counter that is never set, so a first perfect shot would fail in the script. `source-notes/tools/modcfg.lua` checked that every other setting the scripts use exists, for both of Pony's mods

## What changes

### pony-qol
- Every attempt meets Sisyphus, Eurydice and Patroclus (forced between chambers 1 and 10 of their region)
- Bounties, from the code in Hell Mode: a win at 30 Heat pays everything up to 25 for that weapon. A win at 25 fills up to 20 and pays the normal one, then one per later win. The grind is one 30-Heat clear per weapon, or about five at 25, instead of up to 21
- Boon lists with hidden requirements and clashes, also for hammers and Charon; chamber counter; boss health in numbers; bulk buying at the Broker; fishing practice in the House (hold Call 3 seconds); Commendations tab in the Codex; Pact reset; Pool of Purging shows levels

### electros-tweaks
- Zagreus aspects, rank 1 to 5: Sword 10 to 22.5% attack and move speed. Spear 5 to 15% damage, throw range and critical chance. Shield +5 to +12 damage, 5 to 12% less damage taken. Bow 5 to 12% critical and dodge. Fists 10 to 20% damage and dodge. Rail +5 to +12 ammo, 5 to 12% damage
- A god's keepsake adds, per rank, Rare +7%, Epic +4%, Legendary +3%
- Mirror talents, vanilla ranks/total Darkness, then modded: Infernal Soul 2/100, 4/1,600. Stygian Soul 2/180, 4/1,680. Shadow Presence and Fiery Presence 5/100, 10/1,100. Chthonic Vitality 3/70, 5/820. Dark Regeneration 2/90, 4/840. Death Defiance 3/1,530, 5/6,530. Stubborn Defiance 1/600, 2/2,600. Greater Reflex 1/50, 2/550. Ruthless Reflex 1/75, 2/825. Boiling Blood 5/250, 10/1,500. Abyssal Blood 5/300, 10/1,550. Privileged Status 2/550, 4/2,300. Family Favorite 2/200, 4/1,700. Thick Skin 10/625, 20/3,125. High Confidence 5/750, 10/2,750. Deep Pockets 10/525, 20/2,075. Golden Touch 3/270, 6/2,020. Olympian Favor 40/2,000, 80/4,000. Dark Foresight 10/1,500, 20/3,000. Gods' Pride 20/2,000, 40/4,000. Gods' Legacy 10/2,500, 20/5,000. Fated Authority 8/11,000, 16/38,000. Fated Persuasion 4/10,000, 8/36,000
- Removing it: turn all five settings off, load the save, enter one chamber, quit, then have Steam verify the files

### pony-balance
- Demeter: Mistral Dash hits three times. Killing Freeze and Arctic Blast accept Poms, and Glacial Glare now also counts as a way to open them. Aid 15 damage, vortex grows 50% faster. Cold Embrace +60%
- Ares: Freezing Vortex is larger (+23 instead of -23)
- Duos: Blizzard Shot shards 40. Parting Shot also gives +60% backstab to everything
- Sword: Nemesis and Poseidon thrust starts in half the time without knock-back. Hoarding Slash 15%. Cursed and Shadow Slash work on the dash-strike. Flurry Slash +5 per hit in a row within 0.8 s. Super Nova +50% damage and range. Double Nova's second hit after 0.1 s
- Spear: Guan Yu 60/80/200, dash-strike 50, special 60 (from 40/60/100, 30, 45). The Hades sweep bonus applies to every source of damage
- Shield: Zagreus bonus also on the Special. Aspect of Chaos throws in a star pattern with two bounces
- Fists: Gilgamesh's Maim deals its damage over time
- Rail: Triple Bomb with Rocket Bomb allowed (0.25 s interval). Lucifer's beam destroys projectiles
- Bow: Rama and Beowulf bug fixes. Thunder Flare remade (60 damage, 300 radius)
- Extra Death Defiances are used before the Mirror's. No Nourished Soul at Lasting Consequences 4

## Left out

- **OlympusExtra**: beta by its own page, warns of crashes and damaged saves, and more gods make the original boon lists slower. Fits a later save
- **Mirror of Night Extended**: changes the same Mirror as Electro's Tweaks, and blocks a Chaos boon a prophecy needs
- **Weapon Mastery**: an extra experience grind; its page gives no numbers
- **Resources Scale with Heat, Reroll Everything**, cheats and finished saves: they remove the work the guide plans

## Checked and not checked

- Checked: the ready folder imports without errors into a copy of the owner's build ("13 base files import a total of 23 mod files"), and the merged scripts load with all values above
- Not checked: the modded game running, the Linux importer on a Deck, achievements unlocking with mods (Pony's switch that disables them is off by default)
- Verifying files or a game update removes the mods. Install only while not in an attempt
