# Route survey — what written guides advise

Surveyed 2026-12-30 for Megabonk 1.0.69. Claim prefix RTE. "data" = decoded tables (D1); "2 sources" = agreement between guides that may still share an origin; "1 source" = one author's opinion. All times and rates are **sourced**, not measured. Data wins over every guide.

## Sources

"Read" means the page was fetched and extracted by a summarising fetch tool. Version "none" means the page names none.

| Key | Source (author) | Date / version | Notes |
|---|---|---|---|
| A | https://note.com/watarux_note/n/n4496bdee4181?hl=en (watarux) | 2025-10-12, amended 10-22 / 1.0.19 | Own advice plus streamers' builds |
| B | https://sabo.gg/en/guides/megabonk/unlocks/ and /characters/ (SABO) | 2026-11 / latest patch cited 1.0.49 | |
| C | https://bonkmaster.com/guide, /unlock-guide, /builds, /meta (William ZZ) | to 2026-12-29 / 1.0.64 | One origin |
| D | https://rogueranker.com/megabonk-tips/, /megabonk-tier-list/, /megabonk-afk-challenge/ (Steven and team) | 2026-03 / 1.0.64 | One origin. AFK page read only to about character 200,000 of 380,000 |
| E | https://megabonk.org/guides/ (challenges, extreme-challenges, 300k-kills, maps/graveyard, bosses/bark-vader-guide, patch-notes) | 2025-10 to 2026-08 / none | One origin, aggregator. Some figures wrong (RTE-07) |
| F | https://screenrant.com/megabonk-all-challenges-how-to-beat-guide/ (Nicholas Becher) | 2025-10-24 / none | Pre-December |
| G | https://allthings.how/megabonk-spooky-steve-boss-the-athena-build-that-actually-works/ (Pallav Pathak) | 2025-12-19 / none | |
| H | https://megabonkwiki.net/wiki/maps/graveyard, /articles/...gold-farming-guide... | after 2025-12-14; 2026-03-17 / none | Thin, generic |
| I | https://gamerant.com/megabonk-how-complete-pacifist-challenge-guide/ (Ashely Claudino) | 2025-10-14 / none | Pre-December |
| J | https://vortexgaming.io/en/postdetail/550973 and /559278 (unnamed) | undated, about late 2025 / none | Write-ups of videos |
| K | https://www.thegamer.com/megabonk-skins-unlock-guide/ (Allyson Cochran) | 2025-09-27 / none | Pre-December |
| L | https://selphie1999gaming.com/game-guides/megabonk/ (100% page: Desiree; Silver page: Nina) | 2025-10 / about 1.0.7 | Pre-December |
| M | https://megabonk.wiki.fextralife.com/ (Challenges; Banish, Toggle and Stacking) | 2026-09 / none | Reference tables, little strategy |
| N | https://megabonk.xyz/updates/ | to 1.0.69 | Patch history only |

Minor, read and of little use: gamerblurb.com Toggler page (2025-09, no list).

E, C and D are the only families that claim post-December data. **No guide found was written for 1.0.69.** Most strategy advice traces to September to November 2025.

## Blocked (not worked around)

- progameguides.com: HTTP 403 (challenges guide lead). Its search-result snippets appear in results but are not used as evidence here.
- destructoid.com: HTTP 403.
- Steam Community guides (ids 3571240516, 3668329509, 3624366654): HTTP 429. Stopped using Steam Community.

## Fresh save: what to do and buy

- RTE-01 (data): quests gate the shop. Refresh at 20 quests, weapon slot at 25, Skip 30, tome slot 35, Banish 40, second weapon slot 45, second tome slot 55, Dicehead 100. Toggler needs 40 purchased unlocks. `MyAchievement::a_*`.
- RTE-02 (data): prices. Weapon slot 25, tome slot 35, Toggler 50, Banish/Refresh/Skip 8 (up to 6 levels, refundable), Silver upgrade 5 rising (20 levels, not refundable). `ShopItemData`. Slot, Banish, Refresh and Skip purchases are refundable.
- RTE-03 (1 source each): no guide gives a complete first-purchase order. A says get the Quantity Tome first as the strongest early tome. B names Aura as the best beginner weapon. C says aim at one unlock goal per run. A says one or two goals at a time.
- RTE-04 (1 source, C): clear stage tiers first, since CL4NK, Ninja, Robinette, Vlad and Sir Chadwell unlock from tier clears alone. The five requirements are confirmed by data.
- RTE-05 (1 source, A): in a run, first secure damage and fill weapon and tome slots; then add XP, Luck and Difficulty scaling. Skip Spikes (read as thorns/spike effects), projectile speed and Silver gain for power.
- RTE-06 (1 source, D): delay paid chests until Luck is about 15 to 30 percent.

