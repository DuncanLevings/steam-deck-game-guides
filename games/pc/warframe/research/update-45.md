# Update 45: Tau, full read (key U)

Source U01: `source-notes/wiki/update_45-_tau.md`, read whole (coverage at the end). `L###` = line in that file. Released 9 Dec 2026. Hotfixes 45.0.1 (9 Dec, L1617), 45.0.2 + 2.1 (10 Dec, L1266), 45.0.3 (15 Dec, L989), 45.0.4 (16 Dec, L803), 45.0.5 + 5.1 (17 Dec, L689).

**Newer hotfix:** none found (checked 2026-12-31). The official PC patch notes list ends at 45-0-5 (U02, U03).

Cosmetics, one line: Brysko, Kullervo Prime, Koumei, Cleaving Glaive, Fornax and TennoGen skins, armour, emotes, dojo decorations and Captura scenes were added (L529-654, L4761-4962); no guide effect apart from what is listed below.

## 1. Changes that affect the guide

### 1.1 Quest, access, new-player order
- Tau quest needs every main quest through the Prologue to Tau chapters (Lua, Vessel, Eris Mortem) plus Rising Tide (L1877). 45.0.1: Rising Tide and an installed Reliquary Drive are explicitly required; an account with a Market-bought Railjack but no Cy or Drive was pulled out of the quest (L1625-1629). The same line says the Market Railjack purchase is retired.
- About 2 h; other content stays playable while it is active (L1883). Has Operator, Drifter and Warframe combat, so bring geared loadouts (L1891-1893).
- Rewards: Brysko main blueprint by inbox, Honoria, access to Tau (L1897-1907).
- Stuck-quest fixes: no quest key after Eris Mortem (L1431), The War Within could not be completed, Duviri Drifter could not parry (L1341-1345), The Hex progression stop (L1277-1279), New War Helminth door (L1059). All fixed.
- Access: Navigation console > Tau, or the Dark Refractory in the Sanctum Anatomica (L1949-1965). After 45.0.2 the Tau option opens Tau Navigation once the quest is done (L1299); 45.0.3 the fast-travel Navigation goes to the last visited chart (L1011); 45.0.4 adds an Origin/Tau swap button (L813).
- No change to the early new-player flow (tutorial, early planets) appears anywhere in the notes.

### 1.2 Star chart and mission rules in Tau
- Two regions, 12 missions: Fornax 6, Perita 6 (L1915, L2752, L3470). Enemy levels 70-75, Steel Path 170-175 (L1979).
- Mastery for first clear of nodes, again on Tau Steel Path (L1987-1989). The page's "1,000 Mastery Points each" reads as a total for the set, but is ambiguous: take the number from the Mastery data.
- Endless missions scale like Void Cascade on the Zariman (L1983).
- Not usable: Resource Drones (L1993), K-Drives, Necramechs, Atomicycles and other Origin vehicles (summoned ones such as Merulina work) (L1995-1997), Stalker/Grustrag/Zanuka/Wolf beacons (L1999). Allowed: On Call Crew, Air Support (L2001). Ayatans drop (L2003). Credits display as "Bits", same balance (L1985). Nightwave acts count (L1991).
- Falling into the abyss on Fornax kills (L2771). Grapple anchors and grapple Mercy Kills on some flyers (L2633, L2769). Extraction: use the Dorakk's warp (L2773). Fornax missions end at another hub (L2310).

**Fornax** (hubs Lastbloom Lounge, Manifold 90-BF, Elder Rustgarden; L2036)
| Mission | Goal / rotation | Notable rewards | Bounty hubs |
|---|---|---|---|
| Racket (endless) | deliver Stolen Chips to 2 Kin groups to extract (L2793) | Dabormu, Vondar, Rain & Shine parts, relics (L2799) | Manifold, Rustgarden |
| Mayhem (endless) | 100,000 damage value to extract (L2828) | Rain & Shine BPs, relics (L2834) | Lounge, Manifold |
| Assassination: Jeldrin & Zoff | boss | Vondar BPs, relics (L2857) | Lounge, Rustgarden |
| Void Cascade (endless) | cleanse 4 Exolizers (L2878) | weapon parts, relics | Lounge, Rustgarden |
| Spy | own vault system (L2905) | Dabormu BPs, relics | Manifold, Rustgarden |
| Survival (endless) | 5 min per rotation; Security Bypasses shorten it (L2928-2932) | weapon parts, relics | Lounge, Manifold |
Bounty hub lists: L2970-2998. All rewards include Chips.

