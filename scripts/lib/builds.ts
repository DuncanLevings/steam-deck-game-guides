// game.json → characters, and build files (builds/<id>.md): parsing and validation (content-schema.md → Characters, passes and builds).
import fs from 'node:fs';
import path from 'node:path';
import type { BuildGoal, BuildMeta, BuildUse, ChoiceDef, CompiledBuild, KeepItem, OptionDef, PassDef, PhaseBlock, PhaseMeta, StepMeta } from '../../app/src/content-types.ts';
import { buildPhases } from '../../app/src/lib/build-route.ts';
import { parseMarkdown } from './markdown.ts';
import { toString } from 'mdast-util-to-string';

const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface CharactersInput {
  passes: PassDef[];
  options: OptionDef[];
  choices: ChoiceDef[];
  /** Build ids from game.json; each must have a file in builds/. */
  builds: string[];
}

const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);

/** Reads and checks game.json → characters. Keys of later rollout parts are rejected. */
export function readCharacters(raw: unknown, where: string, errors: string[]): CharactersInput {
  const out: CharactersInput = { passes: [], options: [], choices: [], builds: [] };
  if (raw === undefined) return out;
  if (!isObj(raw)) { errors.push(`${where}: characters must be an object, like {}`); return out; }
  const labelled = (v: unknown, what: string, into: { id: string; label: string }[]) => {
    if (!Array.isArray(v) || !v.length) { errors.push(`${where}: characters.${what} must be a non-empty list of { id, label }`); return; }
    for (const x of v) {
      if (!x?.id || !ID_RE.test(x.id)) errors.push(`${where}: ${what} id "${x?.id}" must be kebab-case`);
      else if (into.some((y) => y.id === x.id)) errors.push(`${where}: duplicate ${what} id "${x.id}"`);
      else if (!x.label || typeof x.label !== 'string') errors.push(`${where}: ${what} "${x.id}" needs a label`);
      else into.push({ id: x.id, label: x.label });
    }
  };
  for (const [k, v] of Object.entries(raw)) {
    if (k === 'passes') labelled(v, 'passes', out.passes);
    else if (k === 'options') labelled(v, 'options', out.options);
    else if (k === 'builds') {
      if (!Array.isArray(v) || v.some((b) => typeof b !== 'string' || !ID_RE.test(b))) errors.push(`${where}: characters.builds must be a list of kebab-case build ids`);
      else out.builds = [...new Set(v as string[])];
    } else if (k === 'choices') {
      if (!Array.isArray(v)) { errors.push(`${where}: characters.choices must be a list`); continue; }
      const optionIds = new Set<string>();
      for (const c of v) {
        const cw = `${where}: choice "${c?.id}"`;
        if (!c?.id || !ID_RE.test(c.id)) { errors.push(`${cw}: id must be kebab-case`); continue; }
        if (out.choices.some((x) => x.id === c.id)) errors.push(`${cw}: duplicate`);
        if (!c.label) errors.push(`${cw}: needs a label`);
        if (c.per !== 'pass' && c.per !== 'character') errors.push(`${cw}: per must be "pass" or "character"`);
        if (c.per === 'pass' && !raw.passes) errors.push(`${cw}: per "pass" needs characters.passes`);
        const options: OptionDef[] = [];
        labelled(c.options, `choice ${c.id} options`, options);
        if (options.length < 2) errors.push(`${cw}: needs at least two options`);
        for (const o of options) {
          if (optionIds.has(o.id)) errors.push(`${cw}: option id "${o.id}" is used by another choice; option ids are unique across the pack`);
          optionIds.add(o.id);
        }
        out.choices.push({ id: c.id, label: String(c.label ?? c.id), per: c.per, options });
      }
    } else errors.push(`${where}: characters.${k} is not supported yet (see app-architecture.md → Characters and builds rollout)`);
  }
  return out;
}