## Recommended unlock order

- RTE-08 (1 source, B; a rough order, unexplained): Calcium, Megachad, Ogre, CL4NK, Athena, Robinette, Monke, Tony McZoom, Bush, Bandit, Birdo, Noelle, Amog, Ninja, Vlad, Spaceman, Sir Chadwell, Dicehead, Roberto. Ogre third is questionable: it needs 15,000 goblin kills (data).
- RTE-09 (2 sources C, E, and data): Athena chain is Sir Oofie blocks 500 damage (Aegis) then 250 Aegis blocks (Thorns Tome) then Thorns Tome to 9.
- RTE-10 (data): other early gates. Calcium 1,000 skeletons; Megachad Damage Tome 7; Tony McZoom 2 challenges; Spaceman 6 challenges; Axe 2,000 Sword kills; Aura 2 minutes without damage.
- RTE-11 (data): Graveyard opens from Calcium beating the undead boss on Desert tier 2. `a_graveyard`.
- Weapons, tomes and items: no guide gives a justified full order. C: stage clears are cheapest, chains need planned runs, Dicehead last.

## Toggler and Banish

- RTE-12 (2 sources M, B, and data): Toggler removes bought weapons, tomes and items from the pool permanently; Banish does it for one run. Starting-pool entries reportedly cannot be toggled (search summaries of L/others, **unconfirmed**; `ShopItemData.canAlwaysToggle` and related flags should be checked).
- RTE-13 (1 source each): commonly suggested removals. Knockback and Silver tomes (search summary only); Key and Kevin items (search summary only). Pacifist: Quantity, Duration, Chaos tomes, Battery, Turbo Skates (I). AFK: Revolver, Bow, Flash, Sniper, Movement Speed, Damage and Spike tomes (D; Damage Tome removal is odd and "Flash" matches no weapon).
- RTE-14: no guide gives a tested general thinning list. The route writer must derive it from the data.

## Clearing tier 3 and Graveyard

- RTE-15 (2 sources: E; Steam thread seen only as search summary): the Forest tier 3 final boss disables weapons other than the starting one, so upgrade the starting weapon. **Check in code before use.**
- RTE-16 (1 source, E): Forest tier 3 build: starting weapon to 10 or more, Aegis, Armor, XP and Regen tomes, 10+ items, about three extra jumps from shrines; Sir Oofie easiest, Megachad strong. The boss goes invulnerable behind pylons and lifesteal does not work then, so Regen matters.
- RTE-17 (search summary only): Vlad with Blood Magic and Aegis; Athena with Aegis, Dexecutioner, Blood Magic and Firestaff plus Cooldown, HP, Armor and Quantity; XP + Damage + Quantity + Bloody tomes as a safe set. Pre-December posts.
- RTE-18 (1 source, C): 1.0.64 editorial S tier: CL4NK, Dicehead, Fox, Megachad, Robinette; Aura, Dice, Hero Sword, Revolver; Anvil, Big Bonk, Chonkplate, Giant Fork, Holy Book, Overpowered Lamp, Za Warudo. Combos: CL4NK crit with Giant Fork, Shotgun, Bone; Bandit with Black Hole and Dexecutioner.
- RTE-19: no Desert tier 3 guide was found.
- RTE-20 (2 sources E, G): Graveyard route: escape the first crypt, open four coffins for four Crypt keys (guardians), enter the second crypt, beat Big Bob (unlocks Scythe).
- RTE-21 (1 source, E): Big Bob has a lethal cast; charge the arena shrines early and stand in an active one, moving over the lava and rotating as they expire.
- RTE-22 (1 source, G, for the optional boss Spooky Steve): Athena with Dexecutioner, Black Hole, Frostwalker; Quantity, Duration, Cooldown/attack speed, XP tomes; Ice Cube, Overpowered Lamp, Boss Buster, Mirror. Lock him in place with crowd control and let execute procs kill.
- RTE-23 (1 source each, H): Graveyard alternatives Vlad poison/lifesteal, crit stacking, or Kevin + Mirror. **The Kevin advice is obsolete** (RTE-45).

## Speedrun challenges