- **Fornax Bounties:** mission plus a bounty objective, both needed; some can fail (L3001-3003). Guaranteed Standing; Steel Path adds 1 Steel Essence and one Fornax arcane (L3009-3027). Brysko parts: Lounge Neuroptics, Manifold Systems, Rustgarden Chassis (L3034-3072). Also Aya, Endo, Ayatans, Portau cards, resources.
  - 45.0.5.1 removed the "Kill x Eximus" objective (L698) and 45.0.5 removed the "Drown the Drowners" modifier (L732), both "until the new year" (restore date unknown). Insurance Nightmare modifier needs at most 15 High Value objects (L750).
- **Nightwalks:** combat-free hub-to-hub walks; resources, Portau cards, Informer clues; no Steel Path (L2215-2265). **Ringway:** drive between hubs, cannot fail; 1,000 Chips per pickup, 500 per kill (L2273-2300).
- **Black Rain** (random in missions) turns enemies Hive-drowned; they and Vulchies drop Hive-Drowned Cores (L2639-2649). Eidolon Rainseeds (were "Protective Motes"): 45.0.1 absorb by context action (L1631).
- **Three-Eyed Jesters:** slot machines; mission-only Jackpot weapons, squad buffs, 25,000 Chips, or an Eximus ambush; 5 min cooldown each (L2653-2694). Ammo restore/efficiency do not affect Jackpot weapons (L2677, fix L910).

**Perita** (hub World-Seeder Oasis; strict unlock order, also on Steel Path, L3472-3484, L3880)
1. Olivine, Exterminate. Unlocks the Oasis (L3235).
2. Ooid, Sandstorm Survival. Page: needed an Oasis visit (L3519); 45.0.2 unlocks it directly after Olivine (L1437).
3. Coral, Harvest (endless; extract after 3 pollinations).
4. Silica, Engineer Defense.
5. Basalt, Convoy (endless).
6. Garnet, Assassination: Ancient Thumper (needs all others).
- Rewards: Prime Legends relics and Rare Specimens in all; Perita arcanes from Sandstorm, Harvest, Convoy, Thumper (L3506-3669).
- Sandstorm Survival: storm damages health and strips armour; Abrasion Shields give Overguard (pickup 2,000, tower 10,000); leave/continue choice per rotation (L3523-3534).
- Ancient Thumper guaranteed: 5 Distilled Lashali (10 Steel Path), one Perita arcane, one Rare Specimen (L3416, L3638-3650). 45.0.2: rarer specimens in its table, Steel Path guarantees Vespidae (L1293-1295). 45.0.3 fixed the Lashali amount (L1065-1067).

**Fissures:** up to two Omnia fissures in Tau, Normal and Steel Path: Fornax Survival, Void Cascade; Perita Harvest, Convoy; more planned (L3926-3939). Spawn fixes: Origin (L1681), Fornax (L762). No Void Fissures in Höllvania (L1215).

**Tau Steel Path:** needs only Steel Path unlocked, not completed (L3878). Hokra Brothers (five) replace Acolytes and arrive a bit sooner (L3866-3870). Kill: 2 Steel Essence plus one of five exclusive arcanes (L3888-3902). Steel Path Incursions also appear in Tau (L3874). Fixes: no longer full-heal in Black Rain or stay invulnerable (L1351-1353), level cap and core hitboxes (L1101-1105).

