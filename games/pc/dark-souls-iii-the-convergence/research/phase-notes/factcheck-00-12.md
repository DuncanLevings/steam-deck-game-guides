# Fact-check: phases 00 to 12, handbook 01 to 05 (2027-01-01)

DATA = read in the mod's files for this check. RETRY = `verify-retry.md` (collision walks). Heights are straight up, in metres.

| Step | Was wrong | Evidence | Fix |
|---|---|---|---|
| 01 character | Named four pendants | DATA: three gifts; "Enfeebling" is only the authors' label for Vulnerability | Three |
| 01 loot | One Magic Urn | DATA: lot gives 5 | 5 |
| 02 people | Ember in the lower corridor missing | DATA: bright shrine, 278,-60,585 | Added |
| 02 portals | Only way back was a Homeward Bone, which a new player may lack | The portal leaves the respawn at Firelink | Added |
| **02 leonhard** | **Said he teaches Applause** | DATA: his talk script gives the gesture only in state 1145. That state needs flag 13000380, set by the death of Darkwraith 3000660. He is in the unmodded map, not in the mod's. Nothing else sets the flag | Told not to wait; "Done when" no longer needs it; verify kept with the reason |
| 03 mail-breaker | Locked door "stays shut" | DATA: Lift Chamber Key drops late; Part 41 goes there | Points to Part 41 |
| **04 emma** | **"Light Lothric Castle inside the chapel"** | DATA: bonfire 7 m above Emma; its ladder drops only after the Dancer (13005880). Parts 41 to 43 agree | Line replaced |
| 04 red-eyes | Knight "on the stairs beside the chapel" | DATA: level with the Courtyard bonfire, 26 m away | Reworded |
| 05 boss | "Magic and fire do less after the roar" | No source; not in the boss values | Removed |
| 05 down | Winged creatures carry you | DATA 13005550: an animation, then a warp | Reworded |
| 06 blood-orb | 2 Twinkling Titanite on the ground | DATA: 1, and 1 once from a pilgrim that changes | Fixed |
| **06 outrider** | **Sword "at the foot of the tall tower"** | DATA: 108,-191,-819; the giant's tower is at about x 5 to 35, z -750 | Narrow tower past the tree; new verify for the walk |
| 06 blind-room | Walk unproven | RETRY | Walk written, verify removed |
| 08 tomes, flynn | Robed women on the top floor | DATA: two dogs there; the women stand in the courtyard | Threats and plan rewritten |
| 08 flynn | Ember on a lower roof | DATA: exists only from the third playthrough | Removed |
| 08 drop | Nothing on the new ladders | DATA: 3101412, 3101413 at the tower's foot | Added |
| 08 hawk | Three body lengths; Ember on a ledge | RETRY (about 7 m); DATA: that Ember only from the second playthrough | Height, side and lift fixed, Ember cut, verify removed |
| **08 spellblade** | **"Steps or rubble up the slope"; shard close by** | RETRY; DATA: ladders 3101410, 3101411 | Scaffold route, shard cut, verify removed |
| 08 cage | Verify | RETRY; ride script unchanged | Verify removed |
| 08 ashes | "Next door" | DATA: that door is gone | Open way |
| **10 start** | **"Light Road of Sacrifices"** | DATA: bonfire 10 m lower than unmodded at the same spot, under the floor, with a soul item in its place | Step now ends on the road; rest at Church of Sacrifices |
| 10 axe | No warning | DATA: robed axe woman 3 m from the body | Added |
| 11 crossbow, scroll | Last steps unproven | RETRY | Walks written, verify removed |
| **12 light** | **"Light Crystal Sage"** | DATA: bonfire 8 m lower than unmodded, under the floor | Step now says to rest at Sage's Ruins |
| 12 trade | Ludleth "on a throne" | DATA: he stands beside Andre, as in 02 and 05 | Fixed |
| hb 05 tomes | Verdant Tome "upper part"; Earthen Tome "Church of Sacrifices" | DATA: 39 m below Upper Cathedral; 46 m above Church of Sacrifices | Places fixed |
| hb 05 tools | Parting Flame and Entombed Flame "upper cathedral"; all later tools "want more points" | DATA: 35 and 25 m below it; several need nothing | Fixed |
| hb 05 FP | Spells cost 75 to 750 | DATA: up to 1,100 | Reworded |

## Verify flags left

All of 00-setup (needs the Deck); 02-leonhard; 05-statue (second soul: nothing in the files marks it as given); 06-outrider (new); 10-fists and 10-axe (not in verify-retry.md, no path evidence).

## For others

- **Applause can't be had.** `gestures-applause` is still a tick on 02-firelink-leonhard and mapped in coverage.json. Exclude it. Also hb 13 ("nothing on the lists is lost"), hb 16 (21 gestures "All", and "five gestures" with no source) and the Master of Expression reason (six, not five).
- **Crystal Sage bonfire can't be used**: 17-cathedral-1 line 15 and 75-r2-cathedral line 15 say "Travel to Crystal Sage"; 73-r2-settlement lines 109 and 111 light it. Start from Sage's Ruins.
- **10-road-start and 12-sage-light** have outlived their old purpose. Ids kept. 12-sage-light could become an info step.
- gates.md lists the sunken bonfires as usable, and says Lothric Castle is lit without a boss.
- boss-fights.md: "Fire taken is halved" for the Watchdog; the values say 15%.

## Not checked

Nothing was played. 00-setup was compared with device-compat.md only.