- RTE-24 (data): limits. Forest/Desert tier 1: 6:00 and 4:15; tier 2: 14 and 12; tier 3: 30 and 26; Graveyard: 14 and 9. `ChallengeModifierSpeedrun`. "Kill all bosses" win condition.
- RTE-25 (3 sources F, J, and search summaries): CL4NK; Revolver plus Quantity Tome only (add Damage for 4:15); find the boss portal in the first minute or restart; level around it. J adds crit, projectile count and movement speed, Katana or Lightning Staff as the only extra weapon.
- RTE-26 (search summary only): alternatives Calcium (Sniper plus Firestaff), Tony McZoom, Monke for faster portal finding.
- RTE-27 (1 source, E): for the Cursed Tome quest (boss under 5 minutes, data) use Speedrunner+ on Forest tier 1 with a fast character.
- RTE-28 (data): per-character skin speedrun is first stage boss under 6 minutes, the same CL4NK-style plan (K, 1 source).

## Restriction challenges

- RTE-29 No damage (Fragile). F: CL4NK with Katana, Bone or Wireless Dagger plus Quantity and Cooldown. E: a fast character (Calcium), Aura, circle-strafe. Single opinions; they conflict on weapon. E says a Fragile clear also grants the Holy Book quest (no damage to a first boss): plausible, **check in code**.
- RTE-30 No weapons (Pacifist, x2 Silver, needs 2 challenges first). No agreement. I: Athena plus Thunder Mitts or Moldy Gloves, or Tony McZoom plus Thorns; damage items (Cursed Doll, Ghost, Bob (Dead), Power Gloves, Dragonfire, Lightning Orb); restart if no fit in 1 to 2 minutes. F: Tony McZoom with Regen, Evasion, Armor, Thorns. Search summaries: Athena with Thorns and Shield tomes.
- RTE-31 No items (Sticks and stones). 2 sources (E, F): a normal weapon and tome build centred on XP and damage; no chests.
- RTE-32 No XP (Loot Goblin, Graveyard): **no build guide found.**
- RTE-33 No movement (AFK Gaming). Athena is the usual pick (D, F): Aegis kills at close range. D also likes Megachad and Roberto. Attraction Tome is essential (D, E, 2 sources; D says reset if not offered by level 3 or 4). Add Axe or Chunkers, Shield Tome, Aura, Quantity. F's version: Athena, more Aegis projectiles, Shotgun, Aura, Dexecutioner. Win is reaching the Final Swarm, not a boss (data).
- RTE-34 Minimalist (one weapon, one tome, no items): search summary only: Monke with a lifesteal tome or Megachad with a healing tome; luck dependent.
- RTE-35 Crypt Escape to +++: search summary only: movement practice, weaving and bunny hopping; Tony McZoom strafe boosts. No written guide.
- RTE-36 Weird Controls, Blind, Smol Boi, Turbo, Lava, Swarm, Chonk, Hyper (1 source, F): Blind with Monke to climb out; Lava with a fast character; Swarm with Aura, Aegis or Frostwalker plus Thorns; Chonk with high damage.
- RTE-37 Enemy x1.25 / x1.5 / x2 (F, data for values): survivability, lifesteal and regen. F rates these and AFK hardest.
- RTE-38 Hero Sword quest (boss with no ground pickups or shrines). E: Megachad or Tony McZoom, Aura, Aegis, Flamewalker; XP, Damage, Cooldown, attack speed; start the boss with about 2 minutes left.
- RTE-39 Chaos Tome quest (all charge shrines on tier 3 without leaving a zone), E only: Tony McZoom or Calcium, about 45 shrines, a stationary-friendly weapon.

## Kill farming

- RTE-40 (data): kill skins are 15,000 per character; higher tiers exist: 50,000 (Amog, Dicehead, Tony McZoom), 100,000 (Amog, Tony McZoom), 500,000 (Roberto). Hats: 100,000 and 300,000 kills on Forest in one run.
- RTE-41 (1 source, K, pre-December): 15,000 kills takes about 10 to 15 games; use area weapons. Likely an early-player figure.
- RTE-42 (1 source, A): up to about 50,000 per run, 3 to 4 weapons with four tomes such as Damage, Size, XP; beyond that Black Hole and the Size Tome are essential.
- RTE-43 (J, A agree on Black Hole + Size; both pre-December): Bandit; Black Hole, Aura, Executioner, Lightning Staff, Flamewalker, Katana, Axe, Bananarang; Size, XP, Luck, Difficulty tomes; Joe's Dagger and Za Warudo. J farms to about 60 minutes in stage 3. Joe's Dagger was fixed in 1.0.65, so expect less.
- RTE-44 (1 source, E): 300,000 kills: Noelle or Fox; Flamewalker, Katana, Dexecutioner; XP, Cursed, Chaos, Precision. From a historical leaderboard snapshot of unstated patch; some qualifying runs hit 300k at about 54 to 60 minutes.
- No sourced kills-per-minute rate. A says one million kills became basically impossible after 1.0.17.