### 1.3 Enemies
- Fornax Drowners: weak Cold and Electricity, resist Toxin (L264). Sump Dazannah: weak Impact and Tau, resist Radiation (L320).
- Sentient damage adaptation works again after years broken: Sentients are tankier (L5048-5050). Affects Origin System Sentients too.
- Codex: 30% of a faction scanned unlocks its Simulacrum battlegroup (L2631, L3466). Sump Cataphract/Grenadier Codex entries restored (L960).
- Fornax spawn density was changed in 45.0.2, .3, .4 and .5 (see section 2). Fornax Eximus spawn problem still open at 45.0.5.1 (L700).

### 1.4 Syndicates, hubs, currencies
**Fornax Alliance** (Fonties: Urxon, Plix, Plax; ranks 1 Curiosity to 5 Blockbuster; L2342)
- Standing only from Fornax bounties and Portau card turn-ins at Garvon (Lounge): Joker 500, Jack 1,000, Queen 1,500, King 2,000, Ace 3,000 (L2352-2370). Cards are also rank-up sacrifices; get them from pickups, bounties, or resource trades (each once per store rotation) (L2375-2383).
- Rank 3 unlocks the Fornax Informer. Rank 5 unlocks Natahgasa's store (Kuva and evergreen items for Fornax and Perita resources; no Moonflesh) (L1941-1943, L2397, L3454). Each rank gives a chosen reward (L2389).
- Rank 5 needs 100 Chimeric Distillate (L738). 45.0.5 raised its enemy drop rate, added waypoint and pop-up (L736-742).
- Vendors: Takkatamma (Brysko blueprints, extras; L2089, L4001); Vyathan (Dabormu, Rain & Shine, Vondar blueprints; L2132-2136); unnamed Rustgarden vendor (4 Fornax arcanes for Standing, cosmetics for Chips; L2148-2198). 45.0.5: Rain & Shine Right Gauntlet BP 15,000 to 5,000 Standing (L744).
- Resources: Chimeric Distillate, Sentient Vitalizer, Universal Amniotika, Lastbloom Signet, Hydraulystic Fluid, Chips, Hive-Drowned Core (L2700-2748).

**Cleaving Glaive** (Perita; ranks Ancient Foe to Glaive-Friend; L3382)
- Standing from Rare Specimens handed to Catulast; also rank-up sacrifices (L3398, L3410). Coleoptera Lashalus 500, Coprophage Feaster 1,000, Blattodea Skitter 2,000, Mantodea Imperatrix 2,500, Apexis Gouger 2,500, Vespidae Lashalus 5,000 (L3426-3436). Identified on extraction (L3414). Sources also Sandstorm Commander and Sump Cataphract (L3418).
- Catulast: Prime Legends relics and Perita arcanes for Standing; Aya bundles 5, 10, 15 per week for Distilled Lashali (L3356-3374). Neressh: Sclera Tint Eyedrops, skins, signas, decorations (L3254-3344).
- 45.0.3 fixed duplicate rank-up offerings that blocked ranking (L1083). 45.0.5 added missing relics Lith N27, O8, Neo D11 (L772).
- The notes give no daily Standing cap rule for either new syndicate.

**Fornax Ante** (Fornax missions only; all chosen upgrades always active; free swaps; L2499-2505)
Each hub: 5 challenges, each a choice of two, then a capstone.
- Lounge: spin Jesters 10 (both health+energy / +10% jackpot); 500 Jester-weapon kills (more orbs / more ammo); 15 undetected Spy vaults (+10 s alarm / 2 laser rolls); 10 Portau wins (+15% duration / +5 s combo); absorb 20 motes (Blast ammo / Viral ammo, 30 s). Capstone: double Rend energy orb chance (L2509-2539).
- Manifold: 100,000 Ringway Chips; 25 mercy kills on Aerolysts or Alkonosts; 20 bounties; 60 Flora Planters; 10 Assassinations. Upgrades include +25% Cold/Radiation or +25% physical damage and reusable Air Support allies. Capstone: Marrow spreads past 8 stacks (L2544-2574).
- Rustgarden: 100 Vehiculysts on Ringway; 50 Dowagers before drop-off; 100 Anchors; 2,000 Black Rain enemies; 100 Vomvalysts. Upgrades include +25% Heavy Weapon damage to Sentients, energy/health regen in rain, +50% Overguard damage or -25% Eximus ability damage. Capstone: Bind +2 stacks (L2577-2607).

