# Balance mod for the PSP version: port of Size Matters Update 1.03

Status: **draft, untested** (2026-12-24). Written without running the game; the owner tests it on the Steam Deck.

## What it is

usernamecipher's "Size Matters Update 1.03" is a PCSX2 patch for the PS2 port of Size Matters. Nothing like it exists for the PSP original, so this port moves its values to a PPSSPP cheat file for the owner's disc (USA, UCUS-98633 v1.01). PPSSPP cheats are used **only** for this optional mod. The guide's save rules don't change: in-game saves only, never save states or rewind.

The PS2 patch changes four kinds of thing: weapon damage, fire rates, Heli-Pack speed, and a few scripted tweaks. Only weapon damage can be ported safely from the disc alone.

## What the port changes

Both versions share the same weapon damage table: one value per weapon level, with the same layout and order. Every PSP story level module carries an identical copy, which made the damage part of the mod portable entry for entry. The port gives each planet its own code, as the PS2 patch does, and writes only the first four weapon levels (V1 to V4). Titan levels in Challenge Mode keep their normal values.

| Change in the PS2 patch | PSP port status |
|---|---|
| Weapon damage, per planet: Acid Bomb Glove (impact and acid trail), Lacerator, Concussion Gun, Scorcher, Shock Rocket, Laser Tracer, Bee Mine Glove, Sniper Mine (261 values over 9 planets) | **Ported**, address not yet proven in play (see below) |
| Lower damage during the final Otto fight on Quodrona | **Ported as a manual switch**. The PS2 patch turns it on from the boss's health, but that value has no fixed address on PSP. |
| Giant Clank laser x4 (Metalis Giant Clank level) | **Not ported**: the PSP Giant Clank levels keep this value somewhere else, not found |
| Lacerator rate of fire, Concussion Gun fire delay, Shock Rocket rate of fire | **Not ported**: no matching PSP location found from the disc |
| Heli-Pack vertical and forward speed | **Not ported**: the PS2 patch edits PS2 machine code; the PSP code differs and the matching spot was not found |
| Ryllus: gadgetbot door opens itself after a short timer | **Not ported**: depends on live object addresses |
| Otto fight hint text about refilled ammo | **Not ported**: cosmetic, live text buffer |

Things to know about the ported values:

- Metalis has no code: the PS2 patch has no Metalis section.
- The patch weakens some weapon levels as well as strengthening others. For example, the Lacerator V2 and V3 get weaker on most planets, while the Concussion Gun, Bee Mine Glove and Sniper Mine get much stronger.
- The acid trail, Scorcher and Laser Tracer deal damage every frame. The Laser Tracer change is by far the biggest in the file (several times the normal value). If the PS2 port runs these at a different tick rate, the PSP effect may be off by about a factor of two.
- On Quodrona the patch's comments describe stronger Shock Rocket values than the ones it actually writes. The port uses the written values, which are weaker than the unmodded game.

## How the codes find the right memory

The PSP game loads each planet's code module wherever the system puts it. The disc doesn't fix that address, so the port can't be certain of it. Each code therefore carries a few likely load addresses. Before writing, every block checks two things in memory: the planet's own level name, and a damage value the mod never changes. If either check fails, that block writes nothing. A wrong guess therefore does nothing at all; it can't hurt the game or a save. The values live in memory only and are never saved.

If no guess matches, one test settles it (checklist item 3). After that the file is rebuilt for the right address.

## Install on the Deck (PPSSPP)

1. Copy `UCUS98633.ini` into PPSSPP's memory stick folder under `PSP/Cheats/`. That folder is shown in PPSSPP under Settings → System; for the Flatpak build it is usually inside `~/.var/app/org.ppsspp.PPSSPP/config/ppsspp/`.
2. In PPSSPP, turn on Settings → System → Enable cheats.
3. Start the game, open the PPSSPP pause menu, choose Cheats, and turn on **only the code for the planet you're on** (for example "Pokitaru: weapon damage"). The two INFO entries do nothing.
4. When you travel to another planet, turn the old code off and the new one on. A code for another planet stays inactive anyway, because its level check fails.
5. Quodrona: use "Quodrona: weapon damage" for the planet. Just before the Otto fight, turn it off and turn on "Quodrona: Otto boss fight damage". Never have both on.
6. Turning a code off doesn't restore the original values straight away. They return the next time the planet loads.

## Test checklist (Deck)

1. **Does it take effect?** (The guide runs this on Ryllus, step `02-ryllus-arrival`: the Concussion Gun is only bought there, and Ryllus has the same 4 → 13 change. The guide also has all nine planet codes on at once, which the level checks allow.) On Pokitaru, with "Pokitaru: weapon damage" on, the Concussion Gun V1 should hit about three times as hard (4 → 13). Pick a sturdy enemy that takes two Concussion shots without the code; with the code on it should drop in one. Acid Bomb impacts also go up (2.5 → 4).
2. **Repeat on a second planet** (for example Ryllus) to confirm the address holds after a planet change.
3. **If nothing changes:** in PPSSPP's developer tools or log, find the address where `LEVEL_01.PRX` (or the current planet's module) was loaded, and send it back. The file is regenerated with that address; nothing else needs redoing.
4. **Per-frame weapons:** try the Scorcher and the acid trail on Ryllus or Kalidon, and the Laser Tracer on Quodrona. Report whether they feel sensible or absurdly strong.
5. **Otto switch:** confirm the fight code takes effect and that switching back restores the planet values.
6. **Saves:** load your save with cheats disabled and confirm everything is normal (expected: nothing is stored).

Optional follow-up if wanted: the fire-rate and Heli-Pack changes could be located by watching memory in PPSSPP's debugger while firing or flying. The disc alone didn't give their addresses.

## Fallback design (not built)

The damage table is plain data inside each level module on the disc. A patched copy of the game image, with each planet's values written straight into that planet's module, would avoid the address question entirely. It can't switch values for the Otto fight. This option is held in reserve in case the cheat route proves awkward.

## Licence and attribution

The balance values come from usernamecipher's Size Matters Update 1.03 (https://github.com/usernamecipher/size-matters-update), released under the GNU GPL v3.0. The cheat file is a derivative of it and carries the same licence and credit. It stays in the pack's private folder for now. If it's ever published, it must ship with the GPL text, the credit, and a note that it was adapted from the PS2 patch. This note contains no text from the mod; the change descriptions are paraphrased from its values.

Evidence and working files (private): the full change list, the PSP mapping and the cheat file generator are kept in the pack's private source notes.
