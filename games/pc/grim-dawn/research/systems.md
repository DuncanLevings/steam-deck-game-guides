# Systems — Grim Dawn 1.3.1.2 + Grimarillion v98

Status: **draft (2026-12-21).** Every system below has its game data read (where the data holds it) and at least one dedicated source. Each lists how it unlocks, its caps and how to use it well. This file becomes the handbook outline.

Evidence keys:
- **D001**: decoded game data (`data.md`).
- **S001**: GrimTools checklist and map data.
- **W001/W002/W003**: the walkthroughs (`stages.md`).
- **SYS-F, SYS-P, SYS-E**: dedicated-source notes in `source-notes/systems/` (private): `factions.md`, `progression-crafting.md`, `endgame-modes.md`. Each note lists its URLs and dates.
- **OFF**: the official guide at grimdawn.com/guide (undated, partly outdated).
- **PN**: Crate patch notes 1.2.1.3 (2024-12-17), 1.3.0.0 (2026-07-22), 1.3.1.2 (2026-11-16).

Where the game data and a web source disagree, the game data wins.

## 0. Scope correction: unreleased content in the 1.3.1.2 files

- Drang'Gal Fortress is announced for **1.3.2.0**, which has been in public playtest since 2026-12-21, with release "early 2027" (SYS-E: Grim Misadventure 204 and the 1.3.2.0 playtest changelog). The vanilla 1.3.1.2 map files already hold its 13 levels (D001, data.md §4), so the files ship ahead of the release.
- **Burning Depths** appears in no web source. Its four achievements (GDX355-358) have empty boss names in the text (data.md V6). Steam lists none of GDX350-359 (achievements.md).
- **Reading:** GDX350-359 are content that's pre-shipped and not yet released in 1.3.1.2, not just a Grimarillion gap. Drang'Gal (GDX350-353) is already excluded. GDX354 and GDX359 are Hardcore. **GDX355-358 (Burning Depths) are excluded as unreleased** (owner, 2026-12-21); revisit when 1.3.2.0 ships.

## 1. Character progression

### Levels and points (D001; SYS-P agrees)
- Level cap 100.
- Skill points: 3 per level up to 50, then 2 per level up to 89, then 1 per level up to 100. That's 237 from levels, plus 13 from quests (S001, data.md §7).
- One attribute point per level, +8 to Physique, Cunning or Spirit, plus 10 from quests. The in-game text still says +10; `playerlevels.dbr` (strengthIncrement, dexterityIncrement, intelligenceIncrement = 8) is what applies.
- Attribute effects (D001 `combatformulas.dbr`): OA and DA each gain 0.5 per point of Cunning and Physique; physical and pierce damage +1% per 2.45 Cunning, physical damage over time per 2.15; magical damage +1% per 2.15 Spirit, its damage over time per 2.00. Minimum chance to be hit 55%.
- Masteries:
  - you pick the first at level 2 and the second at level 10 (SYS-P);
  - you can't change a mastery, and the Spirit Guide can only lower its bar to 1 point;
  - skill tiers unlock at mastery bar 1, 5, 10, 15, 20, 25, 32, 40 and 50 (D001).
- Grimarillion doesn't change any of these numbers (no override of `playerlevels.dbr`).

### Respec (SYS-P)
- **Skills:** the Spirit Guide refunds points for Iron Bits, and the fee rises with use.
  - The exact price ladder conflicts between sources (one says 25 per point for the first 20, rising in bands of 20, up to 15,000 per point after 380), so it's left to check in game.
  - Grimarillion makes respecs free (data.md §4).
  - A modifier must be refunded before the skill it modifies.
- **Attributes:** only a Tonic of Reshaping refunds them.
  - Two come from quests; the sources disagree on which.
  - More can be crafted at Bella Fald, the hidden Celestial blacksmith in the Tomb of Herald Mathis (Elite and Ultimate; one source).
  - Grimarillion sells it for 12,000 (data.md §6).
- **Devotion:** the Spirit Guide refunds a star for Iron Bits plus an Aether Crystal, and a Tonic of Clarity wipes the whole tree. You can't refund a star that another constellation needs for its affinity.

### Devotion (D001, S001, SYS-P, OFF)
- **Cap:** 55 points with Ashes of Malmouth (D001).
- **Points:** one per shrine restored. Ruined shrines take materials, which get rarer on Elite and Ultimate; corrupted shrines need a guardian fight.
- **Shrine count:** 55 shrines on Normal (S001). All 55 need Rhowari Legacy, which needs Honored with the Rovers (stages.md).
- **Affinity:**
  - Crossroads stars are the way in, and five affinities gate the higher constellations;
  - affinity isn't consumed;
  - the strongest constellations give no affinity.