**Fornax Informer** (rank 3): three cases with 10, 9 and 10 clue newspapers, found one at a time in hubs and Nightwalks; wrong accusation locks until daily reset 0:00 UTC; rewards not listed (L2403-2475). 45.0.3: clues go only to the picker (L1181).

**Portau** (Lounge tables or the Market decoration): bet 10,000 Chips vs House (win 20,000), 15,000 vs Tenno (win 30,000); 1 min inactivity forfeits vs players only; leaving forfeits (L3101-3207). Honoria come from it (L3217).

### 1.5 Prime Legends and item availability
- Permanently unvaulted: Ash, Ember, Frost, Loki, Mag, Mesa, Nova, Nyx, Rhino, Volt Primes (L3678). With: Boar, Boltor, Latron, Soma, Vectis; Akbronco, Akjagara, Bronco, Hikou, Sicarus, Vasto; Ankyros, Bo, Dakra, Glaive, Reaper, Redeemer, Scindo; Wyrm, Carrier; Odonata (L216-226).
- Free route: Perita drop tables or Cleaving Glaive Standing (L3692-3696). Relics: Axi A27 B13 F6 N26 S22; Lith G16 M11 M12 N27 O8 V20; Meso S24 B14 C16 E9 S23 V19; Neo A26 D11 L9 R7 R8 (L3699-3705). Regal Aya packs are paid: not for this account.
- Nyx Prime blueprints also still from Corpus Railjack; Volt Prime relics also from Baro (L3680).
- **Vaulted now:** Lavos Prime, Cedo Prime, Dual Zoren Prime (L4125-4131).
- New: Kullervo Prime, Rauta Prime (every pellet adds combo), Vitrica Prime, via Prime Access (paid) and relics; the notes give no relic sources (L4065-4095).
- Meso V20 retired for V21 (V20 held the Vadarya Prime BP as common); owned V20s still work (L1317-1319).
- Ducat price of Boar Prime and Fang Prime blueprints 15 to 25 (L754).
- Relic bugs fixed: Axi B13 / Meso V19 gave built Carrier/Wyrm Prime (L1377); wrong-era Legends relics selectable (L1387).

### 1.6 New equipment and how to get it
- **Brysko:** main BP from quest; parts from the three hubs' bounties or Takkatamma Standing; or Market (Platinum) (L3985-4003). Passive: play Laika to collect cores and revive. Abilities: Deadman's Hand (Helminth ability, L3957), Takedown (Railjack ability, L3963), Blood Gambit, Corecracker (exalted revolver).
- **Laika:** moddable Hound companion tied to Brysko, adapts to damage; claws Stena-Zix (L3977-3983). Stena-Zix cannot have Rivens (45.0.2, L1373). The notes do not say whether either gives Mastery.
- **Vondar** (shotgun, charged homing alt fire), **Rain & Shine** (fists), **Dabormu** (tonfas, slide orbs apply Tau): blueprints from Fornax mission rewards or Vyathan Standing; or Market (L4023-4061).
- Loadout slot purchase cap 35 to 36 (L4013).

### 1.7 Damage and status
- New: **Bind** (Impact+Tau) killed enemies pull others within 5 m, +1 m/stack, 10 stacks. **Marrow** (Puncture+Tau) 15% of damage received redirected to the afflicted enemy, 8 stacks, 80% total across enemies. Sources count separately (you, companion, squad). **Rend** (Slash+Tau) 20% health orb and 5% energy orb chance per stack, 10 stacks (L343-347, L4204-4218). The intro says Marrow is +5% per stack (L345).
- Weapon needs base physical damage; an IPS mod plus a Tau mod; Tau does not roll on Rivens; claws need Sensate Claws plus Brute, Disabling or Precision Conditioning (L4219-4223).
- Tau status: +10% status chance vulnerability per stack, max 10 (unchanged, L4146). Tau now spreads with Contagious Bond (L5136).
- IPS Riven bonuses x1.5 (L4227).
- Recursion: unchanged in the end (section 2).

