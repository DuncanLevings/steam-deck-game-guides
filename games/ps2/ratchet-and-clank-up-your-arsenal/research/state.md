# Research state — Up Your Arsenal

- Scope: see ../intake.md (NTSC-U v1.00 on PCSX2; story then Challenge Mode; 100% = in-game + RA base set 3073, `ra-all-of-you-thieves` excluded). Re-check OpenRAC's rac3 port when the owner starts playing (early access on 2026-12-22).
- Current stage: **Stage 3 skeleton drafted 2026-12-24 (`skeleton.md`), waiting on the owner.** Next: owner approves the skeleton, then Stage 4 (handbook, then phases).
- Disc: `source-notes/data/disc/rc3.iso` (from `Downloads\ratchetclankupyourarsenal.chd` via chdman), SHA-256 d2bb15c7…c42444 = OpenRAC `rac3/ntsc`.
- Files: `intake-findings.md` (runtime, mods, scope, RA), `data.md` (game data, pass 1 §1-4 and pass 2 §5), `stages.md` (36 visits, every RA id and 155 collectible ids placed once; §D marks each conflict settled or open), `missables.md`, `systems.md`, `rates.md`, `endgame.md`, `difficulty.md`, `gate.md`.
- Owner decisions in Stage 2 (intake.md): Sly 2 demo excluded; Insomniac Museum in Challenge Mode through the Trophy Room (no clock change), so `ra-vg9000-master` and `ra-legendary-lombax` are planned for the Challenge Mode run; no earlier saves (full prices).
- Pass 2 (2026-12-22) settled from game code: arena table and prize rule (x10 CM, repeats 33%/10%), Sewer Crystal pay (2,000, x10 CM) and count (99 in the sewers + 2 on Aquatos), VR prizes (x20 CM), RY3NO (any vendor, CM only), OmniWrench (set to V4 by Challenge Mode, no story upgrades), nanotech cap (story 100, CM 200; boost flags never set), armour unlocks (Infernox after the Phoenix attack), skins (40 bolts; Robo Rooster = "Bugged Robot").
- Open (play or later passes): visit order after Daxx; Ranger mission logic and CM pay; story-boss replays before CM; ship upgrade prices (S001's used); which CM damage-record bytes are damage; whether Sewer Crystals respawn in CM; whether RA needs Old School Ratchet (gate question).
- Decoders added in pass 2 (private): `source-notes/tools/dec3/lvtext3.py`, `prizes3.py`, `fn3.py`.
- Cover image: outstanding.
- **Research gate passed 2026-12-22** (owner). Skeleton (Stage 3) deferred until the owner is closer to playing; re-check OpenRAC's rac3 port then (runtime decision may change `00-setup`).
- **OpenRAC re-checked 2026-12-24:** README still lists Up Your Arsenal as in progress; latest launcher launcher-v1.2.0 (2026-12-06), develop head efbc1485. PCSX2 stays the runtime. Stage 3 skeleton started.
- **Stage 3 skeleton drafted 2026-12-24:** `skeleton.md`; 57 phases (story 01-33, Challenge Mode 34-56), about 66 h; 11 handbook topics; 354/354 coverage ids placed once (generator `source-notes/tools/skeleton/gen.cjs`). Validator: 0 errors for this pack.
- **Stage 3 skeleton approved by the owner 2026-12-24.** Stage 4 writing started.
- **Stage 4 done 2026-12-24:** 57 phases and 11 handbook topics written; 354/354 coverage mapped and synced; 35 verify items in to-confirm.md. Phoenix attack moved to the end of 26 (forced by the game); Path of Death timed run moved to 03. Stage 5 next.
- Stage 5 data: data/weapons.json (21) and data/arena.json (31) from tools/dec3/gen_dbs.cjs (reads data/tables/arena_us.json from prizes3.py --json); audit.md 0 mismatches; audit script tools/dec3/audit.cjs.
- **Stage 5 done, marked complete 2026-12-24:** three reviews (00-18 + handbook, 19-37, 38-56), weapons and arena databases (audit.md 0 mismatches, 354/354 coverage), Deck preview at 1280x712 with no horizontal scroll. Open: 35 play-only items in to-confirm.md; optional vid-comics FAQ paste (S003) would settle the comic token items.
