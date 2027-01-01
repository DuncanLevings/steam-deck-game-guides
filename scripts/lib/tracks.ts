// Reads tracks/ (content-schema.md → Tracks): goals beside the story path, the recommended power order and the
// "What now?" suggestions. Tracks point at steps that stay in their phase files. Packs without `tracks` skip this.
import fs from 'node:fs';
import path from 'node:path';
import { orderedTrackSteps } from '../../app/src/lib/tracks.ts';
import type { BuildMeta, NowLine, PhaseMeta, PowerLine, StepMeta, TrackMeta, TracksConfig } from '../../app/src/content-types.ts';

const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

interface TracksInput {
  /** game.json `tracks`. */
  raw: unknown;
  dir: string;
  P: (f: string) => string;
  errors: string[];
  phases: PhaseMeta[];
  steps: Record<string, StepMeta>;
  builds: BuildMeta[];
  read: (file: string) => { fm: Record<string, unknown>; body: string };
  renderInline: (md: string, where: string, prefix: string) => string;
  renderBody: (md: string, where: string, prefix: string) => string;
}

const asList = (v: unknown): any[] => (Array.isArray(v) ? v : []);

export function compileTracks(input: TracksInput): TracksConfig | undefined {
  const { raw, dir, P, errors, phases, steps } = input;
  const folder = path.join(dir, 'tracks');
  const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
  if (raw === undefined) {
    if (files.length) errors.push(`${P('tracks/')}: files exist but game.json has no "tracks"`);
    return undefined;
  }
  const g = P('game.json');
  const cfg = raw as { order?: unknown; power?: unknown; now?: unknown };
  const order = asList(cfg.order).map(String);
  if (!order.length) errors.push(`${g}: tracks.order must list at least one track`);
  if (new Set(order).size !== order.length) errors.push(`${g}: tracks.order lists a track twice`);
  const named = [...order, ...[cfg.power, cfg.now].filter((x) => x !== undefined).map(String)];
  for (const id of named) if (!files.includes(id)) errors.push(`${P(`tracks/${id}.md`)}: listed in game.json tracks but file missing`);
  for (const f of files) if (!named.includes(f)) errors.push(`${P(`tracks/${f}.md`)}: file exists but not listed in game.json tracks`);
  const open = (id: string) => input.read(path.join(folder, `${id}.md`));

  const home = new Map<string, string>();
  const list: TrackMeta[] = [];
  for (const id of order.filter((x) => files.includes(x))) {
    const where = P(`tracks/${id}.md`);
    const { fm, body } = open(id);
    if (fm.id !== id || !ID_RE.test(id)) errors.push(`${where}: frontmatter id "${fm.id}" must equal "${id}" (kebab-case)`);
    for (const k of ['title', 'spoilerTitle', 'opensAfter']) if (!fm[k]) errors.push(`${where}: frontmatter ${k} required`);
    const ids: string[] = [];
    for (const ref of asList(fm.steps).map(String)) {
      const phase = ref.endsWith('/*') ? phases.find((p) => p.id === ref.slice(0, -2)) : undefined;
      const found = phase ? phase.steps : steps[ref] && !steps[ref].build ? [ref] : [];
      if (!found.length) errors.push(`${where}: steps: "${ref}" is not a shared step or "<phase-id>/*"`);
      for (const s of found) {
        if (home.has(s)) errors.push(`${where}: step "${s}" is already in track "${home.get(s)}"`);
        else { home.set(s, id); ids.push(s); }
      }
    }
    if (!ids.length) errors.push(`${where}: steps must list at least one step`);
    list.push({
      id, title: String(fm.title ?? id), spoilerTitle: String(fm.spoilerTitle ?? id),
      opensAfter: String(fm.opensAfter ?? ''), opens: String(fm.opens ?? ''),
      ...(fm.enoughAt ? { enoughAt: String(fm.enoughAt) } : {}), ...(fm.enough ? { enough: input.renderInline(String(fm.enough), where, `track-${id}-enough`) } : {}),
      introHtml: input.renderBody(body, where, `track-${id}`), steps: ids,
    });
  }
  for (const t of list) {
    const where = P(`tracks/${t.id}.md`);
    if (!t.opens) errors.push(`${where}: frontmatter opens required (a spoiler-safe "Opens with …" text)`);
    if (!steps[t.opensAfter]) errors.push(`${where}: opensAfter "${t.opensAfter}" is not a step`);
    else if (home.has(t.opensAfter)) errors.push(`${where}: opensAfter "${t.opensAfter}" must be on the story path, not in track "${home.get(t.opensAfter)}"`);
    if (t.enoughAt && home.get(t.enoughAt) !== t.id) errors.push(`${where}: enoughAt "${t.enoughAt}" is not a step of this track`);
    const flat = orderedTrackSteps({ phases, steps }, t, (id) => home.get(id));
    flat.forEach((id, i) => {
      for (const r of steps[id].requires ?? []) if (flat.indexOf(r) > i) errors.push(`${where}: "${id}" requires "${r}", which comes later in this track`);
    });
  }

  const checkSteps = (ids: unknown, where: string) => {
    const out = asList(ids).map(String);
    for (const s of out) if (!steps[s]) errors.push(`${where}: unknown step "${s}"`);
    return out.filter((s) => steps[s]);
  };
  const config: TracksConfig = { list, power: [], now: [] };
  if (cfg.power !== undefined && files.includes(String(cfg.power))) {
    const where = P(`tracks/${cfg.power}.md`);
    const { fm, body } = open(String(cfg.power));
    const seen = new Set<string>();
    config.powerIntro = input.renderBody(body, where, 'power');
    for (const st of asList(fm.stages)) {
      if (!st?.title) errors.push(`${where}: every stage needs a title`);
      const lines = asList(st?.lines).map((l): PowerLine => {
        const w = `${where} line "${l?.id}"`;
        if (!l?.id || !ID_RE.test(l.id) || seen.has(l.id)) errors.push(`${w}: id must be kebab-case and unique`);
        seen.add(l?.id);
        for (const k of ['title', 'why', 'until']) if (!l?.[k]) errors.push(`${w}: ${k} required`);
        const own = checkSteps(l?.steps, w);
        if (!own.length) errors.push(`${w}: steps must list what ticks it`);
        const html = (k: string) => input.renderInline(String(l?.[k] ?? ''), w, `power-${l?.id}-${k}`);
        return { id: String(l?.id), title: html('title'), why: html('why'), until: html('until'), steps: own };
      });
      if (!lines.length) errors.push(`${where}: stage "${st?.title}" has no lines`);
      config.power.push({ title: String(st?.title ?? ''), lines });
    }
    checkBuildPower(input.builds, seen, P, errors);
  } else checkBuildPower(input.builds, new Set(), P, errors);

  if (cfg.now !== undefined && files.includes(String(cfg.now))) {
    const where = P(`tracks/${cfg.now}.md`);
    const { fm, body } = open(String(cfg.now));
    config.nowNotes = input.renderBody(body, where, 'now');
    asList(fm.sessions).forEach((s, si) => {
      if (!s?.title) errors.push(`${where}: every session needs a title`);
      const lines = asList(s?.lines).map((l, li): NowLine => {
        const w = `${where} "${s?.title}" line ${li + 1}`;
        if (l?.use !== undefined) {
          if (l.use !== 'power' && l.use !== 'story') errors.push(`${w}: use must be power or story`);
          return { use: l.use };
        }
        for (const k of ['title', 'text', 'opens']) if (!l?.[k]) errors.push(`${w}: ${k} required (or use: power / story)`);
        for (const k of ['opens', 'until', 'step']) if (l?.[k] && !steps[l[k]]) errors.push(`${w}: ${k} "${l[k]}" is not a step`);
        const html = (k: string) => input.renderInline(String(l?.[k] ?? ''), w, `now-${si}-${li}-${k}`);
        return { title: html('title'), text: html('text'), opens: String(l?.opens ?? ''), ...(l?.until ? { until: String(l.until) } : {}), ...(l?.step ? { step: String(l.step) } : {}) };
      });
      if (!lines.length) errors.push(`${where}: session "${s?.title}" has no lines`);
      config.now.push({ title: String(s?.title ?? ''), lines });
    });
    if (!config.now.length) errors.push(`${where}: sessions must list at least one session length`);
  }
  return config;
}

/** A build may drop or move lines of the power order; both must name real lines. */
function checkBuildPower(builds: BuildMeta[], lines: Set<string>, P: (f: string) => string, errors: string[]) {
  for (const b of builds) for (const id of [...(b.power?.drop ?? []), ...Object.entries(b.power?.before ?? {}).flat()]) {
    if (!lines.has(id)) errors.push(`${P(`builds/${b.id}.md`)}: power names unknown power-order line "${id}"`);
  }
}