**IPS mod rework** (max rank; L4225-4452). "was to now":
| Group | Mods | Change |
|---|---|---|
| Single +90 | Rupture, Disruptor, Concussion Rounds, Heavy Trauma, Comet Blast, Meteor Crash (Impact); Piercing Hit, Flechette, No Return, Sundering Strike, Quasar Drill, Nebula Bore (Puncture); Sawtooth Clip, Shredder, Razor Shot, Jagged Edge, Zodiac Shred, Astral Slash (Slash) | +90% to +150% |
| Primed | Primed Heavy Trauma | +165% to +275% Impact |
| Single +120 Impact | Crash Course, Full Contact, Pummel | to +180% Impact +60% Damage |
| Collision Force | | +120% to +180% Impact +60% Melee Damage |
| Single +120 Puncture | Piercing Caliber, Breach Loader, Bore, Auger Strike | to +180% and +1 max Puncture stacks (note below) |
| Single +120 Slash | Fanged Fusillade, Sweeping Serration, Maim, Buzz Kill | to +180% Slash +45% Status Duration |
| +90 with 60% status | Saxum Spittle, Saxum Thorax (Impact); Jugulus Spines, Jugulus Barbs (Puncture); Carnis Stinger, Carnis Mandible (Slash) | +90% to +120%, status unchanged |
| Accelerated Blast | | +60% to +90% Puncture, +60% Fire Rate |
| Rending Strike | | +80% Puncture +60% Slash to +110% +90% |
| Amar's Contempt | | +30% to +60% Slash, +90% Melee Damage |
- Page error: the four Puncture mods are printed as "+180% Impact" (L4318, L4330, L4345, L4360). The decoded mod table gives Piercing Caliber +180% Puncture (U04, checked that one only). Piercing Caliber's +1 stack does not yet apply to Marrow (L4320).

### 1.8 New mods (max rank)
| Mod(s) | Stats | Source |
|---|---|---|
| Sensate Rounds (rifle), Strike (melee) | +90% Tau | Drowner Clotholyst (L4154-4176) |
| Sensate Shell (shotgun), Edge (archmelee, +120%) | +90% Tau | Stevidact, Aerofolis, Aeroglabe, Aerospira (L4158-4188) |
| Sensate Shot (pistol), Barrel (archgun, +120%) | +90% Tau | Drowner Raknolyst (L4166-4194) |
| Sensate Claws | +90% Tau | all Drowners (L4178) |
| Caustic Induction, Ruinate, Fortuity, Span, Bloodlust, Severity, Barillet | +60% Corrosive plus: 40% fire rate, 40% crit damage, 40% crit chance, +1 range, 10% attack speed, 40% melee damage, 40% max ammo | L4536-4562; drop 6% from Sump enemies after 45.0.4 (L836-838; U04 confirms 6%) |
| Focus Fire (rifle), Overkill (shotgun), Crack Shot (pistol) | +180% weak point damage + 60% Electricity / Toxin / Cold | enemy drops (L4506-4516) |
| Exploitation (rifle), Death Sender (shotgun), Final Mercy (pistol) | +300% weak point damage on Mercy-open enemies | enemy drops |
| Point Attraction | weak point hits apply Void for 2 s | enemy drops |
| Regenerating Vitality | +75% Health, +25 Health/s | L4464; U04: Drowner Alkonost/Brachiolyst/Soldato, 3% mod chance x 5.23% |
| Evasive Recovery | +450 Armor, +30 Health/s 5 s after parkour (no multi-stacking, L768-770) | same Drowners |
| Elemental Focus (aura), Sentient Training (aura) | +12% squad Status Chance; +60% squad Overshields | U04 for Elemental Focus |
| Essence Siphon, Detonation Injector (Parazon) | Eximus mercy refills with elemental ammo 10 s; mercy explosion 45% remaining health Blast, 9 m | L4474-4478 |
| Kinbound Hornet Strike, Kinbound Gunslinger (secondary) | +220% damage / +132% fire rate, x1.33 vs Sentients | free by inbox after Jade Shadows: Constellations (L4492); Umbral polarity |
- 45.0.4 raised drop chances for Fornax uncommon/rare mods: all weak point and Sensate mods (L842-870); new values not stated. Some enemies only spawn near particular hubs (L874). The full mod drop list the note mentions is not in the saved page.
- Umbra Forma works on Secondaries; description lists max rank Warframes, Secondary or Melee (L4494, L5005).