export interface BuildsInput {
  dir: string;
  P: (file: string) => string;
  errors: string[];
  warnings: string[];
  chars: CharactersInput;
  phases: PhaseMeta[];
  steps: Record<string, StepMeta>;
  read: (file: string) => { fm: Record<string, unknown>; body: string };
  /** Compiles one :::step node that lands in phaseId; returns its block. */
  compileStep: (node: any, id: string, phaseId: string, sw: string) => PhaseBlock;
  /** Markdown → inline HTML / block HTML, with links checked like any other content. */
  render: (md: string, where: string, prefix: string) => string;
  /** ladder: allows :::threats and :::plan, so a note on a tough fight can hide how to fight it. */
  renderBody: (nodes: any[], where: string, prefix: string, ladder?: boolean) => string;
  /** Display name of a bare "db:", "step:" or "hb:" reference. */
  refLabel: (ref: string) => string | undefined;
}

const KNOWN = new Set(['id', 'title', 'summary', 'masteries', 'sources', 'online', 'order', 'picks', 'skip', 'stages', 'goals', 'gear', 'power']);
const GOAL_KINDS = ['rep', 'item', 'currency', 'other'];

/** Sections every block needs, by the bold label that starts a list item (content-schema.md → Build files). */
const SECTIONS = {
  bracket: { 'Gear check': /^gear check/i },
  loot: { 'Look for': /^look for/i, 'Equip if found': /^equip if found/i, 'Swap when': /^swap when/i },
  play: { 'Skill bar (or Hotbar)': /^(skill bar|hotbar)/i, 'In a fight': /^in a fight/i, Bosses: /^bosses/i },
};

/** Bold labels of a block's own list items. Items inside a :::variant don't count: they vanish without the mod. */
function sectionLabels(node: any): string[] {
  return (node.children ?? []).filter((c: any) => c.type === 'list')
    .flatMap((l: any) => l.children.map((item: any) => item.children?.[0]?.children?.[0]))
    .filter((x: any) => x?.type === 'strong').map((x: any) => toString(x));
}

function missingSections(labels: string[], kind: keyof typeof SECTIONS): string[] {
  return Object.entries(SECTIONS[kind]).filter(([, re]) => !labels.some((l) => re.test(l))).map(([name]) => name);
}

const isShared = (steps: Record<string, StepMeta>, id: string | undefined) => !!id && !!steps[id] && !steps[id].build;

/** Item names a loot block's "Equip if found" links to route steps. Links that name a place or a quest are left out:
 *  they start in lower case, follow a preposition ("from the [house](step:…)") or stand in brackets after the item. */
function equipLinks(node: any): { step: string; label: string }[] {
  const out: { step: string; label: string }[] = [];
  for (const l of (node.children ?? []).filter((c: any) => c.type === 'list')) for (const item of l.children) {
    const inline: any[] = item.children?.[0]?.children ?? [];
    if (inline[0]?.type !== 'strong' || !SECTIONS.loot['Equip if found'].test(toString(inline[0]))) continue;
    inline.forEach((n, i) => {
      if (n.type !== 'link' || !n.url.startsWith('step:')) return;
      const label = toString(n);
      const lead = inline[i - 1]?.type === 'text' ? inline[i - 1].value : '';
      const before = inline.slice(0, i).map((x) => toString(x)).join('');
      if (before.lastIndexOf('(') > before.lastIndexOf(')')) return;
      if (/^[a-z]/.test(label) || /\b(from|in|at|of|by|after|during)( the)? $/i.test(lead)) return;
      out.push({ step: n.url.slice(5), label });
    });
  }
  return out;
}

