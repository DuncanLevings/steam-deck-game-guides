// Validator rule: text that names a mod must only be visible while that mod is active.
// A mention is in scope when every mod combination that shows it (phase/topic `when`,
// step `when`, enclosing `:::variant` `when`, or `verifyWhen` for `verify`) includes that mod.
import type { ModDef } from '../../app/src/content-types.ts';
import { evalWhen } from '../../app/src/lib/when.ts';

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Step attributes that are shown to the player as text. */
const TEXT_ATTRS = ['grants', 'ifSkipped', 'missable', 'risk'];

export function modMentionChecker(mods: ModDef[], errors: string[]) {
  const patterns = mods.map((m) => ({
    id: m.id,
    re: new RegExp(`(?<![\\w-])(?:${[m.name, ...(m.aliases ?? [])].map(escape).join('|')})(?![\\w-])`, 'i'),
  }));
  /** True when no mod combination without `id` satisfies every condition. */
  const inScope = (whens: string[], id: string) => {
    // Trying every combination of all mods is 2^n, so vary only the mods the conditions name, plus one
    // unnamed mod: that is enough to cover `vanilla`, which depends on whether any mod is active.
    const named = new Set(whens.flatMap((w) => [...w.matchAll(/mod:([a-z0-9-]+)/g)].map((m) => m[1])));
    const others = mods.map((m) => m.id).filter((m) => m !== id);
    const unnamed = others.find((m) => !named.has(m));
    const varied = others.filter((m) => named.has(m) || m === unnamed);
    for (let bits = 0; bits < 1 << varied.length; bits++) {
      const active = varied.filter((_, i) => bits & (1 << i));
      if (whens.every((w) => evalWhen(w, active))) return false;
    }
    return true;
  };

  const text = (value: string | undefined, whens: string[], where: string) => {
    if (!value) return;
    for (const p of patterns) {
      const hit = value.match(p.re);
      if (hit && !inScope(whens, p.id)) {
        errors.push(`${where}: mentions mod "${hit[0]}" where it can show without mod:${p.id}; move it into a :::variant{when="mod:${p.id}"} (or verifyWhen for verify)`);
      }
    }
  };

  /** Walk an mdast tree. `whens` holds the conditions already in force (frontmatter etc.). */
  const tree = (node: any, whens: string[], where: string) => {
    let scope = whens;
    if ((node.type === 'containerDirective' || node.type === 'leafDirective') && node.attributes) {
      const a = node.attributes as Record<string, string>;
      if (a.when) scope = [...whens, a.when];
      const w = node.name === 'step' && a.id ? `${where} step "${a.id}"` : where;
      for (const k of TEXT_ATTRS) text(a[k], scope, w);
      text(a.verify, a.verifyWhen ? [...scope, a.verifyWhen] : scope, `${w} verify`);
    }
    if (typeof node.value === 'string' && (node.type === 'text' || node.type === 'inlineCode')) text(node.value, scope, where);
    for (const c of node.children ?? []) tree(c, scope, where);
  };

  return { text, tree };
}