### 1.9 Arcanes (13, max rank)
| Arcane | Slot | Effect | Source |
|---|---|---|---|
| Arcane Transposition | Warframe | above 1,000 Health, convert 6 Health/s to Energy | Fornax bounty / Rustgarden vendor |
| Melee Scourge | Melee | 15% on hit: 7 random statuses while combo under 5x | same |
| Secondary Dauntless | Secondary | spend 18 Overguard per hit, base damage +200% of it | same |
| Shotgun Chipflip | Shotgun | **final (45.0.4):** 3 pellets on weak point: +150% crit chance 5 s; 3 off weak point: +150% crit damage 5 s (L822-824) | same |
| Arcane Excision | Warframe | ability Slash: +12% health regen 6 s (45.0.3 fixed a 100x bug, L1077) | Perita / Catulast |
| Arcane Glacier | Warframe | ability Cold: +60% ability damage on Cold targets 7 s | same |
| Arcane Rapport | Warframe | ability Blast: companion weapon damage +300% 5 s | same |
| Primary Darkshot | Primary | damage Overguard while invisible: +300% crit chance 24 s | same |
| Arcane Barricade | Warframe | exalted weapon out: damage reduction set to 70%, overrides other reduction | Hokra |
| Arcane Investment | Warframe | energy pickup: +12 max energy, to 600 | Hokra |
| Arcane Thermodynamic | Warframe | energy pickup +24% Cold, health pickup +24% Heat weapon damage, 10x, 20 s | Hokra |
| Magus Phase | Operator | Void Sling damage from Impact stacks, 15 m | Hokra |
| Secondary Targe | Secondary | on shield break, 3 s: weak point kills restore 48% shields | Hokra |
Effects L4579-4641. Jade Shadows arcane collection added to Loid's Vosfor store (L4961). Magus Phase can be dissolved (L1389).

### 1.10 Other Warframes, weapons, companions
- Augments (L4647-4669): Rakhali's Charge (Dagath; Perrin, Red Veil), Redline Barrage (Gauss; Arbiters, Perrin), Undying Rampage (Inaros; Arbiters, Perrin), Blazing Glory (Jade; Arbiters, Red Veil).
- Nyx passive no longer doubles with one weapon (L1209). Kullervo Wrathful Advance: hold performs a Heavy Attack (description, L5007).
- Fixes that change build behaviour: Blocking Angle capped at 180 degrees (L5038-5040); Okina and Dual Ichor Incarnon no longer recurse from Gas kills (L5056); vehicles (Merulina, Necramechs) now trigger mods and arcanes (L5060); Primary Compression works on Archguns and area alt fires (L5070-5072); sequential reload survives bullet jump (L5068); Momentous Bond works for clients (L5058); Hunter Synergy triggers from projectile primaries (L5062); Mecha Empowered counts for the set (L5052); Garuda talons get elemental augment buffs (L5044); Primary Plated Rounds off the Haalvu (L5114).

### 1.11 Economy, farming, rewards
- Kuva Siphon harvest 550-700 to 1,100-1,400; Kuva Flood 1,100-1,400 to 2,000-2,800; Kuva Survival capsule 200 to 500 (L4969-4975).
- New Aya sources: Catulast bundles (30 per week total for Lashali) and Fornax bounties (L3372, L3046).
- Moonflesh sells for 100 Credits (L4983).

