# Phase notes: handbook (16 topics)

## Sources
- Wording base: `games/pc/dark-souls-ii-scholar-of-the-first-sin/handbook/`, kept only where the fact holds here.
- Facts: `systems.md`, `items.md`, `gates.md`, `web-research.md`, `build-candidates.md` section 8, `skeleton-coverage.md`, `diff-bosses.txt`; prices, places and trades re-read with `find.mjs`.
- Flask: `EstusFlaskLvDataParam` gives 3 uses at no shard, then shards + 4, so 15 at eleven.
- Weak and resist counts (02) come from the mod's lines in `diff-bosses.txt`: strike factor 1.1 or more on 13 fights, under 0.9 on 4; lightning reduction 20 or less on 9, 44 or more on 9.
- Item discovery: base pack formula. The mod's ring table shows no change to those rings beyond durability; the formula itself was not re-checked.

## Differs from the research notes or the outline
- **Lost Sinner's helpers:** `systems.md` 6.2 puts them (and the Wharf's second wave) at intensity 3, but outline phase 70 says "Beat the Lost Sinner and her helpers". The handbook promises no helpers in run 2.
- **Forbidden Sun** in phase 41 comes from a petrified hollow (confirmed in the statue list), so it costs a fifth Branch. The brief says only four are needed. The spare is Navlaan's gift.
- **Sacred Oath** is planned in 38-crypt-1, but Straid only trades it after Velstadt (39-crypt-2).
- **Weak and resist text on the boss cards:** when read, `data/bosses.json` still held unmodded values (Velstadt "weak: Lightning", Last Giant "weak: Dark", both throne guards weak to lightning).
- `items.md`, upgrade stones: enemy 2130 with a certain Slab stands in four areas (Dragon Aerie, Castle, Shulva, Brume), not two. Its many small placements by upgrade stones suggest the crystal lizard, not a dragon (inferred). Left out of the text.
- Run 2 holds ten better rings, counted from the outline (Chloranthy Ring+1 included).

## Open points
- Awestones offline; Blue Sentinels and Brotherhood ranks offline.
- Safe fall heights: values changed, meaning unknown. No heights given except about 20 m as deadly.
- Whether effigies heal (mod page only), weapon arts' durability cost (mod page only), the parry list (author, 2024). All worded as reports.
- Grave prices: read from columns, worded as such.
- Whether no-death and no-bonfire runs still give the Illusory rings.
- What the moved statues in Amana and Dragon Aerie block.
- Which reported bugs remain in 1.5.1.