/** Compiles every build listed in game.json. Build steps go into `steps`; their HTML into the returned blocks. */
export function compileBuilds(input: BuildsInput): { metas: BuildMeta[]; compiled: CompiledBuild[] } {
  const { dir, P, errors, warnings, chars, phases, steps } = input;
  const metas: BuildMeta[] = [];
  const compiled: CompiledBuild[] = [];
  const folder = path.join(dir, 'builds');
  const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
  for (const f of files) if (!chars.builds.includes(f)) errors.push(`${P(`builds/${f}.md`)}: not listed in game.json characters.builds`);
  const phaseIds = new Set(phases.map((p) => p.id));

  for (const id of chars.builds) {
    const where = P(`builds/${id}.md`);
    if (!files.includes(id)) { errors.push(`${where}: missing (listed in game.json characters.builds)`); continue; }
    const { fm, body } = input.read(path.join(folder, `${id}.md`));
    if (fm.id !== id) errors.push(`${where}: frontmatter id "${fm.id}" must equal "${id}"`);
    if (!fm.title) errors.push(`${where}: title required`);
    for (const k of Object.keys(fm)) if (!KNOWN.has(k)) errors.push(`${where}: unknown frontmatter key "${k}"`);
    const sources = Array.isArray(fm.sources) ? fm.sources as BuildMeta['sources'] : [];
    if (!sources.length) errors.push(`${where}: sources must list the build guide(s) it comes from`);
    for (const s of sources) if (!s?.title || !/^https:\/\//.test(String(s?.url))) errors.push(`${where}: each source needs a title and an https url`);

    const order = Array.isArray(fm.order) ? (fm.order as unknown[]).map(String) : [];
    if (fm.order !== undefined && !Array.isArray(fm.order)) errors.push(`${where}: order must be a list of phase ids`);
    for (const p of order) if (!phaseIds.has(p)) errors.push(`${where}: order names unknown phase "${p}" (repeated phases take a pass suffix)`);
    if (new Set(order).size !== order.length) errors.push(`${where}: order lists a phase twice`);

    const meta: BuildMeta = {
      id, title: String(fm.title ?? id),
      summary: fm.summary ? String(fm.summary) : undefined,
      masteries: Array.isArray(fm.masteries) ? fm.masteries.map(String) : undefined,
      sources, online: fm.online ? String(fm.online) : undefined,
      order, picks: readPicks(fm.picks, where, errors, chars), skip: [], steps: [],
      stages: [], brackets: [], goals: [], gear: [], loot: [], play: [], notes: [], uses: [],
    };
    for (const x of Array.isArray(fm.skip) ? fm.skip as any[] : []) {
      if (!x?.step || !steps[x.step] || steps[x.step].build) errors.push(`${where}: skip names unknown shared step "${x?.step}"`);
      else if (!x.why) errors.push(`${where}: skip "${x.step}" needs a why`);
      else meta.skip.push({ step: x.step, why: String(x.why) });
    }
    if (fm.skip !== undefined && !Array.isArray(fm.skip)) errors.push(`${where}: skip must be a list of { step, why }`);

    if (isObj(fm.power)) {
      const { drop, before } = fm.power;
      meta.power = { ...(Array.isArray(drop) ? { drop: drop.map(String) } : {}), ...(isObj(before) ? { before: before as Record<string, string> } : {}) };
      if (!meta.power.drop && !meta.power.before) errors.push(`${where}: power needs drop (a list of lines) or before ({ line: line it goes before })`);
    } else if (fm.power !== undefined) errors.push(`${where}: power must be { drop, before }`);

    // Body: brackets, loot, play and note blocks, and inserted steps.
    const blocks: PhaseBlock[] = [];
    const brackets: CompiledBuild['brackets'] = [];
    const loot: CompiledBuild['loot'] = [];
    const play: CompiledBuild['play'] = [];
    const notes: CompiledBuild['notes'] = [];
    const equips: { step: string; label: string }[] = [];
    const ids = new Set<string>();
    const playLabels = new Map<string | undefined, string[]>();
    const needs = (node: any, kind: 'bracket' | 'loot', blockId: string) => {
      const missing = missingSections(sectionLabels(node), kind);
      if (missing.length) warnings.push(`${where} ${kind} "${blockId}": no ${missing.join(', ')}`);
    };
    const ownId = (x: unknown, what: string) => {
      const ok = typeof x === 'string' && x.startsWith(`${id}-`) && ID_RE.test(x) && !steps[x] && !ids.has(x);
      if (!ok) errors.push(`${where}: ${what} id "${x}" must be "<build-id>-<kebab-slug>" and unique`);
      else ids.add(x);
      return ok;
    };
    readStages(input, fm, meta, where);
    for (const node of parseMarkdown(body).children as any[]) {
      if (node.type === 'containerDirective' && node.name === 'bracket') {
        const a: Record<string, string> = node.attributes ?? {};
        if (!ownId(a.id, 'bracket')) continue;
        if (!meta.stages.some((x) => x.id === a.stage)) errors.push(`${where} bracket "${a.id}": stage "${a.stage}" is not in stages`);
        if (!a.levels) errors.push(`${where} bracket "${a.id}": needs levels= (e.g. levels="30–40")`);
        needs(node, 'bracket', a.id);
        if (a.after && !isShared(steps, a.after) && !phaseIds.has(a.after)) errors.push(`${where} bracket "${a.id}": after= "${a.after}" is not a shared step or phase (repeated phases take a pass suffix)`);
        meta.brackets.push({ id: a.id, stage: a.stage, levels: a.levels ?? '', ...(a.after ? { after: a.after } : {}) });
        brackets.push({ id: a.id, html: input.renderBody(node.children ?? [], `${where} bracket "${a.id}"`, a.id) });
        continue;
      }
      if (node.type === 'containerDirective' && node.name === 'loot') {
        const a: Record<string, string> = node.attributes ?? {};
        if (!ownId(a.id, 'loot')) continue;
        for (const k of ['from', 'to']) if (!phaseIds.has(a[k])) errors.push(`${where} loot "${a.id}": ${k}= "${a[k] ?? ''}" is not a phase (repeated phases take a pass suffix)`);
        needs(node, 'loot', a.id);
        equips.push(...equipLinks(node));
        meta.loot.push({ id: a.id, from: a.from ?? '', to: a.to ?? '' });
        loot.push({ id: a.id, html: input.renderBody(node.children ?? [], `${where} loot "${a.id}"`, a.id) });
        continue;
      }
      if (node.type === 'containerDirective' && node.name === 'play') {
        const a: Record<string, string> = node.attributes ?? {};
        if (!ownId(a.id, 'play')) continue;
        if (a.stage !== undefined && !meta.stages.some((x) => x.id === a.stage)) errors.push(`${where} play "${a.id}": stage "${a.stage}" is not in stages`);
        playLabels.set(a.stage, sectionLabels(node));
        meta.play.push(a.stage ? { id: a.id, stage: a.stage } : { id: a.id });
        play.push({ id: a.id, html: input.renderBody(node.children ?? [], `${where} play "${a.id}"`, a.id) });
        continue;
      }
      if (node.type === 'containerDirective' && node.name === 'note') {
        const a: Record<string, string> = node.attributes ?? {};
        if (!ownId(a.id, 'note')) continue;
        const nw = `${where} note "${a.id}"`;
        if (!isShared(steps, a.for)) errors.push(`${nw}: for= "${a.for ?? ''}" is not a shared step (repeated phases take a pass suffix)`);
        else if (meta.notes.some((n) => n.step === a.for)) errors.push(`${nw}: step "${a.for}" already has a note from this build`);
        meta.notes.push({ id: a.id, step: a.for ?? '' });
        notes.push({ id: a.id, html: input.renderBody(node.children ?? [], nw, a.id, true) });
        continue;
      }
      if (node.type !== 'containerDirective' || node.name !== 'step') { errors.push(`${where}: a build file's body holds only ::::bracket, ::::loot, ::::play, ::::note and :::step blocks`); continue; }
      const a: Record<string, string> = node.attributes ?? {};
      const sid = a.id;
      const sw = `${where} step "${sid ?? '?'}"`;
      if (!sid || !sid.startsWith(`${id}-`) || !ID_RE.test(sid)) { errors.push(`${sw}: id must be "<build-id>-<kebab-slug>"`); continue; }
      if (steps[sid]) { errors.push(`${sw}: duplicate step id`); continue; }
      if (!a.after && !a.before) { errors.push(`${sw}: needs after= and/or before= (a step or phase id)`); continue; }
      const anchor = (x?: string) => x && !steps[x] && !phaseIds.has(x) ? errors.push(`${sw}: anchor "${x}" is not a step or phase (repeated phases take a pass suffix)`) : 0;
      anchor(a.after); anchor(a.before);
      const home = a.after ? (steps[a.after]?.phase ?? a.after) : (steps[a.before]?.phase ?? a.before);
      if (!phaseIds.has(home)) continue;
      blocks.push(input.compileStep(node, sid, home, sw));
      Object.assign(steps[sid], { build: id }, a.after ? { after: a.after } : {}, a.before ? { before: a.before } : {});
      meta.steps.push(sid);
    }
    // Stages follow their brackets' order.
    const stageAt = (x: string) => meta.stages.findIndex((st) => st.id === x);
    if (meta.brackets.some((b, i) => i > 0 && stageAt(b.stage) < stageAt(meta.brackets[i - 1].stage))) errors.push(`${where}: brackets must follow the order of stages`);
    checkPlay(meta, where, errors, stageAt);
    // A stage is explained by its own play block plus the every-stage one.
    for (const st of meta.stages) {
      const missing = missingSections([...(playLabels.get(undefined) ?? []), ...(playLabels.get(st.id) ?? [])], 'play');
      if (missing.length) warnings.push(`${where}: how to play stage "${st.id}" has no ${missing.join(', ')}`);
    }
    readGoals(input, fm, meta, where, ownId, phaseIds);
    readGear(input, fm, meta, where);
    meta.uses = readUses(input, fm, meta, equips, where);
    checkRoute(meta, phases, steps, where, errors);
    checkTieIns(meta, phases, steps, where, errors, warnings);
    metas.push(meta);
    compiled.push({ id, blocks, brackets, loot, play, notes });
  }
  return { metas, compiled };
}

/** picks: { choice: option } for per-character choices, { choice: { pass: option } } for per-pass ones. Flattened to "choice@pass". */
function readPicks(raw: unknown, where: string, errors: string[], chars: CharactersInput): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw === undefined) return out;
  if (!isObj(raw)) { errors.push(`${where}: picks must be a map of choice → option`); return out; }
  for (const [cid, v] of Object.entries(raw)) {
    const c = chars.choices.find((x) => x.id === cid);
    if (!c) { errors.push(`${where}: picks names unknown choice "${cid}"`); continue; }
    const option = (o: unknown, key: string) => {
      if (!c.options.some((x) => x.id === o)) errors.push(`${where}: picks ${key}: "${o}" is not an option of "${cid}"`);
      else out[key] = String(o);
    };
    if (c.per === 'character') {
      if (typeof v !== 'string') errors.push(`${where}: picks ${cid} is picked once per character; give one option`);
      else option(v, cid);
    } else if (!isObj(v)) errors.push(`${where}: picks ${cid} is picked per pass; give { <pass>: <option> }`);
    else for (const [ps, o] of Object.entries(v)) {
      if (!chars.passes.some((x) => x.id === ps)) errors.push(`${where}: picks ${cid} names unknown pass "${ps}"`);
      else option(o, `${cid}@${ps}`);
    }
  }
  return out;
}

