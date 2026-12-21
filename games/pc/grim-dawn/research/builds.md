# Builds — Grim Dawn 1.3.1.2 + Grimarillion v98

Status: **draft (2026-12-21).** The survey is [docs/research/grim-dawn-build-survey.md](../../../../docs/research/grim-dawn-build-survey.md) (2026-12-17): 7 build guides of different kinds (Hardcore SSF levelling, self-found, gear-dependent, budget-then-final) plus 2 general guides, all on the Crate forum, patches 1.1.9.0 to 1.3.0.8. Its pages were read through a summarising fetch tool, so it settles the route design, not step wording. The owner's chosen build is in `build-notes/ghol-acid-ritualist.md` (B001-B002).

## Fixed and reorderable parts of the campaign (entry conditions for `opensAfter`)
| Part | Opens after | Evidence |
|---|---|---|
| Base game Acts 1-4 | new character; in order (Act 1 can be partly skipped, stages.md ST-1 choices) | stages.md |
| Forgotten Gods (stages.md "Act 7") | the Act 1 boss, Warden Krieg, killed on that difficulty; the Emissary then appears in every hub (exact trigger disputed by two readers) | stages.md A7:58-64, 466-471 |
| Ashes of Malmouth (Acts 5-6) | the Act 4 final boss (Creed's automatic quest) | stages.md A5:28-37 |
| Fangs of Asterkarn | "A Forgotten Evil" (Act 4 main quest) in progress or done; no level gate | data.md §5 |
| The Hidden Path (secret) | dynamite (Act 1 Kasparov chain) and the three guardians in order | stages.md |
| Shattered Realm | Forgotten Gods: Mazaan at the Conclave of the Three | systems.md §4 |
| Crucible | from the main menu, any time | systems.md §4 |
| Elite / Ultimate | the Act 4 final boss on the previous difficulty | stages.md A4:30-33 |
| Ascendant mode | level 100 on Ultimate | systems.md §4 |

Enemy levels make the reorders practical: Forgotten Gods starts at Normal 15-24 and Fangs of Asterkarn at 36 (stages.md). Four of the seven surveyed guides leave the base game after Krieg for Forgotten Gods until about level 30, then return (survey §2).

## Per-pass and per-character choices (missables.md has deadlines)
- Kymon's Chosen or Order of Death's Vigil: one pick per difficulty, reputation resets with it (stages.md ST-3). One 2019 forum guide says Necromancers can only join the Vigil, but the game's faction-selection script (`areacfactionselection.lua`, D001) has no mastery check, so the claim looks false. Still worth a glance in play on the first pass.
- Forgotten Gods cult: one per difficulty, permanent for it (ST-7). Revered with all three needs the three passes, or all three on one pass if the "others stay friendly" claim holds (open).
- Barrowholm friendly or hostile; The Outcast friendly or hostile; several quest choices with item outcomes (missables.md).

## Detours, budgets, background goals (survey §1, §4, §5)
- Every guide has 6-10 item detours tied to a place and level band; builds stage themselves (levelling, budget, final); reputation targets run in the background.
- **Ritualist:** detours for Scorpius Pummeler (scorpions), Bloodsworn Codex (female Chthonic cultists), Zaria's Pendant (one cultist captain), Wendigo Gaze (Wendigos); none changed by Grimarillion (build notes). Reputation targets: Revered with Barrowholm, Kurn, Bysmiel, Dreeg and the Coven for augments (data.md §6); Rovers Honored for the 55th shrine; Noktukari Revered for the hidden caches (systems.md).

## What spans characters (account-wide)
- Blueprints (all characters in the mode), the shared stash (including the 1.3.0.0 components and materials pages), Mandates through the stash, the Crucible checkpoints, and Steam achievements. Skill, devotion and attribute points, reputation and quest state are per character (systems.md).

## The chosen build: Ghol Acid Ritualist (Necromancer + Shaman)
- Guide patch 1.3.1.0 (build thread); owner plays 1.3.1.2, whose Ghol set and pet changes are already in the data (data.md V1). Grimarillion differences: Bone Harvest damage cut, Silvercore Bolts changed, free respecs; Medusa's Sash and the Apples of Idunn relic are confirmed upgrades (build notes).
- Stages: levelling brackets 10-100 (data-checked), a respec at 50, devotion orders for levelling and final, attribute split (build notes).
- Goals: the final sheet (endgame.md "strongest state").
- Route changes it needs: the detours and reputation targets above; Forgotten Gods early (after Krieg) for its faction vendors, as the survey's guides do; the level-50 respec point.
