# Mods: Going Commando

Chosen at intake (2026-12-22). Researched 2026-12-22. All four list NTSC-U v2.00. Launcher 1.2.0 provides mod interface 1.42, enough for all four. None declares a conflict with another of the four.

| Mod (id) | Version | Needs | Trust | Coverage effect |
|---|---|---|---|---|
| NG++ (`ng-plus-plus`, Keros) | 0.6.23 released on openrac.dev; repo manifest says 0.6.24 | interface 1.34 (newer for some effects, 1.39 for full ice look) | Made and reviewed by OpenRAC | **Changes combat and economy.** Keep off until the vanilla 100% is done |
| Steam Deck Pack (`steam-deck-pack`, M. Wallinger) | 0.3.1, experimental | 1.9 | Trusted author, not checked | None |
| Boldan Nanotech at any hour (`boldan-nanotech`, SavedbyBlood9) | 1.0.0 | 1.9 | **Not checked** | Same upgrade, no clock wait |
| Ammo at the most (`ammo-max`, Keros, glawks) | 1.2.0 | 1.42 | Made and reviewed by OpenRAC | None |

All run native code on the Deck. Listings: openrac.dev/mods/<id>.

## NG++

Sources: github.com/OpenRAC/openrac-mods `ng-plus-plus/README.md`, `docs/details.md`, `openrac-mod.json`, `docs/CHANGELOG.md`, `src/` (master, 2026-12-22). Install from openrac.dev/mods/ng-plus-plus, or add `https://github.com/OpenRAC/openrac-mods` as a link in the launcher.

### What it adds (route phases: post-game NG++ runs; systems: weapons, armour, ship, health, bolts, enemies)

**Weapon tiers**, after each weapon's last version. Bought and XP tiers alternate:

| Tier | Get by | Price or XP | Damage / max ammo (of last version) |
|---|---|---|---|
| Alpha | buy | Mega price x1.5 | x1.5 / x1.1 |
| Beta | XP | 8,000 | x2 / x1.2 |
| Gamma | buy | x2.5 | x2.5 / x1.3 |
| Delta | XP | 12,000 | x3 / x1.4 |
| Epsilon | buy | x4 | x3.75 / x1.5 |
| Zeta | XP | 16,000 | x4.5 / x1.6 |
| Eta | buy | x6 | x5.5 / x1.8 |
| Omega | XP | 24,000 | x7 / x2 |

Price base is at least 150,000. Exceptions: Zodiac and RYNO II have 12 steps (Heavy, Mega, Ultra, Alpha to Omega, Ultima; bought steps 6M to 40M); Decoy Glove buys every tier; two-version weapons get Alpha by XP. Weapon XP is reset to 0 the first time the mod sees a weapon at its last version. From Gamma, tiers add perks (chains, splits, the Lava Gun becoming the Ice Gun); some are not implemented.

**Armour tiers** (8), sold at the armour vendor once Carbonox is worn: damage taken x0.90 to x0.45, 900,000 to 5,400,000 bolts.

**Ship tiers** (8), last entry in Slim Cognito's Ship Shack, 80 to 360 raritanium: ship damage x1.25 to x4.2. The source adds the entry with no challenge-mode check, so it appears in the first playthrough too (`src/ship_upgrades.cpp`).

**Health:** one extra step per two weapons at Omega, never past the game's maximum of 80. Nanotech boosts still count as before.

### Enemies and money by run

The game's own challenge-mode counter drives it. "Run" = playthrough.

| Run | Challenge mode | Enemy health / damage | Boss health on top | Bolts (normal) | Extra enemies |
|---|---|---|---|---|---|
| 1 (story) | none | x1 / x1 | none | x1 | none |
| 2 | 1st | x1 / x1 | none | same size, part paid as platinum | none |
| 3 | 2nd | x3.75 / x1.375 | x2 | x2.25 | 1 copy; modifier Swarm; space missions gain waves and elites |
| 4 | 3rd | x6 / x1.75 | x2.25 | x3.75 | 2 copies; elites; Elite guard |
| 5 | 4th | x9 / x2.125 | x2.5 | x6 | 3 copies; Volatile |
| 6 | 5th | x9.75 / x2.5 | x2.75 | x9 | Bounty |
| 7 | 6th | x10.25 / x2.875 | x3 | x9 | modifiers repeat |
| 8+ | 7th+ | x10.5 / +0.375 per run to x4 | x3 (final boss x1.5 more) | x9 | |

Details: the RYNO II ignores the health multiplier on ordinary enemies and has its own multipliers on tough ones and bosses. Races, arena prizes, crystals and moonstones pay the same x2.25 to x9; sellers who charge bolts ask half that rise; the weapon vendor's prices do not scale. Maktar and Joba arenas get elites from run 3. Weapon XP per kill rises to keep pace.

**"Platinum bolts" name clash:** NG++'s platinum and obsidian bolts are coins worth x5 and x25, not the game's collectible Platinum Bolts. Guide text must say which.

### Settings and defaults

