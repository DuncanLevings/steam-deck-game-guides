# Fact check, phases 68 to 87 (runs 2 and 3)

All 20 phases read against the mod data (item, enemy, lot, shop, boss, object and flag tables, map geometry) and the unmodded pack.

## Fixed

- `69-r2-wharf-branch`: said the Branch chest stands beside the courtyard lever. That lever is another one. Chest 10165140 (-94,8,587) lies behind the second stone man; the navigation mesh from the courtyard leads to it only through the well yard, the big room and past him. Net gain nil, and with one Branch in hand the player could lose Straid's. Step rewritten to cross the yards (id and tick kept). Branch counts in 69, 70, 72, 74, 76 and 78 lowered by one. Nothing runs short: Sinner's Branch goes to Rosabeth, later ones to Black Gulch.
- `69-r2-wharf-key`: `verify` removed. The mesh goes from Straid's Cell to Servants' Quarters by the stairs (28, 14, 9, 7 m) through a plain door. The levered gate at the tower's foot isn't on the way.
- `70-r2-sinner`: three large prisoners in place of a Sentry; water, torch and door directions follow phase 13.
- `71-r2-copse-way`: a list of "changed prisoners" without evidence removed.
- `72-r2-peak`: Mytha: thrust and strike only (boss card). Eight sorceresses between valley and top.
- `73-r2-keep-king`: the hole in the arena floor is closed.
- `74-r2-woods`: enemies in Pharros; Freja weak to strike, fire only the least bad; basilisk outside the bottom door.
- `75-r2-medals`: five medals usually need a second place. Save for later added. The last step now links back to `52-brume-1-spear`, `64-licia-miracle` and `67-before-ng-checks`.
- `76-r2-gutter-climb`: new ladders, Branch at the foot of the second, tunnel to Black Gulch Mouth, enemy types.
- `77-r2-castle-key`: the right-hand door is what brings the two puppet soldiers.
- `78-r2-crypt-stranger`: "a ghostly caster drops a Branch" removed. The certain one drops from one of the phantoms the statue calls (886000).
- `79-r2-aldia`: the Aerie ladder is up again in a new run, so the step crosses on foot; estimates raised (step 13 min, phase 90 min). Heart room: only the small glowing knight.
- `80-r2-memories-giant-lord`: plain hits best, dark least bad. No time limit in the script.
- `81`, `82`: Heavy Iron Key door by the altar; the Tower Key only if a door is shut.
- `83-r2-throne`: names of the two guards' souls; Aldia weak to slash only.
- `84`: Save for later on both optional steps.
- `87`: health for Velstadt (14,400) and Vendrick (20,800) if the Ascetic was burned.

## Confirmed

- Medal chance: this mod's own common table gives +150 item discovery at intensity 2, so 1% becomes 2.5%, 4.5% with gear, 5.5% with a coin. 7 Falconers at the camp, 5 at Ruined Fork Road, 4 in Things Betwixt from NG+.
- All boss health at intensity 2 and 3, all soul trades and prices, ten better rings, wedges (11) and fragments (12).
- Resets: levers, ladders, doors, bonfires and keys. The bridge behind the Skeleton Lords is down in every run.

## Flags left

- `74-r2-woods-descent`: an unlocked copy of the door exists; whether it opens can't be read. The step has a second way.
- `78-r2-crypt-ascetic`: the boss table ties both Velstadt and Vendrick to Undead Ditch, and the reset list holds both sets of flags, same as in the unmodded game. One wiki says he can be reset; players on two forum threads disagree, nobody reports a third soul. Another wiki refused access (402), not worked around.
- `84-champion-seal-hunt`: drop tables, map and talk scripts, mod posts and a new web search show no offline Awestone.

## Outside this block

- `11-bastille-2-key`: the data puts the Bastille Key behind the hidden wall, the text before it.
- `research/gates.md` section 8 lists the Branch by McDuff's Workshop without saying that the stone man blocks it.
