# Difficulty — Ratchet & Clank: Going Commando

Owner decision (intake, 2026-12-22): the game has no difficulty menu. "Max" = **story (run 1) → Challenge Mode (run 2, finishes the 100%) → NG++ Challenge Mode runs (run 3 onward)**. How many NG++ runs is decided at the gate.

## Vanilla Challenge Mode (from the code, data.md T5)

| Claim | Finding | Evidence |
|---|---|---|
| C-CM-1 | Bolt multiplier counts only in Challenge Mode: each counted kill adds one; it steps up when kills × 2 ≥ current multiplier, caps at x20 and resets on any damaging hit. Arena and race reward slots don't count. | data.md T5 |
| C-CM-2 | Ammo pickups x2, bolt drops x2 (before the multiplier), Nanotech orbs heal x4. NG++'s docs say x2 for orbs; the code says x4. | data.md T5 |
| C-CM-3 | **Enemies are not made tougher.** No enemy, health or damage code reads the flag. | data.md T5 |
| C-CM-4 | Mega weapon versions are sold only in Challenge Mode, and every Mod Shop then offers every mod slot (in the story each slot is sold at one shop: Endako, Tabora or Boldan). Some Megacorp vendor placements exist only in Challenge Mode. Feltzin prizes x10, Grelbin moonstones 30,000 each instead of 3,000. | data.md T5 C-CM-7, C-CM-9 |
| C-CM-5 | Joba arena challenges from list index 11 up are Challenge Mode only. | data.md T5 C-CM-10 |
| C-CM-6 | New Challenge Mode game (`level_restart_keep_progress`, the only writer of the flag; it **increments** it, so it counts runs). **Kept:** bolts, raritanium, XP and max health, Nanotech boosts, every weapon with tier and XP (ammo refilled), platinum bolt flags, mods, skill points, Special-menu unlocks, ship upgrades, first-game free-weapon bits. **Taken away:** 15 gadgets, re-earned in the story. **Reset:** story, arena and challenge progress, quick select, multiplier, OmniWrench to tier 4 of 6. After the final boss Yeedil offers "go back to before the Qwark fight" or Challenge Mode. | data.md P2-6 |

So run 2 is a power and bolt pass, not a harder one. Health is 4 at start, up to 80 at the end of the story's XP plus 10 boosts (data.md).

## NG++ (mods.md → NG++)

- Enemy scaling starts at the **2nd** Challenge Mode (run 3): health x3.75, damage x1.375, bosses x2 on top, one extra copy of each enemy. It climbs every run to x10.5 health by run 8.
- Weapon tiers past Ultra (Alpha to Omega), armour tiers and ship tiers.
- It changes run 1 if it is on from the start (Tesla Claw rate, Clank damage cap, Zodiac on bosses, ship tiers in the Ship Shack). In run 2 it sells Alpha tiers and armour tiers and resets XP on maxed weapons.
- Its "platinum" and "obsidian" bolts are coins worth x5 and x25, not the collectible Platinum Bolts. Guide text must say which one it means.

## Consequence for the route

- Run 1 and run 2 are vanilla (NG++ off) unless the owner chooses otherwise. 100% closes in run 2.
- NG++ is turned on before starting the 2nd Challenge Mode. Run 3 is the first harder run, and the guide's NG++ phases are calibrated for its scaling.
- Alternative for the gate: turn NG++ on at the start of run 2. Enemies are unchanged there, and its Alpha tiers and armour make run 3 easier. The cost is that run 2's bolts get split between Mega upgrades and NG++ tiers, and the run 2 rules would follow NG++ rather than vanilla.

## Open
- Settled at the gate: NG++ from run 3, runs continue until every NG++ tier is maxed.
