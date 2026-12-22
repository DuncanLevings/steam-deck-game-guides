# Hit rate research (2026-12-21)

Owner report: Metallia (Lv 65, HIT 677, SPD 664, magic monster weapon) never sees a spell hit chance above 50%; faster targets show less. Question: is there a spell accuracy cap, and what drives the number?

## HR-01 Game data: no accuracy field in the skill table

Decoded the base install's `magic.dat` (D03; 583 records, layout from Overlord's `magic_gui.py`) with a scratch script. Fields per skill: scaling stat, SP cost, effect codes and params, power % by skill level 0–9, Mana per level-up, range, attack map, height, tower and combination data. **No hit-rate or accuracy field.** Fire, Mega Fire, Giga Fire, Tera Fire, Heal, Triple Strike and Blade Rush share the same power-by-level table (100–163%). Effect code 1's param tracks power or buff size (Heal 240/480 on Omega/Tera, buffs 30), not accuracy. So the hit formula is hard-coded in the executable, not in a data table.

## HR-02 Sources

- MoonlitDeath Disgaea-5-Notes wiki (home, Random Notes, sidebar titles): data-file and ID index only; nothing on accuracy.
- English and Japanese web searches: no Disgaea 5 hit formula found.
- Lead only (search snippet of a GameFAQs board thread, blocked for agents): a skill's shown accuracy rose with its skill level, from about 90% to 99% at +9, and removing glasses didn't change one skill's shown rate. If true, skill level matters and HIT may matter less than expected for skills.
- Older-game lead (Disgaea 2 community formula): front hit ≈ HIT ÷ target SPD, with side/back bonuses. Not confirmed for Disgaea 5; Metallia's HIT ≈ SPD of a same-level unit would predict ~100%, which doesn't match the report.

## HR-03 In-game tests (owner), cheapest first

1. Stand Metallia next to Christo (adjacent allies hit with 100% accuracy) and cast Fire: if it reads 100%, the number is ordinary accuracy.
2. Compare Fire's shown hit on one enemy from the front and from the side/back.
3. Compare Fire against her normal attack and against a higher Fire-family spell on the same enemy.
4. Note Fire's skill level (Specials screen), level it once at the Skill Shop, and compare.
5. Swap one accessory for a HIT one (glasses) and compare.

## Gaps

- HR-G1: the Disgaea 5 hit formula. Next: relay R22 (GameFAQs board thread, Japanese wikis), or decompiling the executable (large job, owner decision).

## HR-04 Owner tests and Metallia's data (2026-12-21)

- Owner: with Christo adjacent, Metallia's spells show **100%**; alone, at most 50%. A generic Magician shows **99%** against a low-level target. So it's ordinary accuracy being reduced, and specific to Metallia or her setup.
- Base vs Overlord V3 data for Metallia (char.dat id 690): identical stats, aptitudes and unique Evility (Swamp Witch, unchanged in both). Her weapon Scent of Niblhenne (item 5406): INT 120, RES 82, SP 10, no HIT penalty, no unique Innocent. Delinquency Medal: INT 210, RES 157. The Overlord changelog has no Metallia, spell or monster-weapon accuracy change (only Land Decimator 75%).
- Accuracy cutters in the Evility and Innocent table (Overlord descriptions): **Watermelon Smasher** (unique Innocent: damage +50%, accuracy −50%); **Boar Charge** (Orc common Evility: ATK +50%, HIT −30%); target-side **Anti-Demon Decoy** (Sage common Evility: evade magic attacks 50%), **Mini** (evade 50%), **Mirage** and others.
- Next: owner checks Metallia's equipped Evilities and the Innocents on her five items; and whether the 50% shows against the same target the Magician hits at 99%.

## HR-05 Resolved (2026-12-21)

Owner found **Watermelon Smasher** on Metallia's weapon (Scent of Niblhenne has no built-in Innocent, so it was picked up on that copy). Its −50% accuracy explains the 50% ceiling; Christo's Tactician overrides it to 100% (owner test). No spell accuracy cap exists as far as the evidence shows. HR-G1 and relay R22 are no longer needed for this question.
