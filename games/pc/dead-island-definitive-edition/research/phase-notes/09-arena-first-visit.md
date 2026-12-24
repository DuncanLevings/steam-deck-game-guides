# 09-arena-first-visit
- Achievement conditions: ach_dlc1.xml (no_weapons, 5 waves, single run), achievements.xml (Tae Kwon Leap counts punch damage only, Can't Touch This counts Hammer and BigHammer types).
- Hammer types: AchType in the inventory scripts.
- Waves and enemy counts: maps/arena_a/arena_a_prog.scr. It matches W03 and W08 (4 then 6 walkers, infected wave 4, poison 6, suicider 7), so it's used as evidence. data.md V6 calls these scripts unused and should be corrected.
- Conflict: W08 puts Thugs at wave 7 and burning Infected at 11; the script has 10 and 13. Script used.
- Herald 25: W07 and W10, position in the lobby map. Red Hot Blade and Tesla Bomb Knife: W06.
- Lobby: workbench, storage and Wes Tweddle's shop from arena_lobby.exp.
- Dying returns you to the lobby: game text. Gap: what leaving by the pause menu keeps (verify).
- Repeated clean hammer kills are treated as one unbroken row; the file only says "take no damage".