/** The build's route must be playable: each phase after the step that opens it (or after its default predecessor),
 *  and each inserted step before its before= anchor. Loot blocks follow the route. */
function checkRoute(build: BuildMeta, phases: PhaseMeta[], steps: Record<string, StepMeta>, where: string, errors: string[]) {
  const routed = buildPhases(phases, steps, build);
  const at = new Map(routed.map((p, i) => [p.id, i]));
  routed.forEach((p, i) => {
    const d = phases.findIndex((x) => x.id === p.id);
    if (p.opensAfter) {
      const opener = steps[p.opensAfter]?.phase;
      if (opener && (at.get(opener) ?? -1) >= i) errors.push(`${where}: order puts "${p.id}" before "${opener}", where the step that opens it is`);
    } else if (d > 0 && (at.get(phases[d - 1].id) ?? -1) > i) {
      errors.push(`${where}: order puts "${p.id}" before "${phases[d - 1].id}"; give "${p.id}" an opensAfter if it can really come earlier`);
    }
  });
  // Loot blocks cover stretches of this build's route: each runs forwards and starts after the one before it ends.
  build.loot.forEach((l, i) => {
    const from = at.get(l.from), to = at.get(l.to), prevEnd = i > 0 ? at.get(build.loot[i - 1].to) : undefined;
    if (from === undefined || to === undefined) return;
    if (from > to) errors.push(`${where} loot "${l.id}": from= "${l.from}" comes after to= "${l.to}" in this build's route`);
    else if (prevEnd !== undefined && from <= prevEnd) errors.push(`${where} loot "${l.id}": overlaps or comes before "${build.loot[i - 1].id}"; loot blocks follow the route in order without overlapping`);
  });
  const flat = routed.flatMap((p) => [p.id, ...p.steps]);
  for (const id of build.steps) {
    const before = steps[id].before;
    if (before && steps[id].after && flat.indexOf(before) <= flat.indexOf(id)) errors.push(`${where} step "${id}": after= puts it later than before= "${before}"`);
  }
}