- **Celestial powers:** level caps are 20, 15 and 10 by tier, +5 each with Ashes of Malmouth (OFF).
- **Using it well:** plan the order with the build (build-notes: devotion order). Grimarillion makes refunds free.

### Difficulty and resistances (D001, overriding SYS-E's unverified forum figures)
- Normal, Elite and Ultimate. Elite and Ultimate unlock once you beat the base game's final boss (OFF).
- **Veteran mode:** Normal only, with tougher and denser monsters and better loot (OFF). Max difficulty means Veteran on Normal. **Not checked:** what Grimarillion's bundled Grimmest adds on top (open: build notes).
- **Resistance penalty:**
  - Elite: -25% to fire, cold, lightning, pierce and poison.
  - Ultimate: -50% to those five and -25% to aether, chaos, vitality and bleeding.
- **Death (softcore):** you lose XP, but never below the floor of your current level (OFF). The loss is 200 × level^2.25 × (XP into the level / 8,000) (D001 `experienceformulas.dbr`), and picking up your tombstone returns half of it (`RedemptionMultiplier` 0.5). Only one tombstone exists at a time (OFF). Grimarillion doesn't change the formula.
- **Legendaries:** almost absent on Normal; they drop from level-50+ sources, at low rates (OFF; forum comment).
- **Quest state per difficulty:** not confirmed by a source. Each difficulty replays the campaign, but whether faction choices carry over is open (§2).

## 2. Factions and reputation

### Tiers (D001)
- Nemesis -20,000; Hated -8,000; Hostile -1,500; Neutral 0; Friendly 1,500; Respected 5,000; Honored 10,000; Revered 25,000.
- Vendor discounts: Friendly 5%, Respected 8%, Honored 12%, Revered 20%. Hostile and worse cost more.

### What each tier unlocks (game text, D001; SYS-F agrees)
- **Friendly:** a new quest and the faction vendor.
- **Respected:** the bounty table, faction weapons, armour and blueprints.
- **Honored:** a new dungeon or quest, faction augments, accessories and **Writs**.
- **Revered:** rare augments, **Mandates**, elite weapons and armour.

### How reputation is earned (SYS-F)
- Quests, bounties, and killing members of the faction's enemies.
- A **Writ** (Honored) boosts reputation gain for the character who buys it. A **Mandate** (Revered) is a bigger boost and can be moved through the shared stash to other characters.
- The game allows one Mandate or Warrant per faction at a time (D001 text). A **Warrant** boosts infamy instead.
- Bounty caps and resets: not found. One 2018 report gives about +1,200 per bounty on Elite (single source, anecdotal).

### Friendly factions (D001)
- Base game: Devil's Crossing, Rovers, Homestead, The Black Legion, plus the choices below.
- Ashes of Malmouth: Coven of Ugdenbog, Malmouth Resistance, Barrowholm.
- Forgotten Gods: Cult of Bysmiel, Cult of Dreeg, Cult of Solael.
- Fangs of Asterkarn: Kurn, Noktukari (the faction achievement foa-327 calls "Hranaak"; slot User21).
- Grimarillion adds two hidden factions without reputation (Lanternkin, Winterkin).

### Choices and exclusivity (SYS-F; D001 flags)
- **Order of Death's Vigil or Kymon's Chosen:** you pick one, and the other turns hostile. A 2021 forum comment says the choice holds on every difficulty, but a Steam snippet says it's per difficulty. A forum claim that Necromancers can only join the Vigil isn't supported: the faction-selection script has no mastery check (D001). Each hostile side unlocks two Nemeses (Kymon: Iron Maiden and Curate Ignus; Vigil: Zantarin and Shriek).
- **Barrowholm and The Outcast:** each is friendly or hostile.
  - Hostile Barrowholm adds a dungeon and the Reaper Nemeses.
  - Hostile Outcast makes Anasteria a fixed boss.
- **Reputation lock:** Vigil, Kymon, Outcast and Barrowholm can't regain reputation once it's negative (D001 `noRepGainIfNegativeFactions`). So a hostile choice can't be undone on that character.
- **Forgotten Gods cults:** your choice speeds one cult and opens its quests, but the others don't turn hostile (SYS-F, single source). Each cult has its own Revered achievement, so all three at Revered looks possible on one character. **Not confirmed.**
- **Per difficulty (W001, spot-checked in stages.md):** the Kymon/Vigil pick is made once on each difficulty (three picks across Normal, Elite and Ultimate), and that faction relation and reputation reset with it (A3:104-105). The Forgotten Gods cult pick is permanent for its difficulty (ST-7). So the both-sides achievements fit one character: one side on one difficulty, the other on the next. This outweighs the 2021 forum comment (SYS-F). Still to confirm in play on Elite: whether reputation already earned with the *other* factions carries over (`faction-choice-per-difficulty`).

