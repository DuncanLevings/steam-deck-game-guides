# Difficulty: Ocarina of Time 3D

Original summary, Stage 2, 2026-12-24. Claim IDs are permanent. No difficulty menu exists; "max" is Master Quest after a normal clear (owner intake). Sources as in `source-manifest.md`; S220-S228 in `source-notes/manifest-sys.md`.

## What Master Quest changes

- **DF-001** Unlocked by finishing the normal quest once; chosen at the title screen with its own saves, so nothing carries over. [MQ-001; S220]
- **DF-002** Every enemy and boss deals double damage (3DS only; GameCube MQ does not). [S050, S051, S052, S053, S054, S226, S227] One source gives an Iron Knuckle hit as eight hearts (S227, single).
- **DF-003** The whole world is mirrored (Link right-handed). North and south stay; east/west and left/right swap, including "take the first left" instructions and the Kokiri Forest to Lost Woods turns. [MQ-002; S001; S052] The guide must write landmarks and MQ-true sides.
- **DF-004** Controls and ocarina inputs: no source reports any change; buttons, song notes and camera controls are expected to be the same (inference). Only screen geometry flips, so puzzle orders that depend on position flip (e.g. the three Deku Scrubs, MQ-030). Verify the camera and map on the first MQ load (MOD-050).
- **DF-005** The 12 dungeons have remixed layouts, puzzles, chests and enemies; story, towns, songs, overworld tokens and heart pieces are otherwise unchanged. [MQ-002, MQ-004; DATA-003]
- **DF-006** No Sheikah Stones. [S001; S220; MQ-005]
- **DF-007** Boss Challenge MQ rules: SY-151.

## Recovery heart drops (conflict MC-01, settled from 3DS code: confirm-pass-code.md CF-C01)

- **DF-010** Says no enemy drops hearts in 3DS MQ: S050 (Wikibooks MQ) only. 
- **DF-011** Against: S053, S052, S054, S226, S227 list double damage and mirroring and no drop change (silence, not a statement); S228 (a fan challenge that bans picking up recovery hearts and anything enemies drop except rupees) implies drops exist; S051 mentions heart drops (GameCube text). No second source for "no drops", no first-hand confirmation either way; game code not decoded. Zelda Dungeon page blocked.
- **DF-035** **Settled (3DS code):** heart drops are unchanged in Master Quest. The 3DS drop routines (`Item_DropCollectible` 0x36DF58, the random-drop function 0x374444, `EnItem00_Init`/`Update`/`Collected`) never read `masterQuestFlag`; DF-010 (S050) is wrong. Bottles still matter because each heart covers half as much damage. (CF-C01)
- **DF-012** (superseded by DF-035) **Planning position:** assume enemy drops cannot be relied on. Bring fairies and potions; pots, grass, chests and pink-fairy fountains still give healing (MQ-008). Owner can settle it on the first MQ enemy kill; remove the caveat then. This replaces MC-01's "treat as present" for preparation purposes only.

## How it shifts the route

- **DF-020** Early hearts: take every reachable Piece of Heart as soon as its tool exists, child ones before and after the three child dungeons (ST-197), not at the end.
- **DF-021** Bottles early: Lon Lon (child) and Anju (child) before Dodongo/Jabu give fairy storage; the Ruto bottle arrives on the main path; Big Poes (bottle 4) as adult. Catch fairies (3DS fairy = full refill).
- **DF-022** Potions: red (30-50), blue after the Odd Mushroom trade; green for Nayru.
- **DF-023** Magic: double magic as soon as the Hammer allows; Nayru's Love once adult (before Spirit and the MQ tower) as the panic button; it costs the full tier.
- **DF-024** Biggoron's Sword: start the trade after Epona, early in the adult half (needs Forest Temple first only for the child bean, ST-200/C-07); double Master Sword damage shortens fights. Cost: no shield while drawn.
- **DF-025** Double Defense exists only inside the last dungeon (needs Golden Gauntlets from the MQ Spirit trial); do that trial first and fetch it before the tower (MQ-228). It halves the doubled damage back to the normal quest level. It does not help before then, and Boss Challenge uses fixed loadouts.
- **DF-026** Shields and tunics: keep spares funded (Like Likes, fire).
- **DF-027** Tactics: jump attacks, shield-and-counter, Deku Nuts and Din's to end fights fast.

## Normal-quest main-path clear: what to collect

- **DF-030** Nothing carries into MQ, so collect only what makes the first pass shorter or safer: story items; magic at the summit (required anyway); a fairy in Ruto's bottle before each boss; the Hylian Shield (free grave or 80); optionally Lon Lon bottle and a few easy Pieces of Heart that lie on the route. Skip Gold Skulltulas, Big Poes, Biggoron, minigames, Ice Arrows. Damage is undoubled, so the clear should not need more (planning).
- **DF-031** Exception: nothing is missable across quests; if the owner wants practice for MQ Boss Challenge it can wait for the MQ file.

## Open questions

1. ~~Heart drops~~ settled by DF-035 (CF-C01).
2. Whether any 3DS-only MQ changes beyond mirroring, damage, stones and the Water Temple key fix (MG-04).
3. Damage values in 3DS; Double Defense stacking with MQ (assumed 2 x 0.5 = 1x).

## Owner pastes for R01 (2026-12-24)

- **DF-032** Master Quest in the 3DS version: unlocked by finishing the normal quest; the title screen then offers either quest, each with its own three save files. Everything is mirrored, and enemies and bosses deal double damage. Visions (Sheikah Stones) aren't available. All 3DS upgrades carry over. [S053 3DS version; S058 Master Quest; S057 3DS version] Matches MQ-001..007; nothing new beyond the Visions wording.
- **DF-033** (superseded by DF-035) **Heart drops (MC-01) are still unsettled.** None of the three pasted pages mentions recovery hearts from enemies, grass or pots in Master Quest. DF-012 stands: plan as if enemy drops can't be relied on, and settle it on the first MQ enemy kill.
- **DF-034** At Fairy Fountains on 3DS, fairies heal one at a time as Link walks into them. [S058 Other changes] Step text should say to walk through each fairy.
