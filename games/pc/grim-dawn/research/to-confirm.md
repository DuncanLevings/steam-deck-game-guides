# To confirm — Grim Dawn

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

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

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

### grimarillion-loads
- **Answer**: Grimarillion v98 loads from Custom Game on 1.3.1.2 (owner, 2026-12-20).

<!-- Move entries here when settled: answer, source, date. -->