/** Play blocks: at most one for every stage (no stage=), first; then at most one per stage, in stage order. */
function checkPlay(build: BuildMeta, where: string, errors: string[], stageAt: (x: string) => number) {
  build.play.forEach((p, i) => {
    const prev = build.play[i - 1];
    if (!p.stage && i > 0) errors.push(`${where} play "${p.id}": a block for every stage (no stage=) comes first, and there's only one`);
    else if (p.stage && prev?.stage && stageAt(p.stage) <= stageAt(prev.stage)) {
      errors.push(`${where} play "${p.id}": ${p.stage === prev.stage ? `stage "${p.stage}" already has a play block` : 'play blocks must follow the order of stages'}`);
    }
  });
}

/** Longest run of phases a build may leave without a word before the validator warns. */
const MAX_QUIET_PHASES = 5;

/** The build must show up along the route (guide-authoring.md → Build tie-ins): every bracket has a checkpoint, in route
 *  order, and no long stretch passes without a note, checkpoint, item, goal or inserted step. */
function checkTieIns(build: BuildMeta, phases: PhaseMeta[], steps: Record<string, StepMeta>, where: string, errors: string[], warnings: string[]) {
  const routed = buildPhases(phases, steps, build);
  const flat = routed.flatMap((p) => [...p.steps, p.id]); // a phase anchor means its end
  let last = -1;
  for (const b of build.brackets) {
    if (!b.after) continue;
    const at = flat.indexOf(b.after);
    if (at < 0) continue;
    if (at < last) errors.push(`${where} bracket "${b.id}": after= "${b.after}" comes before the previous bracket's checkpoint on this build's route`);
    last = Math.max(last, at);
  }
  const unplaced = build.brackets.filter((b) => !b.after).length;
  if (unplaced) warnings.push(`${where}: ${unplaced} of ${build.brackets.length} brackets have no after=, so they don't show as checkpoints on the route`);
  const phaseOf = (id: string) => steps[id]?.phase ?? id;
  const busy = new Set([
    ...build.brackets.flatMap((b) => b.after ?? []), ...build.notes.map((n) => n.step), ...build.uses.map((u) => u.step),
    ...build.goals.flatMap((x) => x.by ?? []), ...build.steps, ...build.skip.map((x) => x.step),
  ].map(phaseOf));
  const quiet: string[] = [];
  let run: PhaseMeta[] = [];
  const close = () => { if (run.length > MAX_QUIET_PHASES) quiet.push(`${run[0].id} to ${run[run.length - 1].id}`); run = []; };
  for (const p of routed) if (busy.has(p.id)) close(); else run.push(p);
  close();
  if (quiet.length) warnings.push(`${where}: the route says nothing about this build for more than ${MAX_QUIET_PHASES} phases in a row: ${quiet.join('; ')}`);
}

