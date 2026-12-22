# Phase notes — 25-ngpp-setup

Research pass 2026-12-22. Evidence: `mods.md` → NG++; captures `openrac-mod-ng-plus-plus.html.txt` (listing: 0.6.23, built from tag, "Add a mod" link `openrac.dev/mods/ng-plus-plus`), `openrac-mods-ng-plus-plus-details.md` (Settings table, Saves, Elites and modifiers), `openrac-mods-ng-plus-plus-manifest.json` (setting names); port `launcher_README.md` L246-250 and `docs_port_MODS.md` L911 (**Keep this version** pins a mod; changes apply from the game's next start); `data.md` P2-6 (Yeedil's end choice: go back before the last fight, or Challenge Mode; the CM byte counts runs).

## Decisions
- **Order:** phase 24's `24-cm-final-next` (NG++ variant) leaves the player at the end-of-game prompt. Mods load only at game start, so this phase picks **go back in time**, saves, installs, then re-fights run 2's final boss (still 1st-CM numbers, no scaling) and picks Challenge Mode with NG++ loaded. This avoids depending on whether a fresh CM game saves before Aranos ends.
- **Yeedil vendor:** with NG++ on, run 2's vendor already lists Alpha tiers (mods.md: "In the first Challenge Mode it also sells weapon tiers"). Buying there is after the 100%, so it keeps the gate decision's intent (vanilla 100% first) and gives run 3 a head start. Flag for the owner (see report).
- **Settings:** mods.md plan. "Owner decides" items set: Gentler Clank **off** (max difficulty) with a five-tries fallback to turn it on for that stretch only; off-screen hits **on** (default; it fixes a PS2 targeting limit); Lava Gun's tiers and Ship look left to taste. Owner to confirm.
- Run-3 check: modifier banner "Challenge: Swarm" (details → Elites and modifiers: named on screen when the new game's first level loads); vendor Alpha entries as the second check.

## verify
- `25-ngpp-setup-saves`: exact name of the launcher's save export control (details → Saves says export carries tiers).