### Hostile factions and Nemeses (SYS-F, OFF)
- Infamy rises with kills (faster with bosses). It brings more heroes, then a Nemesis.
- Nemeses by faction:
  - Aetherials: Valdaran.
  - Chthonians: Benn'Jahr and Grava'thul.
  - Cronley's Gang: Fabius Gonzar and Vinn Ozmald.
  - Arkovian Undead: Moosilauke and Raddoth.
  - Beasts: Kubacabra and the Underking.
  - Aetherial Vanguard: Archmage Aleksander.
  - Eldritch Horrors: Kaisan and Ixall.
  - Bloodbound: Nyarlathon.
  - Several names rest on one source.
- A Nemesis chest has a high chance of epics plus blueprints and legendaries. The Nemesis achievements need 1, 6 and 10 kills on Elite or Ultimate (SYS-E).
- 1.3.0.0 retuned the Beast and Cronley's Gang thresholds (PN).

### Fangs of Asterkarn factions (SYS-F, W003)
- Kurn: reputation mostly comes from story quests (amounts in stages.md, W003).
- Noktukari: earned only through its repeatable tasks (W003: 200 kills +375, a full key-dungeon clear +1,500, 8 bosses +750).

### Using it well
- Do faction quests and bounties as you pass each hub. Buy Writs at Honored, then Mandates at Revered, and keep Mandates in the shared stash for later characters.
- The "Revered with many factions" achievements count from 15 friendly factions. Which factions count, and how many, needs the achievement text (achievements.md).

## 3. Crafting and items

### Blacksmiths (SYS-P, OFF)
- Angrim (martial) and Duncan (arcane) in Devil's Crossing unlock after a short Act 1 quest. Each adds one random bonus in a fixed range (Angrim: pierce resistance, armour or physical damage; Duncan: energy regen, elemental resistance or elemental damage).
- Etram Fald in Tyrant's Hold crafts random legendaries (Elite and Ultimate; single source).
- Other hub smiths: not found yet.
- **Blueprints:** learned with a right click, kept for every character in the mode (Normal and Hardcore lists are separate), never used up.
- 1.3.0.0 reclassified the expansion Magic recipes as Rare (PN).

### Components, augments, Inventor, Illusionist (SYS-P, OFF)
- Components snap onto gear, and weapon components grant a skill.
- The Inventor (Darlet, then Kasparov after his quest):
  - removes a component, but only the item or the component survives;
  - dismantles items for materials;
  - transmutes sets (Forgotten Gods);
  - rerolls affixes with Alteration (Fangs of Asterkarn).
- An augment binds the item to the character (2017 source). Faction-vendor items are bound too.
- The Illusionist (Ashes of Malmouth) changes how items look.

### Relics (OFF)
- Empowered from level 18, Transcendent from 35, Mythical from 60. Each tier uses relics of the tier below.
- One relic comes from an Act 2 quest; the rest are crafted, with a random bonus.
- 1.3.0.0 retuned eight relics (PN).

### Rarity and loot (OFF, PN)
- Magic, then Rare (about level 8), Epic (about 12), Legendary (about 50). Sets come as Epic or Legendary, with 2- to 5-piece bonuses.
- Monster infrequents drop only from their monster. Since 1.3.0.0 they always drop at the top of your level range.
- One-shot chests guarantee an epic, once per character. The achievements need 10, 20, 25 and 30 of them (SYS-E).