/** Shared steps that give the build something: the gear plan's via links, then the loot blocks' item links.
 *  A loot link naming one piece of a gear tier narrows that tier to the piece. */
function readUses(input: BuildsInput, fm: Record<string, unknown>, meta: BuildMeta, equips: { step: string; label: string }[], where: string): BuildUse[] {
  const { steps } = input;
  const out: BuildUse[] = [];
  // Two tiers of one slot from the same step ("Staff", then "Staff, +3 or more") read as one line: the fuller one.
  const add = (u: BuildUse) => {
    const same = out.find((x) => x.step === u.step && x.slot === u.slot && (x.item.startsWith(u.item) || u.item.startsWith(x.item)));
    if (!same) out.push(u);
    else if (u.item.length > same.item.length) same.item = u.item;
  };
  const left = new Set(equips.filter((e) => isShared(steps, e.step)));
  (Array.isArray(fm.gear) ? fm.gear as any[] : []).forEach((g, gi) => (Array.isArray(g?.tiers) ? g.tiers as any[] : []).forEach((t, ti) => {
    const tier = meta.gear[gi]?.tiers[ti];
    if (!tier) return;
    for (const [, step] of String(t?.via ?? '').matchAll(/\bstep:([a-z0-9@-]+)/g)) {
      if (!isShared(steps, step)) continue;
      const named = [...left].filter((e) => e.step === step && tier.item.includes(e.label));
      for (const e of named) { left.delete(e); add({ step, item: input.render(e.label, where, `${meta.id}-use`), slot: String(g.slot) }); }
      if (!named.length) add({ step, item: tier.item, slot: String(g.slot) });
    }
  }));
  for (const e of left) add({ step: e.step, item: input.render(e.label, where, `${meta.id}-use`) });
  return out;
}