## Exploits, bugs and outdated advice

- RTE-45 **Kevin + Mirror invincibility** (and AFK farming with it): an exploit, reportedly fixed in 1.0.69 (Kevin no longer gives invincibility frames) (search summary of E patch notes; E's fetched page did not list it). Exclude. Older pages still recommend it (H, others).
- RTE-46 **Level 9999** by banishing all weapons with empty slots: bug, fixed in 1.0.69 (E, N). Exclude.
- RTE-47 D says Spaceman's XP passive gives coins instead: possible **bug**, 1 source, 1.0.64. Check in code.
- RTE-48 G suggests microwaving Crypt keys to duplicate them: possible unintended interaction. 1 source; do not route without checking.
- RTE-49 D: in AFK, face a target and let enemy hits push you with Aegis, moving despite the ban: may be unintended. Do not route.
- RTE-50 Fixed by patches, so distrust earlier numbers (E, N): 1.0.12 nerfed Kevin + Mirror and XP Tome and capped Joe's Dagger (D); 1.0.49 Fox Luck 2% to 1.5%, Luck Tome 7% to 8%, Kevin to Epic, Pot reworked, Wizard's Hat added; 1.0.64 buffed Vlad, Robinette, Spaceman, Bone and Shotgun (crit upgrades), capped Za Warudo at 25; 1.0.65/69 fixed Joe's Dagger damage, Shotgun crit, HP Regen cap.
- RTE-07 Wrong against data: E says Toggler costs 4 Silver (data 50). Guides give Hero Sword 30 Silver (data 20), Black Hole 28 (data 13), Aura 1 or 10 (data 5). C's unlock guide says Spaceman comes from levelling Attraction and XP tomes (data: 6 challenges). Take prices and requirements from data only.

## Final Swarm

- RTE-51 (data): quests at 60 s (Ghost), 2 min (Bob (Dead)), 6 min (Soul Harvester).
- RTE-52 (2 sources E and search summaries): lifesteal about 150% or more, Aura, Aegis, Shield Tome, large max HP (500 to 600+), Size; keep circling; wait near the boss portal without using it. Sir Oofie, Monke or Dicehead.
- RTE-53 (1 source, E): arrive at level 200+ on stage 3 for the 6-minute quest.
- RTE-54 (1 source, A, 1.0.19): top players hold stage 2's swarm 10 minutes or more at about level 560.

## Silver

- RTE-55 (data): challenges multiply Silver by 1.5 to 2.
- RTE-56 (3 sources B, H, L): higher tiers pay more; blue pots drop Silver; farm the highest tier you clear reliably.
- RTE-57 (sourced rates, weak): about 5 to 15 Silver per run on tier 1, 50+ on tier 3 (B; a search summary gives 40 to 60). **No Silver-per-hour figure exists.**
- RTE-58 (2 sources, L and B, opinions differ): Silver upgrade and Silver Tome add income; several call the tome a poor use of a slot. A says Silver accrues anyway; do not farm it specially.

## Rank (Gold skins)

- RTE-59 (search summaries only, **pages not readable**): rank is driven by XP/levels reached; with XP prioritised, rank 100 in about 1 to 4 runs (a level-251 Vlad total over 4 runs reached rank 101). No XP table found: decode from code.

## Open

- Conflicts: Fragile weapon choice (RTE-29); Pacifist build (RTE-30); Silver-gain value (RTE-58); unlock order has a single source.
- To confirm in data or code: tier 3 boss weapon disable (RTE-15); Holy Book from Fragile (RTE-29); Toggler-exempt entries (RTE-12); Spaceman passive (RTE-47); Crypt key duplication (RTE-48); rank XP; Silver formula.
- Not covered by any readable guide: Desert tier 3, Loot Goblin, Minimalist and Crypt Escape builds, no-damage on tiers 2 and 3, Desert tier 2/3 and Graveyard speedruns, 500,000-kill route for Roberto, crypt-time skin routes, item unlock order, Silver per hour.
