# Difficulty: HD Hero Mode

Stage 2, 2026-12-26 (systems agent). Claim IDs are permanent. Sources in `source-notes/manifest-systems.md`.

## What Hero Mode is

- **DF-001** Selected when creating a file (after the names), available on a brand-new save without clearing the game. It cannot be changed later. [S053 §6; S054; S058; S051 whats-new] This settles the intake question.
- **DF-002** Damage taken is doubled. [S054; S050 versions; S051 whats-new]
- **DF-003** Recovery hearts never drop. [S054; S050; S051]
- **DF-004** The world is mirrored (the Wii layout; Link is right-handed). HD Normal keeps the GameCube layout. Every left/right, east/west and grid direction from a Normal-mode source must be flipped. [S050 versions; S051 whats-new; S057] Settled: S001, S003 and S004 use the GameCube = HD Normal layout and are flipped; Wii-version text matches Hero Mode as written (mods.md MOD-006; reconcile.md RC-00).
- **DF-005** Unlike The Wind Waker HD, there is no toggle: a Normal file cannot become Hero Mode. [S053 §6]
- **DF-006** The excluded Ganondorf amiibo would raise Hero Mode damage to 4x for the rest of the play session. Never scan it. [S054; S050 versions]

## Damage and healing that shape the route

- **DF-010** With no heart drops, healing comes from bottles, fairies, spirit springs, Ordon and Kakariko hot springwater, Yeto's soup in Snowpeak Ruins (2, 4, then 8 hearts), and save-and-reload only as retry, not healing. [S050 bottle-locations, walkthrough; S051 bottles]
- **DF-011** Buried hearts in the Cave of Ordeals: whether they exist in Hero Mode is **unconfirmed**; plan as if they do not. **data** Settled (final pass): they don't. The dig-spot actor `Digpl` skips a heart when the save's Hero flag is set (Zelda.rpx 0x02700EC4), and the item-table path spawns no heart in Hero Mode (0x02AD0D54, 0x02AD0E84). Cave dig spots: hearts in D_SB01 rooms 2, 17, 26, 33, triple hearts in rooms 6, 21, 44; Rupees in rooms 13 and 38 are unaffected. Fairies (item 30) are not covered by the heart check, so fairy pots still work [D00].
- **DF-012** Plumm, jars and pots that drop hearts in Normal give nothing useful for health in Hero Mode (follows from DF-003; **data** for pots that drop fairies).
- **DF-013** Great Spin needs full health, so in Hero Mode it is only reliable right after healing. [S050 howling-stones; S051 hidden-skills]
- **DF-014** Magic Armor stops all heart loss while rupees remain, at double rupee cost unconfirmed for Hero Mode. **data** Partly settled (GameCube code): 10 Rupees per damage unit per hit; whether HD Hero Mode doubles it is not checked (systems.md SY-153, relay R01). Settled: neither wiki says anything about Hero Mode or doubling [R01A; R01B]; still unconfirmed, plan with a reserve. Settled (final pass): Hero Mode doubles the damage before the Rupee cost is worked out, so a hit costs twice the Rupees (to-confirm.md Resolved → 22-faron-poes-and-magic-armor-magic-armor).

## Resource plan

- **DF-020** Carry at least one fairy at all times once a free bottle exists; a second bottle holds a red or blue potion. [S050 bottle-locations]
- **DF-021** Get bottles early: Sera's and Coro's are available before the Forest Temple ends; Hena's needs the pond; Jovani's arrives at 20 Poes with Tears. (SY-055)
- **DF-022** Heart pieces matter more than in Normal: every 5 is one more hit of buffer. Collect each as soon as its item requirement is met (`coverage.md`).
- **DF-023** Buy the Hylian Shield before Death Mountain's fire enemies (Ordon/Wooden burn). [S050; S051 cave-of-ordeals]
- **DF-024** Magic Armor (SY-150, SY-151) is the single biggest safety step: buy it soon after the Master Sword once rupees allow, and keep a rupee reserve while wearing it.

## Mandatory preparation before hard fights

Fallback advice (never a to-verify item): if unready, fill bottles with fairies and springwater, then retry from the last in-game save.

| ID | Fight | Bring | Source |
|---|---|---|---|
| DF-030 | Diababa | full health, bomblings are in the dungeon; a fairy if a bottle exists | S050 boss-guide; S051 bosses |
| DF-031 | Fyrus | Iron Boots, bow, Hylian Shield, a fairy | S050; S051 |
| DF-032 | Morpheel | Zora Armor, Iron Boots, Clawshot, a potion | S050; S051 |
| DF-033 | Stallord | Spinner, a fairy | S050; S051 |
| DF-034 | Blizzeta | Ball and Chain, soup in a bottle | S050; S051 |
| DF-035 | Armogohma | Dominion Rod, bow, fairy | S050; S051 |
| DF-036 | Argorok | Double Clawshots, Iron Boots, two heals | S050; S051 |
| DF-037 | Zant | arrows, bombs, Iron Boots, Zora Armor, two heals | S050; S051 |
| DF-038 | Ganondorf (all phases) | four full bottles (Tears first), full arrows, Magic Armor if rupees | S050 boss-guide; S051 bosses |
| DF-039 | Cave of Ordeals | see DF-040 | S050; S051 |

## Cave of Ordeals in Hero Mode

- **DF-040** Do it after the last dungeon item (Double Clawshots) and after the Great Spin and Mortal Draw, with about 17+ hearts, four bottles (Tears, blue potion, two fairies, one left empty for the floor-50 reward is better: swap a fairy out before 50), full bombs and arrows with the biggest bags, and Magic Armor with the Giant Wallet full. [S050 cave-of-ordeals; S051]
- **DF-041** Without Magic Armor, Hero Mode doubles the incoming damage on floors 46-49 (three Darknuts on 49). Leave at floor 40 only if the run is being aborted: leaving restarts from 1.