### Fangs of Asterkarn item systems (OFF, SYS-P)
- **Ascension** (Runekeeper Jornn, Kurnhold): adds one Ascended affix, chosen with your masteries in mind. It costs Soul Echoes, Fragments and Iron Bits.
- **Awakening** (the Runed Orb in Elderveil, through Elder Noktukari's cave): turns a supported Epic into a fixed Legendary and uses up the Epic. It costs Ashes of Awakening. Awaken first, then Ascend.
- **Altar of Ascension** (Kurnhold, any difficulty): offerings bias loot and raise the chances of Ascendant features, for that session only.
- **Cauldron:** potions from a vial plus two aspects, using a Tonic of Mending and an Elixir of Spirit. Its location isn't confirmed.
- **Magma Orb:** made from an Inert Orb plus 10 Tainted Flesh at the cleansing altar; it melts ice (W003, stages.md).

### Inventory and stash (SYS-P, D001)
- Quest bags: 4 found in stages.md (And Not a Drop to Drink, Clearing the Way, and one each in Acts 3 and 4). A 2017 source gives 5 in total.
- Stash: a personal stash, plus a shared stash upgraded with Iron Bits. 1.3.0.0 added shared Components and Materials pages.
- Grimarillion bundles a larger inventory ("Hoarder").

## 4. Endgame modes

### Shattered Realm (Forgotten Gods; OFF, PN)
- **Entry:** Mazaan at the Conclave of the Three, using Waystones crafted at a blacksmith. Each run uses one Waystone.
- **Runs:** each shard is split into chunks and ends with guardians. Mutators run from 1 to 8. A timer cuts the reward when you're slow.
- **Souls:** they give progress and a stacking buff.
- **Shrines:** free since 1.3.0.0; earlier patches needed materials.
- **Rewards:** Rune augments and SR sets, some of them Ultimate-only.
- **Numbering:** 1.2.1.3 renumbered the shards (old 75-76 became 30-31), and 1.3.1.2 eased physical damage from shard 32 up.
- **Open:** the current top shard and the Waystone tiers. Grimarillion's Shattered Realm content is noted in data.md §4.

### Crucible (DLC; OFF, PN)
- **Modes:** Aspirant, Challenger and Gladiator. Each unlocks from wave 100 of the one before, or from merits; 1.3.0.0 also counts waves 110 and 160. Checkpoints at 50, 100 and 150 are open to every character.
- **Every 10 waves:** cash out or continue.
- **Tributes:** they buy beacons, banners and Celestial Blessings, and restarting at a higher wave costs them.
- **Wave count:** sources conflict, giving 150, 170, 180 and 200. Fangs of Asterkarn's "Crucible Expanded" adds 30 waves. The achievement only needs Gladiator wave 150 with the 6th spawn point (achievements.md). Entered in to-confirm.md as `crucible-wave-count`.

### Roguelike dungeons (OFF, SYS-E, stages.md)
- Steps of Torment, Port Valbury, Bastion of Chaos and Ancient Grove (keys, base game and Ashes of Malmouth), Tomb of the Heretic (Forgotten Gods, through Riggs' Paying Debts).
- Vault chests don't give legendaries on Normal or Elite.
- **Not released in 1.3.1.2:** Drang'Gal Fortress and Burning Depths (§0).

### Ascendant mode (Fangs of Asterkarn; OFF)
- **Requirements:** Ultimate and level 100; you toggle it from the main menu.
- **What it adds:** Tempest Totems, Resplendent Troves, Marked by the Void chests, Ascendant's Spoils in the roguelike dungeons, and the Dread.
- **The Dread:** Celestial Essence raises its spawn chance.
- **1.3.1.2 changes:** monster health -5%, and the altar damage bonuses are reverted (PN).

### Exploration (OFF, SYS-E, S001)
- **Riftgates:** you open them on contact; some need a wave fight first.
- **Lore notes:** the achievements need 5, 20, 50, 70 and 85. The total count comes from the S001 checklist.
- **Monster totems:** placement varies.
- **Hidden caches** (Fangs of Asterkarn; achievements foa-348 for 1 and foa-349 for 10). **Settled from the data (D001, 2026-12-21):**
  - They're the "Ancient Offerings" chests: the 18 potion-chest records flagged `countsAsHidden` (the stat the achievement counts is `NUM_HIDDENCHESTS_OPENED`). One per area in Frostveil Highlands, the glacier, the hot springs, Wightmire, Bloodgrove, East Marsh, Port Valbury, the Infested Fields, the Depths, Asterkarn Valley, Burrwitch, Gloomwald, Ugdenbog (two), Malmouth, Old Arkovia and the Jagged Wastes, plus one Ultimate-only.
  - They're invisible until revealed. The cauldron's **True Sight** potion aspect ("hidden objects become revealed") does it; its recipe is sold by the Noktukari vendor at **Revered** for 100,000. Without it the game says you "lack the sense" to reveal the magic nearby.
  - So the route needs Revered with the Noktukari, then a True Sight potion while passing 10 of the 17 areas. Exact chest spots in each area aren't in the records (they're map placements): found in play, with the potion running.

### Endgame targets (for endgame.md)
- Ultimate and Ascendant campaign, Shattered Realm 32+, Crucible Gladiator 150, the Dread, and the superbosses.
- Superbosses: first pass in `endgame.md`.

## Open items from this sweep
- `faction-choice-per-difficulty`: does reputation and the Vigil/Kymon, Barrowholm, Outcast and cult choice reset on each difficulty?
- `crucible-wave-count`: the top wave in 1.3.1.2.
- The respec price ladder (base game only; free in Grimarillion).
- The top Shattered Realm shard and Waystone tiers in 1.3.1.2.
- The cauldron's location; the bounty limits.
