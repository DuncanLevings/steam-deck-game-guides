# Missables — Ratchet & Clank: Size Matters (PSP)

Short answer: **nothing in scope is permanently missable** as long as the route plays the story, Challenge Mode 1 and Challenge Mode 2. Story armour pickups should reappear in every playthrough (the pickup code only hides pieces whose playthrough requirement is not yet met, D§7; inference), arena and race prizes can be won later (B4640-4642), and the one titanium bolt with a timer has a second spot (L1983-1987). The risks are one-attempt sections inside a playthrough, run-long conditions, and order traps. Tags as in `stages.md`.

## Gated by playthrough (cannot be got earlier)

| Item | Needs | Evidence |
|---|---|---|
| Hyperborean armour (4) | a Challenge Mode game (playthrough ≥ 1) | D§7 `playthroughReq`; L1299-1325; C826; B1183-1184 |
| Chameleon armour (4) | a **second** Challenge Mode game (playthrough ≥ 2) | D§7; L1327-1352; C849; B1210-1212 |
| RYNO, 10 CM mods, Titan upgrades | Challenge Mode vendor | D§4, D§6 |
| Health above 50 | CM cap 75 | D§8 |

## One attempt per playthrough or per try

| Item | Rule | Retry route | Evidence |
|---|---|---|---|
| `sp-friends-dont-hurt-friends` | Dreamtime Giant Clank fight, no hits; the fight happens once per playthrough | in-game save before the fight; reload on a hit. Otherwise CM1/CM2 | B4166-4168 |
| `tb-dreamtime-3` | shoot the floating bolt, then one run over the collapsing path | reload the in-game save on a miss | L729-733, L1974-1975 |
| `tb-moo-1` | sits in the escape wall-jump room under the 4:00 timer | if missed: behind the debris by the Dreamtime bed after the escape | L1981-1987; C229-234 |
| `sp-elite-annihilation` | over 70 Elite clones in the 3-minute arena | jump off the edge before time runs out to restart the arena | B3871-3884 |
| `sp-terror-of-the-skies`, `sp-no-more-varmints` | Giant Clank space sections | re-entry within a playthrough not described (open, stages §F); thresholds rise in CM (950, 2,000) | C444-445, C527-528; K232-245, K330-341 |
| `sp-take-them-down-a-shock` | 23 Shock Troopers without dying | first visit has the most troopers (any playthrough's first visit) | C504-516; K304-316 |

## Run-long conditions (break them and the planet run must restart)

| Item | Condition | Reset | Evidence |
|---|---|---|---|
| `sp-wool-protest` | finish Dayni Moon without killing an Angry Ram (night sheep) | a ram kill ruins that planet run; sheep by day and Mootated rams are fine | C542-549; B4269-4276 |
| `sp-ratchet-just-ratchet` | wrench only, ship to the heart repair | any weapon use | K383-393; B4312-4318 |
| `sp-not-the-shock-of-me-now` | no health lost in Clank's head | any health lost (shield damage and the lock mini-game are fine) | C560-571 |
| `sp-high-tech-weapons-master` | elevator segment without the 7 listed weapons | a listed weapon used | D§9; K318-328 |
| `sp-super-lombax` | 25 kills in a row, no hit | a hit or death | D§9; K199-206 |
| `sp-bury-the-pygmies` | 4 pygmies eaten | dying resets the count | K160-161 |
| `sp-dont-rock-the-boat` | raft to ship, no hit | a hit | K124-132 |
| `sp-ship-it` | every crate on Ryllus, including the Clank temple | whether the Clank temple can be replayed for missed crates is open (stages §F) | C408-412; B1817-1820, B4063-4065 |

## Order traps

| Trap | Why | Fix |
|---|---|---|
| Titan upgrades need **V4** | Titan versions are only offered for weapons at V4 | level every weapon to V4 before or early in CM1 (L214-217, L240-242; B4647-4652) |
| Do Cows Get Crabby? before the Mootator | needs the Dayni arena prize | return to Pokitaru after the Dayni arena (B3404-3409), or CM1's first visit (C379-381) |
| Giant Clank skill points in CM | thresholds rise from 600 / 1,535 to 950 / 2,000 | take them in the story |
| Metalis titanium bolt | needs the Polarizer (MOO race 1) | return right after MOO (L784-786) |
| Hardcore Mode cheat | starts a no-save game (TX 1989); out of scope | never select it |
| Starting a Challenge Mode game | whether it overwrites the current save slot is not stated by any source | keep the finished story save (and the finished CM1 save) in separate slots: safe default, to confirm while playing |
| Treehouse Sprout-O-Matic | using it in the Treehouse freezes the game (S001) | don't use it there; save before entering (L3069-3071) |
| Bolt budget | CM purchases total about 28.1M bolts (systems.md) | farm with the multiplier at ×12 (systems.md) |

## Not missable (checked)

- Clank arena armour: if not won in the story, winnable in CM; owned pieces turn into bolts (D§9; B4640-4642).
- Skyboard prizes: races stay available on Kalidon and MOO (L512-513).
- Story armour (Wildfire, Sludge body/boots, Crystallix body/boots, Electroshock, Mega-Bomb helmet/body): on or just off the main path, collected in the story.
- Skins and cheats: bought / unlocked from the Special menu once the bolt or skill point count is reached (L1887-1889; D§9).
- Story armour reappearing is inferred from the pickup code (a pickup is hidden only while the playthrough counter is below its requirement, D§7); a piece already owned simply stays owned.
