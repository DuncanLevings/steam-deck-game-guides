# Audit

2026-12-26. Independent read-only reviewers compared every phase and the handbook with the decoded game, update, add-on maps and mod. A second set read each setup in play order with a ledger of units, items, money, quests and save slots. A third pass answered open questions from the program code and corrected the mod's enemy numbers. The applied corrections are in `source-notes/edits/*.json` (private), each with its evidence.

## Main corrections

- **First pass (about 390):** Nosferatu belongs to Clerics and Saints only; where Retreat is switched off; the Rhomphaia and Longbow plans for the mod's mounted leaders; the last dungeon's breath attacks; free places on each map.
- **Second pass, play order (152):** parcels reach the other army's convoy at once; upgrades that were planned but never ordered; teams longer than the map allows; a rescue plan with a spell nobody had; three Bonewalker Oils, not two; silver and gold for the mod's forging; one list for everything the mod postpones; stat targets that units can reach.
- **Third pass (93):** enemy levels stop at the class limit, so 339 mod enemies were listed too strong; the mod's first battle can be won; the last boss heals 40 only below 20 HP and prefers to attack from a distance, so his finish was rewritten for both setups; Encloser holds the leaders it is used on (traced in the code, not seen in play).
- **Final review of the late changes (127):** four fresh readers. With the mod Hades would have killed Lukas on turn 1 of the last battle; the last boss's finish needs at least two units with Physic in both setups; enemies without a walking order do walk up and strike (only the unit flag 0x20 roots them, `code-answers.md` 18), which changed about 20 battle pages; Encloser misses about one time in four, so Faye waits with Rescue; Python's only Steel Bow with the mod is kept for the Longbow; the third parcel saves The Merchant of Death.

## Not independently checked

- **Nothing has been played.** Battle plans come from map data, combat rules and, for the original, written guides. No play report of the mod was found.
- Unit stats at a given point are growth averages. Silver totals and grind times are estimates.
- The corrections of the final review were checked by the lead and by the validator and screen check, not by another full review.
- With the mod these also stay risky whatever the plan: the first archer at Nuibaba's Abode, the first shots at the Last Bastion, the plugs at Rigel Falls, and the last boss's finish (Alm lost in about 17 of 100 simulated tries).
- With the mod, Berkut in Duma Temple stays a gamble: two attackers do exactly his 52 HP at the training targets of phase 058 (Lukas 35 Attack, Mathilda 31), and his answer is critical about two times in five.
- Speed, layout, back buttons, the mod with update 1.1 and the extra maps on a Steam Deck (`to-confirm.md`).

## Checks run

- Pack check: 0 errors, 0 warnings. Databases regenerated after the last generator edit, 0 problems.
- All 32 accolades and 147 other checklist items have a step or a reason.
- Enemy placement against the wiki's Hard tables: 797 of 843 match.
- App (private copy, build of this pack only): every step in both setups and every handbook topic opened at 1280x800 and 1280x712, largest font. No sideways scrolling, no cut text, no page errors.
