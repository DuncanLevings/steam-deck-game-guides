# Data audit

Last run 2026-12-30 with `source-notes/tools/audit.mjs`, after the last edit. It checks database links, bold upgrade and gadget names, prices written right after a name, and coverage. Prices written in running text were compared with the upgrade data by hand. It does not check strategy advice.

```json
{
 "files": 55,
 "links": 150,
 "badLinks": [],
 "prices": 20,
 "badPrices": [],
 "names": 286,
 "coverage": {
  "total": 146,
  "mapped": 141,
  "excluded": 5
 },
 "entries": {
  "upgrades": 387,
  "gadgets": 26,
  "monsters": 21,
  "assignments": 25,
  "rewards": 19
 },
 "distinctNames": 121
}
```