| Setting | Default | Plan for the NG++ runs |
|---|---|---|
| Tougher enemies each new game | on | on (the point of the runs) |
| How much tougher | 1 (0 to 3) | 1 |
| Extra enemies; Elite enemies; Challenge mode modifiers; Space missions | on | on |
| Bolt scaling (off, normal, generous) | normal | normal |
| Weapon perks; Steady Tesla Claw | on | on |
| Lava Gun's tiers (Ice Gun, Meteor Gun) | ice | owner's taste |
| Gentler Clank sections | on | owner decides (max difficulty suggests off; the author says swarms may be unbeatable at 2 damage) |
| Zodiac and Plasma Coil hit off screen | on | owner decides |
| Tier names on screen; Ship look | on; tier colour | taste |

### Does it touch the story run or the first Challenge Mode?

**Yes.** With default settings, from the first playthrough:

- Zodiac and Plasma Coil hit enemies off screen (setting).
- Clank takes at most 1 damage per hit (setting; applied even with no enemy scaling, `src/combat.cpp`).
- Tesla Claw hits ten times a second, about a quarter more damage (setting).
- Zodiac damages bosses, and decoys have 2.5 times the health (no setting found; `src/tuning.cpp` is active whenever a level is loaded).
- Ship tiers are on sale for raritanium.

In the first Challenge Mode it also sells weapon tiers (Alpha onward as soon as a weapon is V4) and armour tiers, resets XP on maxed weapons and pays some platinum coins.

So **the vanilla-valid route is: NG++ off for the story and the first Challenge Mode until the 100% is complete, then on before starting the next Challenge Mode.** With the mod off the game plays as on PS2, and the game's run counter still advances, so enemies scale from run 3 as planned. This differs from what the owner was told at intake ("tiers from run 2"): the remainder of run 2 after 100% is then the place to buy the first tiers, otherwise run 3 starts under the expected Delta tier. **Owner decision.**

### Saves and risks

- Tiers live in the mod's own `tiers.txt`, keyed to each save's clock; the memory card is not written. Tiers bought after the last save are lost with the bolts. Keep the mod on for every session once used; export saves through the launcher (tiers travel with them).
- A plain new game starts with no tiers; only Challenge Mode carries them.
- Extra enemies need the port's enlarged object pool (NG++ asks for 1024 more slots). Some enemies get fewer copies in crowded levels, by design. Past crashes from copies are excluded by a tested list.
- The launcher's save editor can set tiers: off limits (`device-compat.md`).
- Updates change balance often (dozens of releases). Guide numbers are for 0.6.23/0.6.24; consider "Keep this version" before starting NG++ runs.

## Steam Deck Pack

Sources: github.com/momo1212221/steam-deck-pack (`README.md`, `openrac-mod.json`, `extras/`).

- Changes: white A/B/X/Y and L1/L2/R1/R2 prompts; a Pause → Options → Steam Deck page; mouse (Steam Input gyro or trackpad) to right-stick camera. Phases: `00-setup` and control names only.
- Settings: Gyro/trackpad mouse camera **on**, sensitivity **100%** (25 to 200), invert Y **off**.
- **The setup script and its presets are RAC1 only**, and the port now has its own mouse and gyro camera, which may double the pack's. Details and plan in `device-compat.md`.
- Conflicts: `xbox-icons`, `keyboard-mouse`. No declared conflict with the other three.
- Experimental, AI-assisted, no Deck hardware test claimed.

## Boldan Nanotech at any hour

Source: openrac.dev/mods/boldan-nanotech; github.com/SavedbyBlood9/boldan-nanotech.

- Vanilla: the Nanotech upgrade by Boldan's clock tower appears only on even-numbered hours of the console clock. Mod: always present; collected and saved as usual. Clock and its 3 o'clock behaviour unchanged.
- No settings. Affects one collection step (Boldan); wrap the even-hour instruction in a `:::variant`. Coverage count unchanged.
- Not checked by OpenRAC. Without it, the vanilla wait (under two hours, or the hour check) still works.

## Ammo at the most

Source: openrac.dev/mods/ammo-max; openrac-mods `ammo-max/README.md`.

- On Going Commando: **Buy All** only. Square on the vendor's weapon list refills ammo for all owned weapons at the vendor's prices; if bolts run short it buys in list order. (Starting a single purchase at the maximum is RAC1 only.)
- Settings: Show vendor ammo HUD **on**, detailed log off (RAC1).
- Affects vendor steps as variant text. No coverage change.
- Disable the older `vendor-buy-all` / `rac2-buy-all-ammo` mods if present.
- With NG++ both hook the vendor; no declared conflict, untested together by any source read.

## Not chosen, noted

Encore (boss rematches), Cutscene Manager, Difficulty, Dead Aim: not in the set. Lock-strafe is not needed (Going Commando strafes natively).

## Open

- Owner: when NG++ goes on; Gentler Clank and off-screen hits on or off; how many NG++ runs (tiers max around run 5 to 6 by the author's table; health stops growing at run 8).
- Whether 0.6.24 is published (releases moved to OpenRAC's Forgejo, 2026-12-19); check the version the launcher installs.
- Whether NG++'s ship tiers use raritanium the game's own ship upgrades need: decide from raritanium supply in the data pass (moot with NG++ off until 100%).
- Whether Steam Deck Pack's camera doubles the port's mouse camera.