type OwnId = (x: unknown, what: string) => boolean;
const list = (v: unknown, what: string, where: string, errors: string[]): any[] => {
  if (v === undefined) return [];
  if (!Array.isArray(v)) { errors.push(`${where}: ${what} must be a list`); return []; }
  return v;
};

function readStages({ errors }: BuildsInput, fm: Record<string, unknown>, meta: BuildMeta, where: string) {
  for (const x of list(fm.stages, 'stages', where, errors)) {
    // Stage ids are short (levelling, final): they're only used inside the build, so no prefix.
    if (!x?.id || !ID_RE.test(x.id) || meta.stages.some((st) => st.id === x.id)) { errors.push(`${where}: stage id "${x?.id}" must be kebab-case and unique`); continue; }
    if (!x.title || !x.from) errors.push(`${where}: stage "${x.id}" needs title and from`);
    meta.stages.push({ id: x.id, title: String(x.title ?? x.id), from: String(x.from ?? '') });
  }
}

function readGoals(input: BuildsInput, fm: Record<string, unknown>, meta: BuildMeta, where: string, ownId: OwnId, phaseIds: Set<string>) {
  const { errors, steps } = input;
  for (const x of list(fm.goals, 'goals', where, errors)) {
    if (!ownId(x?.id, 'goal')) continue;
    const gw = `${where} goal "${x.id}"`;
    if (!GOAL_KINDS.includes(x.kind)) errors.push(`${gw}: kind must be one of ${GOAL_KINDS.join(', ')}`);
    if (!x.target) errors.push(`${gw}: needs target`);
    if (x.by !== undefined && !steps[x.by] && !phaseIds.has(x.by)) errors.push(`${gw}: by "${x.by}" is not a step or phase (repeated phases take a pass suffix)`);
    const goalSteps = list(x.steps, 'steps', gw, errors).map(String);
    for (const st of goalSteps) if (!meta.steps.includes(st)) errors.push(`${gw}: steps "${st}" is not a step of this build`);
    const goal: BuildGoal = {
      id: x.id, kind: x.kind, target: input.render(String(x.target ?? ''), gw, x.id),
      by: x.by, unlocks: x.unlocks ? input.render(String(x.unlocks), gw, `${x.id}-unlocks`) : undefined,
      steps: goalSteps.length ? goalSteps : undefined,
    };
    meta.goals.push(Object.fromEntries(Object.entries(goal).filter(([, v]) => v !== undefined)) as unknown as BuildGoal);
  }
  for (const st of meta.stages) {
    const goal = /^goal:(.+)$/.exec(st.from)?.[1];
    if (goal && !meta.goals.some((x) => x.id === goal)) errors.push(`${where}: stage "${st.id}" starts at unknown goal "${goal}"`);
  }
}

/** Gear text: Markdown, or a bare "db:"/"step:"/"hb:" reference that becomes a link named after its target. */
function gearText(input: BuildsInput, v: unknown, where: string, prefix: string): string | undefined {
  if (v === undefined || v === '') return undefined;
  const text = String(v);
  if (!/^(db|step|hb):\S+$/.test(text)) return input.render(text, where, prefix);
  const label = input.refLabel(text);
  if (!label) { input.errors.push(`${where}: "${text}" doesn't name anything`); return text; }
  return input.render(`[${label}](${text})`, where, prefix);
}

