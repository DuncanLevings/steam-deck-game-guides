// Validator rule: research claim and source IDs (SY-012, MQ-280, S053, ...) live in the private
// research notes and mean nothing to the player, so they must never appear in player-facing text.
import fs from 'node:fs';
import path from 'node:path';

/** A claim ID (two to four capitals, a dash, one to three digits) or a source ID (S + three digits). */
const ID = /\b(?:S\d{3}|[A-Z]{2,4}-\d{1,3}[a-z]?)\b/g;
/** Real names that look like claim IDs. */
const ALLOWED = /^(?:(?:SHA|MSU|GPL|CRC|MD|VX)-|XIII-2$|XT-1$|QT-22$|SUB-0$|AX-52$|EFV-[58]$)/;

function playerFiles(dir: string): string[] {
  const md = (sub: string): string[] => {
    const d = path.join(dir, sub);
    if (!fs.existsSync(d)) return [];
    return fs.readdirSync(d, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f));
  };
  const data = path.join(dir, 'data');
  const json = fs.existsSync(data) ? fs.readdirSync(data).filter((f) => f.endsWith('.json')).map((f) => path.join(data, f)) : [];
  return [...md('handbook'), ...md('phases'), ...md('builds'), ...json, ...['coverage.json', 'game.json'].map((f) => path.join(dir, f)).filter((f) => fs.existsSync(f))];
}

export function checkResearchIds(dir: string): string[] {
  const errors: string[] = [];
  for (const file of playerFiles(dir)) {
    const text = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const hits = [...new Set([...text.matchAll(ID)].map((m) => m[0]).filter((h) => !ALLOWED.test(h)))];
    if (hits.length) {
      errors.push(`${path.relative(dir, file).replaceAll('\\', '/')}: research IDs in player-facing text (${hits.slice(0, 5).join(', ')}); say what the source is in words, or drop the citation`);
    }
  }
  return errors;
}
