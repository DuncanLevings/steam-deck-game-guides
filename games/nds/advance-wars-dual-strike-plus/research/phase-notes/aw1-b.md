# aw1-b: AW1 maps 18 to 34, Lau's Challenges

Job B, all new. Day 1 orders (tiles, reach, damage with fixed CO values, enemy reach after the moves) were checked with `tools/tmp-aw1-b/s.mjs`; HQ access with `hq.mjs`. Nothing was played. Phase files are built by `p1.mjs` to `p5.mjs` there; edit the phase files directly from now on. Later days are by target.

- **Teams (map record, team bytes at +117):** on A30 (map 31) Eagle shares the player's team, only Clone Andy is an enemy. On A32 (map 33) armies 2 and 3 are the player's allies, only Sturm is an enemy. On L5 all three armies are on different teams. `data/maps.json` lists the allies as enemies.
- **S up to:** day = limit x 1.6 with full Power and Technique, from the Speed formula.
- **a18:** Submarine scouts, Cruiser sinks, Battleship hits the Rockets it reveals.
- **a19, a21, a32 to a34, l01, l02:** starting funds weren't read, so day 1 builds are "as far as the money goes".
- **a20, a23:** a Battleship on a reef is hidden, so one Submarine must move next to it first.
- **a22:** no foot units on either side. Rout only. First strike costs a Submarine. S doubtful.
- **a26, a28:** the HQ is on an island without beaches and there is no copter for foot units. Rout only.
- **a26:** two kills on day 1 and no counter-threat.
- **a30:** lost after day 8. Needs a Mech on the HQ by day 7.
- **a31, a33:** unknown how the setup shows allied control. Allied losses counting for Technique follows S003.
- **a33, a34, l01, l02:** weakest plans. Mostly principles after day 1.
- **l01, l02:** Lau's and the developer CO's powers are unknown. Losing the lab is treated like losing an HQ, not proven.