### 1.12 Focus, Railjack, open worlds, hardest modes
- Focus: no change. Open worlds: no rule change; fixes to Archwing Launcher at the Cetus steps (L5152) and Oraxia thread at open-landscape gates (L5154).
- Railjack: no rule change; Brysko has a Railjack ability; Protea energy orbs usable while piloting (L5088); UI and SFX fixes (L5240, L5304).
- Temporal Archimedea and Descendia: script fixes only (L984, L1263).

### 1.13 UI, controls, pausing, performance, Steam Deck
- Nothing on pausing, Steam Deck, Proton or controller layouts. One controller fix: Portau card cursor (L1549). Mission Progress screen and Portau are usable as normal; vs-player Portau has a 1 min forfeit (relevant when switching to the guide) (L3127).
- Download: about 4.37 GB (DX11), 4.95 GB (DX12) (L1717-1719). Steam asks to accept the EULA before playing (L1721).
- Photosensitivity: Fornax red lightning cut (L1287, L1119); 45.0.5.1 lets the Visual Effects Intensity slider go to zero (PC only). Skybox flashes in parts of the quest remain; support can skip a quest stage (L704-716).
- New per-enemy lighting shader (L524); new shadow lighting in Tau (L2007).
- Performance fixes: Perita lighting (L1641), Ancient Thumper (L1451), Sump Bushi (L944, L1169), Void Cascade Fornax (L1149), Hokra and Ringway effects (L1469-1471), Gyre Coil Horizon and Void Snare in the Jeldrin & Zoff arena (L1091), Magnetize with certain weapons (L5030), Gauss Redline Barrage (L1555), huge wishlists (L1591), Fornax spawn crash (L780), launcher crash (L1679).
- Chat notification sound much louder (L1313).

## 2. Changed, then changed again or reverted

| Topic | History | Final state |
|---|---|---|
| Status recursion | 45.0.3 stopped all status chance effects re-triggering (L997-1003); 45.0.4 reverted (L811) | As at launch. Blast was already restricted. Separate launch fixes (Okina/Dual Ichor gas) stay |
| Shotgun Chipflip | launch: status/weak point buffs; 45.0.3 stopped self-retrigger and duplicate buffs (L1003-1005); 45.0.4 full rework (L818) | crit chance / crit damage version. DE said compensation Alerts were planned (L826) |
| Ivara Quiver | U45 removed instant alt fire in Artemis Bow; 45.0.3 reverted (L1013) | pre-U45. Inference: the U45 Arcane Concentration fix (L5096) went with it |
| Mag Magnetize | U45 performance change (L5030); 45.0.3 tentatively restored (L1017-1021) | mostly pre-U45; single-hit projectiles (Arca Plasmor) decay faster |
| Fornax spawns | 45.0.2 bounty fixes (L1349); .3 stuck enemies (L1079); .4 rate and Dowagers (L876-884); .5 squad spawn reuse doubled (L722) | 45.0.5 |
| Caustic mod names | Trigger, Ravage, Scope, Reach, Furor, Edge, Ammo Chain renamed in 45.0.2 (L1323-1335) | Induction, Ruinate, Fortuity, Span, Bloodlust, Severity, Barillet |
| Caustic / Sensate / weak point drops | raised in 45.0.4 (L838-870) | raised |
| Meso V20 | replaced by V21 in 45.0.2, hidden if unowned in 45.0.3 (L1027) | V21 |
| Tau navigation button | 45.0.2, .3, .4 (section 1.1) | swap button both ways |
| Thumper drops | 45.0.2 rarity, 45.0.3 Lashali amount | section 1.2 |
| Bounty objective and modifier | removed in 45.0.5 / 5.1 | temporarily out |
| Names | Sump Kaithes to Sump Steeds (L1165); Protective Motes to Eidolon Rainseeds (L1631) | new names |

## 3. Comparison with existing research (report only)

