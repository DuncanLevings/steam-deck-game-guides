# To confirm

Written 2026-12-26. IDs are permanent.

| ID | Question | Tried | Left to try |
|---|---|---|---|
| E-01 | Do the back buttons reach Azahar as keyboard keys, does R4 switch to the guide, and is the lower screen readable at the chosen layout? | Azahar's source; the switch was checked with another game | Owner test in Setup |
| E-02 | Do the mod's files run together with update 1.1 in Azahar on the Deck? | File lists: no file is in both. The mod's page and comments: its author hasn't tested the update | Owner test in Setup |
| E-03 | Does the list of extra maps appear in Azahar on the Deck? | One Linux report on an older version had them installed but not listed; no later report found | Owner test in Setup |

## Not flagged, but worth a look in play

These rest on the game's code or data, not on a play report. The guide has a fallback for each.

- **Mod, first battle:** the leader Slayde should show level 20 and Defence 21. Level 40 would mean that the level limit (`code-answers.md` 8) doesn't hold, and all mod enemies would be stronger than listed.
- **Mod, Encloser on leaders** (Border, Rigel Forest, Nuibaba's Abode, Last Bastion, Rigel Castle): `code-answers.md` 16.
- **Final boss:** he heals 40 only when he starts his turn below 20 HP, and he prefers to attack from a distance (`code-answers.md` 13 and 14).
- **Epilogue cards** of allies who join after the ending: expected after a second win (`code-answers.md` 5).

## Resolved

| ID | Answer | Evidence |
|---|---|---|
| E-04 | Mod: the first battle can be won, with Mycen on a grave | Code and simulation, `code-answers.md` 8 and 9 |
| E-05 | The save menu opens right after the first battle | Event data, `code-answers.md` 10 |
| E-06 | Dungeon grass and barrels return when you leave to the world map | Code, strongly suggested, `code-answers.md` 11 |
| E-07 | Nuibaba pays 7 HP for every cast | Code, `code-answers.md` 12 |
| E-08 | Encloser holds Berkut and Rudolf: they lack the protection against it | Data and code, `code-answers.md` 16 |
| E-09 | The last boss heals 40 below 20 HP, not below 52 | Code, `code-answers.md` 13 |
| E-10 | Kills stay after a Retreat; where Retreat is off | Code, `code-answers.md` 1 and 7 |
| E-11 | Three save slots and a bookmark | Code, `code-answers.md` 4 |
| E-12 | The accolades of the ending are checked again on every win | Code, strongly suggested, `code-answers.md` 6 |
| E-13 | Parcels reach the other army's convoy at once | Game text (Merchant.bin) |
