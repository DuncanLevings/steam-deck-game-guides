# Phase notes: 41-cm-alpha-and-speed

## Evidence used
- Alpha mod prices (Speed 400,000, Ammo 300,000, Aiming 100,000): data T2 and S002's CM vendor list. Up to ten alpha mods per weapon: systems.md.
- From R-A01: `ra-one-for-every-occasion` (own 100); `ra-lightning-storm` (the Vipers with 10 Speed mods and Shock, Rise Up won using only them and the wrench); `ra-mini-turret-mayhem` (exactly 15 turrets out within 30 s of any DreadZone Station challenge, then no gun fired).
- Rise Up is rounds of enemies on foot: S002, S001 L696. Catacrom factor 5.3: data T3.
- Mini-Turret Launcher max ammo 8/8: data T1. Air Drop is a three-minute survival: S001 L1502 and S002 (two sources).

## Decisions
- Purchase order: Speed (needed), Ammo (needed), then Aiming as the cheapest filler.
- Mini Turret Mayhem is played on Air Drop because it's won by surviving, so the turrets, bots and wrench don't have to kill everything.
- At the phase 15-20 writer's request (via the coordinator): an optional catch-up step for the story's alpha-mod achievements. It links `step:19-story-wrap-up-alpha-mods` and maps no ids; `ra-a-good-start`, `ra-the-ultimate-weapon` and `ra-stocking-up` stay on phase 19. Grind est 34m → 31m to keep the phase at 60m.

## Verify
- Ammo mods needed for 15 turrets (gate item 7). Base capacity is 8 (data); what each Ammo mod adds isn't decoded (data §4.11). Checked: data T1; S002's weapon notes (recommends Ammo mods, gives no numbers); S003 (turret tactics only). Not tried: reading the Ammo mod's effect in the decomp. Next: count the ammo after each Ammo mod in play. Listed for to-confirm.md with the step's wording.
