# To confirm — Grim Dawn

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### faction-choice-per-difficulty (systems)
- What: narrowed 2026-12-21. W001 (spot-checked) says the Kymon/Vigil pick is per difficulty and its relation and reputation reset, and the cult pick is permanent per difficulty (stages.md ST-3, ST-7). Still open: whether reputation with the other factions carries between difficulties (the Revered-with-12 achievement depends on it); whether Barrowholm and Outcast choices are per difficulty (stages.md flags a Barrowholm lockout report); Revered with all three cults on one character.
- Tried: official guide, Crate faction guide 90788, Steam threads (systems.md §2).
- Remaining: in-game check on Elite. To be confirmed while playing.

### crucible-wave-count (systems)
- What: the top Crucible wave in 1.3.1.2 (sources say 150, 170, 180 or 200). The achievement only needs Gladiator wave 150.
- To be confirmed while playing.

### deck-on-device (device)
- What: the on-device checklist in device-compat.md (Proton version after the 1.3.0.1 launch problem, Grimarillion save folder and Cloud, controller layout on stash/devotion/crafting, UI scale, guide switching and suspend/resume).
- Tried: ProtonDB summary, Steam store API, SteamInputDB, Crate threads (source-notes/systems/device-compat.md).
- To be confirmed while playing.

### grimarillion-achievements (coverage)
- **Question**: Steam achievements unlock in Grimarillion on 1.3.1.2 (first boss kill).
- **Tried**: forum reports (2019 yes); data shows the achievement content is mostly kept (data.md §4).
- **Blocked**: only testable in play.

### grimarillion-drang-gal (coverage)
- **Question**: Drang'Gal Fortress (Fangs roguelike) is unreachable in Grimarillion v98, so achievements GDX350-353 need another route.
- **Tried**: Grimarillion's world map lacks all 13 `rl_dranghoul` levels and 3 frozen underground levels (data.md §4); scripts still load.
- **Blocked**: in-game check of the Drang'Gal Gate; the mod's thread/changelog not read yet.
- **Owner decision (2026-12-20)**: accept the gap. GDX350-353 are excluded from coverage with this reason; no vanilla character. The in-game check only confirms the exclusion.

### grimarillion-free-respec (handbook)
- **Question**: skill and devotion refunds cost nothing in Grimarillion (player record sets refund costs to 0).
- **Tried**: data diff: `reclamationPointCosts` and `devotionReclamationPointCosts` 0, `devotionReclamationAetherCost` 0 on both player records.
- **Blocked**: in-game check at a Spirit Guide.

### grimarillion-shattered-craft (build)
- **Question**: what Masamune's Shattered recipe actually returns for Ghol's Reach and Deathwalker's Grace (the Ghol's Reach recipe's table names a helm record), its destroy chance, and whether the Ascended affix survives.
- **Tried**: recipe, loot table and affix records (build-notes/ghol-acid-ritualist.md → Grimarillion beyond items).
- **Blocked**: in-game test with a spare legendary.

### devotion-self-support (build)
- **Question**: whether a completed constellation's own affinity counts toward its own requirement, so the final Ritualist set can keep a single Crossroads (build-notes/ghol-acid-ritualist.md → Draft devotion order).
- **Tried**: constellation records (requirements only, no rule); the author's GrimTools final sheet is in the same position and GrimTools accepts it.
- **Blocked**: in-game test at the "refund Crossroads (Ascendant)" step once Shepherd's Crook is complete.

### foa-quest-conflicts (stages)
- **Question**: who first offers Legacy of War (ST-8-48): Thane Vilgar (W001) or Chieftain Igra (W003). Both sources and the game's journal agree you then meet Vilgar outside Bloodbound Bastion.
- **Tried**: W001, W003 and the quest's journal text (D001), which swaps an unnamed "initial NPC" and doesn't name the giver.
- **Blocked**: the conversation records that would name the giver aren't decoded. To be confirmed while playing.

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

### unreleased-dungeons (coverage)
- What: Drang'Gal Fortress is announced for 1.3.2.0 (playtest since 2026-12-21, release "early 2027"); Burning Depths is in no web source. Both sets of levels/achievements (GDX350-359) sit in the 1.3.1.2 files but none are on Steam. GDX355-358 (Burning Depths) are currently kept as "in-game only".
- Tried: Crate patch notes and Grim Misadventure 204 (source-notes/systems/endgame-modes.md); Steam achievement page (S004); game map files (data.md §4).
- Owner question: exclude GDX355-358 as unreleased in 1.3.1.2 (and revisit when 1.3.2.0 ships)? Also: the Drang'Gal exclusion reason becomes "not released in 1.3.1.2" rather than only "missing in Grimarillion".
- To be confirmed while playing: whether any Burning Depths entrance exists in 1.3.1.2.
- **Owner decision (2026-12-21):** exclude GDX355-358 as unreleased; revisit when 1.3.2.0 ships.

### grimarillion-loads
- **Answer**: Grimarillion v98 loads from Custom Game on 1.3.1.2 (owner, 2026-12-20).

### foa-blood-rage-and-chillborn (stages)
- **Answer**: Blood Rage has no giver: it starts at the ruined lodge in Freyoll Valley (boy first, or Dagmar attacks first) and ends with Rangerel in Kurnhold. Chillborn Curse's two choices give different rewards: lifting gives Frozen Aster, empowering gives Ashes of Awakening. Source: the quests' journal text in the game files (D001), 2026-12-21.

<!-- Move entries here when settled: answer, source, date. -->