function readGear(input: BuildsInput, fm: Record<string, unknown>, meta: BuildMeta, where: string) {
  const { errors } = input;
  for (const x of list(fm.gear, 'gear', where, errors)) {
    if (!x?.slot) { errors.push(`${where}: each gear entry needs a slot`); continue; }
    const sw = `${where} gear "${x.slot}"`;
    const tiers = list(x.tiers, 'tiers', sw, errors).map((t: any, i: number) => {
      if (!meta.stages.some((st) => st.id === t?.stage)) errors.push(`${sw}: tier stage "${t?.stage}" is not in stages`);
      if (!t?.item) errors.push(`${sw}: each tier needs an item`);
      const prefix = `${meta.id}-gear-${x.slot}-${i}`;
      return Object.fromEntries(Object.entries({
        stage: String(t?.stage ?? ''), item: gearText(input, t?.item, sw, prefix) ?? '',
        via: gearText(input, t?.via, sw, `${prefix}-via`), fallback: gearText(input, t?.fallback, sw, `${prefix}-fb`),
      }).filter(([, v]) => v !== undefined)) as BuildMeta['gear'][number]['tiers'][number];
    });
    if (!tiers.length) errors.push(`${sw}: needs at least one tier`);
    meta.gear.push({ slot: String(x.slot), tiers });
  }
}

export interface KeepInput {
  dir: string;
  P: (file: string) => string;
  errors: string[];
  hasCharacters: boolean;
  steps: Record<string, StepMeta>;
  phaseIds: Set<string>;
  render: BuildsInput['render'];
  /** Records a when= for the pack-wide condition checks; returns it, or undefined when empty. */
  checkWhen: (when: unknown, where: string) => string | undefined;
  /** Hard rule 15: text that names a mod must sit under that mod's when. */
  mentions: (text: string | undefined, whens: string[], where: string) => void;
}

const KEEP_KEYS = new Set(['id', 'item', 'why', 'where', 'source', 'group', 'when']);

/** keep.json (content-schema.md → Keep list): items worth stashing for future builds, in route order. */
export function readKeep({ dir, P, errors, hasCharacters, steps, phaseIds, render, checkWhen, mentions }: KeepInput): KeepItem[] | undefined {
  const file = path.join(dir, 'keep.json');
  if (!fs.existsSync(file)) return undefined;
  const where = P('keep.json');
  if (!hasCharacters) { errors.push(`${where}: a keep list needs game.json characters`); return undefined; }
  let raw: unknown;
  try { raw = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { errors.push(`${where}: ${(e as Error).message}`); return undefined; }
  const items = isObj(raw) && Array.isArray(raw.items) ? raw.items : undefined;
  if (!items) { errors.push(`${where}: must be { "items": [ … ] }`); return undefined; }
  const out: KeepItem[] = [];
  for (const x of items) {
    const kw = `${where} "${x?.id}"`;
    if (typeof x?.id !== 'string' || !/^keep-/.test(x.id) || !ID_RE.test(x.id) || out.some((k) => k.id === x.id)) { errors.push(`${kw}: id must be "keep-<kebab-slug>" and unique`); continue; }
    for (const k of Object.keys(x)) if (!KEEP_KEYS.has(k)) errors.push(`${kw}: unknown key "${k}"`);
    if (!x.item || !x.why) errors.push(`${kw}: needs item and why`);
    if (!steps[x.where] && !phaseIds.has(x.where)) errors.push(`${kw}: where "${x.where}" is not a step or phase (repeated phases take a pass suffix)`);
    const when = checkWhen(x.when, kw);
    const whens = when ? [when] : [];
    for (const k of ['item', 'why', 'source', 'group']) mentions(x[k], whens, `${kw} ${k}`);
    out.push(Object.fromEntries(Object.entries({
      id: x.id, item: render(String(x.item ?? ''), kw, `${x.id}-item`), why: render(String(x.why ?? ''), kw, `${x.id}-why`),
      where: String(x.where ?? ''), source: x.source ? render(String(x.source), kw, `${x.id}-source`) : undefined,
      group: x.group ? String(x.group) : undefined, when,
    }).filter(([, v]) => v !== undefined)) as unknown as KeepItem);
  }
  return out;
}