### systems.md
Contradicted:
- L144: says the Chipflip rework was in 45.0.3. The rework is 45.0.4 (L818); 45.0.3 only stopped retrigger and duplicate buffs. The recursion verdict itself is correct.
- L285: "175p bundle skips it". The Market Railjack purchase is retired (L1627).
Missed:
- L9, L23: Tau nodes give Mastery, Normal and Steel Path (L1987-1989). Check the 295+13 count includes them.
- L150, L161: Tau levels 70-75 / 170-175, Hokra Brothers instead of Acolytes, working Sentient adaptation.
- L165: Jade Shadows Vosfor collection (L4961). Arcane list and sources (section 1.9).
- L176: Helminth ability is Deadman's Hand; L282 area: Takedown is the Railjack ability.
- L244-256: Laika hound (moddable, not from Sisters, no Stena-Zix Rivens) is absent from the table.
- L285: Tau quest needs Rising Tide plus installed Reliquary Drive.
- L342-358: loadout purchase cap now 36 (L4013).
- L386-395: Informer daily lockout, Catulast weekly Aya, Garvon cards per store rotation; Kuva Siphon/Survival amounts raised (L394 weekly Kuva area).
- No section for the Fornax Alliance or Cleaving Glaive syndicates, Prime Legends, or Tau missions (another reader's scope is stated at L5).
- L117: drop sources differ by weapon type (section 1.8). "Alliance and Drowner Clotholysts" holds for Rounds and Strike only.
- L332-336: the Ante challenge list matches; only the upgrade effects are missing.

### builds.md
Nothing directly contradicted.
- L49 "no ability change for the shortlisted frames" holds.
- L53: matches (30 Health/s, no multi-stacking). Sources now known (Drowners, U04).
- L54: Mag's restore is "tentative" and projectile decay differs (L1017-1021).
Missed:
- L114 Dual Ichor: its Incarnon Gas-kill recursion was removed (L5056). Recheck the recommendation if it relied on that.
- L150 Laetum and other secondaries: Umbra Forma and the two Umbral Kinbound mods now apply to secondaries.
- L119 onward (endgame): Arcane Barricade (flat 70% DR for exalted users), Arcane Investment, Arcane Thermodynamic, Secondary Dauntless not considered; hardest content now includes Tau Steel Path and Hokra Brothers.
- L147: Brysko and Kullervo Prime are not considered.
- L22-23 Excalibur/Rhino guides unaffected; Blocking Angle cap may affect old melee advice.

### achievements.md
Nothing contradicted except:
- L181: says the Platinum Railjack bundle completes the quest. The Market purchase is retired (L1627).
Missed:
- L128 (K-Driven, 183): K-Drives do not work in Tau (L1995), so Tau play adds no distance. "Any open world" stays correct.
- L8: 45.0.4 fixed another Challenge tracking script error (L986) (already noted as 45.0.4; no change needed).
- The patch notes announce Honoria but no new Steam achievements.

### device-compat.md
Nothing contradicted. L53 spells Perita "Peritta".
Missed:
- L41-43: patch sizes and the Steam EULA prompt.
- L53: Visual Effects Intensity slider can now be zero; lightning and lighting performance fixes; new Tau lighting.
- L9-13 and L33: nothing on pausing in the notes; add that vs-player Portau forfeits after 1 min, so never switch to the guide during one.
- L55-58: no controller-layout change in U45.

## Open
1. Restore date of the two removed Fornax bounty items ("new year").
2. Whether Laika and Stena-Zix give Mastery; Mastery per Tau node.
3. Drop sources of the weak point mods, Sentient Training and the Parazon mods: partly in `drops.tsv`, not all checked.
4. Unnamed Rustgarden vendor and bounty giver (spoiler-hidden on the page).
5. Kullervo Prime relic sources.
6. Whether Fornax and Cleaving Glaive Standing have daily caps.
7. Whether DE's Chipflip compensation Alerts ran.

## 4. Coverage
Saved page lines 1-5501 of 5501, read consecutively: 1-1100, 1101-2200, 2201-3300, 3301-4400, 4401-5501. Patch notes run L686-5364; the rest is page header, contents and navigation.

## Checked after this read

The page prints four Puncture mods as Impact. The official data gives Puncture for all four: Piercing Caliber, Breach Loader, Bore and Auger Strike, each +180% with +1 maximum Puncture stack.
