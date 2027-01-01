// Regression checks for completion accounting, mod visibility and spoiler-safe task review.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { GameManifest, StepMeta } from '../app/src/content-types.ts';
import type { GameProgress } from '../app/src/lib/store.ts';
import { coverageStatus, coverageStats, gameStats, progressTasks, filterProgressTasks, phaseOpen, gateOpen, maxReachedIndex, nextInTrack, nextStep, resumeStep, trackOpen, trackSteps } from '../app/src/lib/content.ts';
import { evalWhen, parseWhen, specializePass, whenToString } from '../app/src/lib/when.ts';
import { buildPhases, orderPhases } from '../app/src/lib/build-route.ts';
import { accountDone, characterTerms, emptyProgress, newCharacter } from '../app/src/lib/store.ts';
import { routeFor } from '../app/src/lib/route.ts';
import { catchUp, currentBracket, goalOverdue, keepItems, lootByPlace, playByStage } from '../app/src/lib/build-plan.ts';
import { nextUpgrade, trackView } from '../app/src/lib/track-plan.ts';
import type { BuildMeta } from '../app/src/content-types.ts';

const emptyBuild: BuildMeta = { id: 'b', title: 'B', sources: [], order: [], picks: {}, skip: [], steps: [], stages: [], brackets: [], goals: [], gear: [], loot: [], play: [] };
const done = { status: 'done' as const, at: '' };

function fixture() {
  const steps: StepMeta[] = [
    { id: 'start', phase: 'p0', title: 'Start', kind: 'story', priority: 'required', missable: 'Before leaving' },
    { id: 'mod', phase: 'p0', title: 'Mod', kind: 'unlock', priority: 'optional', when: 'mod:extra' },
    { id: 'old', phase: 'p0', title: 'Old', kind: 'info', priority: 'optional', deprecated: 'Replaced' },
    { id: 'next', phase: 'p1', title: 'Next', kind: 'story', priority: 'required' },
    { id: 'future', phase: 'p2', title: 'Future secret', kind: 'boss', priority: 'required' },
    { id: 'hidden', phase: 'p3', title: 'Hidden phase', kind: 'unlock', priority: 'optional' },
  ];
  const m: GameManifest = {
    schemaVersion: 1, id: 'test', title: 'Test', series: 'test', platform: 'pc', edition: 'test', status: 'in-progress', writtenThrough: 'p3', goal: 'full-100', theme: { family: 'default' }, mods: [], glossary: {}, databases: [], handbook: [], media: [], builtAt: '',
    phases: ['p0', 'p1', 'p2', 'p3'].map((id) => ({ id, title: id, spoilerTitle: id, steps: steps.filter((s) => s.phase === id).map((s) => s.id), ...(id === 'p3' ? { when: 'mod:extra' } : {}) })),
    steps: Object.fromEntries(steps.map((s) => [s.id, s])),
    coverage: { achievements: [{ id: 'goal', name: 'Goal', steps: ['start', 'mod', 'old'] }], collectibles: [] },
  };
  const prog: GameProgress = { progressSchemaVersion: 1, gameId: 'test', activeMods: [], modsChosen: true, steps: {}, revealedSpoilers: [], reachedPhases: [], pinned: [], lastRoute: '', notes: '', kept: {}, options: [], picks: {}, goals: {}, accountSteps: {}, terms: [] };
  return { m, prog, item: m.coverage.achievements[0] };
}

test('skipping handles the route but never earns completion or a goal', () => {
  const { m, prog, item } = fixture();
  prog.steps.start = { status: 'skipped', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'skipped');
  assert.equal(coverageStats(m, prog).achievements.got, 0);
  assert.equal(gameStats(m, prog).done, 0);
  assert.equal(gameStats(m, prog).skipped, 1);
});

test('saved-for-later goals stay deferred and unfinished', () => {
  const { m, prog, item } = fixture();
  prog.steps.start = { status: 'later', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'later');
  assert.equal(filterProgressTasks(progressTasks(m, prog), prog, 'unfinished').some((s) => s.id === 'start'), true);
});

test('completion considers applicable tasks and changes with active mods', () => {
  const { m, prog, item } = fixture();
  prog.steps.start = { status: 'done', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'done');
  assert.equal(coverageStats(m, prog).achievements.got, 1);
  prog.activeMods = prog.terms = ['extra'];
  assert.equal(coverageStatus(m, prog, item), 'unfinished');
  prog.steps.mod = { status: 'done', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'done');
});

test('unmapped or entirely hidden goals cannot be earned vacuously', () => {
  const { m, prog } = fixture();
  assert.equal(coverageStatus(m, prog, { id: 'unmapped', name: 'Unmapped' }), 'unfinished');
  assert.equal(coverageStatus(m, prog, { id: 'hidden', name: 'Hidden', steps: ['mod', 'old'] }), 'unfinished');
});

test('task review hides future phases, deprecated steps and inactive mods', () => {
  const { m, prog } = fixture();
  assert.deepEqual(progressTasks(m, prog).map((s) => s.id), ['start', 'next']);
  prog.reachedPhases = ['p2'];
  assert.deepEqual(progressTasks(m, prog).map((s) => s.id), ['start', 'next', 'future']);
});

test('skipped missables remain actionable, completed missables leave attention', () => {
  const { m, prog } = fixture();
  prog.steps.start = { status: 'skipped', at: '' };
  assert.deepEqual(filterProgressTasks(progressTasks(m, prog), prog, 'missables').map((s) => s.id), ['start']);
  prog.steps.start = { status: 'done', at: '' };
  assert.equal(filterProgressTasks(progressTasks(m, prog), prog, 'attention').length, 0);
  assert.deepEqual(filterProgressTasks(progressTasks(m, prog), prog, 'completed').map((s) => s.id), ['start']);
});

test('opensAfter opens a later phase early once its step is settled', () => {
  const { m, prog } = fixture();
  m.phases[3] = { ...m.phases[3], opensAfter: 'start' };
  assert.equal(phaseOpen(m, prog, 'p2'), false);
  assert.equal(phaseOpen(m, prog, 'p3'), false);
  prog.steps.start = { status: 'done', at: '' };
  assert.equal(phaseOpen(m, prog, 'p2'), false, 'ordinary phases still wait their turn');
  assert.equal(phaseOpen(m, prog, 'p3'), true);
});

test('pass: terms resolve per pass and leave the mod part', () => {
  const spec = (w: string, pass: string) => { const r = specializePass(parseWhen(w), pass); return typeof r === 'boolean' ? r : whenToString(r); };
  assert.equal(spec('pass:hard', 'hard'), true);
  assert.equal(spec('pass:hard', 'normal'), false);
  assert.equal(spec('!pass:hard', 'normal'), true);
  assert.equal(spec('pass:hard & mod:x', 'hard'), 'mod:x');
  assert.equal(spec('pass:hard & mod:x', 'normal'), false);
  assert.equal(spec('pass:hard | mod:x', 'normal'), 'mod:x');
  assert.equal(spec('!(pass:hard & vanilla)', 'hard'), '!vanilla');
});

test('per-pass picks get the pass; character terms evaluate', () => {
  const spec = (w: string) => { const r = specializePass(parseWhen(w), 'hard', new Set(['left'])); return typeof r === 'boolean' ? r : whenToString(r); };
  assert.equal(spec('pick:left'), 'pick:left@hard');
  assert.equal(spec('pick:smith'), 'pick:smith');
  const terms = characterTerms(['extra'], { build: 'b', options: ['fast'], picks: { 'path@hard': 'left', patron: 'smith' } });
  assert.deepEqual(terms, ['extra', 'build:b', 'opt:fast', 'pick:left@hard', 'pick:smith']);
  assert.equal(evalWhen('mod:extra & build:b & opt:fast', terms), true);
  assert.equal(evalWhen('pick:left@hard & pick:smith', terms), true);
  assert.equal(evalWhen('pick:left@normal', terms), false);
  assert.equal(evalWhen('vanilla', terms), false);
  assert.equal(evalWhen('vanilla', ['build:b']), true, 'character terms are not mods');
});

test('a build moves phases as one run and inserts its steps at their anchors', () => {
  const { m } = fixture();
  assert.deepEqual(orderPhases(m.phases, ['p0', 'p2', 'p1']).map((p) => p.id), ['p0', 'p2', 'p1', 'p3']);
  assert.deepEqual(orderPhases(m.phases, ['p3', 'p1']).map((p) => p.id), ['p0', 'p3', 'p1', 'p2']);
  const add = (id: string, at: { after?: string; before?: string }, phase: string) => { m.steps[id] = { id, phase, title: id, kind: 'grind', priority: 'optional', build: 'b', ...at }; };
  add('b-1', { after: 'start' }, 'p0');
  add('b-2', { after: 'start' }, 'p0');
  add('b-3', { before: 'next' }, 'p1');
  add('b-4', { before: 'p2' }, 'p2');
  add('b-5', { after: 'p2' }, 'p2');
  const build: BuildMeta = { ...emptyBuild, steps: ['b-1', 'b-2', 'b-3', 'b-4', 'b-5'] };
  const routed = buildPhases(m.phases, m.steps, build);
  assert.deepEqual(routed[0].steps, ['start', 'b-1', 'b-2', 'mod', 'old'], 'several steps on one anchor keep file order');
  assert.deepEqual(routed[1].steps, ['b-3', 'next']);
  assert.deepEqual(routed[2].steps, ['b-4', 'future', 'b-5']);
  assert.equal(m.phases[0].steps.length, 3, 'the shared manifest is untouched');
});

test('routeFor applies the build and lets the player override its picks', () => {
  const { m, prog } = fixture();
  m.steps['b-1'] = { id: 'b-1', phase: 'p1', title: 'B', kind: 'prep', priority: 'optional', build: 'b', before: 'next' };
  m.characters = { builds: [{ ...emptyBuild, order: ['p2', 'p1'], picks: { patron: 'smith' }, steps: ['b-1'] }] };
  const plain = routeFor(m, prog);
  assert.equal(plain.m, m, 'no build: the shared route');
  const withBuild = { ...prog, build: 'b', terms: ['build:b'] };
  const r = routeFor(m, withBuild);
  assert.deepEqual(r.m.phases.map((p) => p.id), ['p0', 'p2', 'p1', 'p3']);
  assert.deepEqual(r.m.phases[2].steps, ['b-1', 'next']);
  assert.ok(r.prog.terms.includes('pick:smith'), "the build's pick applies until the player picks");
  assert.equal(routeFor(r.m, withBuild).m, r.m, 'routing a routed manifest changes nothing');
  const own = routeFor(m, { ...withBuild, picks: { patron: 'mage' } });
  assert.ok(own.prog.terms.includes('pick:mage') && !own.prog.terms.includes('pick:smith'));
});

test('the current bracket waits for a stage that starts at a goal', () => {
  const { prog } = fixture();
  const build: BuildMeta = {
    ...emptyBuild,
    stages: [{ id: 'lv', title: 'Levelling', from: 'level 1' }, { id: 'end', title: 'Final', from: 'goal:g' }],
    brackets: [{ id: 'b-1', stage: 'lv', levels: '1–10' }, { id: 'b-2', stage: 'end', levels: '50+' }],
    goals: [{ id: 'g', kind: 'item', target: 'Sword' }],
  };
  assert.equal(currentBracket(build, prog)?.id, 'b-1');
  prog.steps['b-1'] = done;
  assert.equal(currentBracket(build, prog), undefined, 'the final stage has not started');
  prog.goals.g = done;
  assert.equal(currentBracket(build, prog)?.id, 'b-2');
});

test('a goal is overdue once the route passes its point; catch-up lists build steps left behind', () => {
  const { m, prog } = fixture();
  m.steps['b-1'] = { id: 'b-1', phase: 'p0', title: 'B', kind: 'prep', priority: 'optional', build: 'b', after: 'start' };
  m.phases[0] = { ...m.phases[0], steps: ['start', 'b-1', 'mod', 'old'] };
  const goal = { id: 'g', kind: 'rep' as const, target: 'Friendly', by: 'p0' };
  const build = { ...emptyBuild, steps: ['b-1'], goals: [goal] };
  assert.equal(goalOverdue(m, prog, goal), false);
  assert.deepEqual(catchUp(m, prog, build), []);
  prog.steps.next = done; // the player is past phase p0
  assert.equal(goalOverdue(m, prog, goal), true);
  assert.deepEqual(catchUp(m, prog, build).map((s) => s.id), ['b-1']);
  prog.goals.g = done;
  assert.equal(goalOverdue(m, prog, goal), false);
});

test('account-scope goals count any character, including removed ones; character goals count the active one', () => {
  const { m, prog } = fixture();
  const shared = { id: 'boss-all', name: 'Boss', scope: 'account' as const, steps: ['next'] };
  const own = { id: 'boss-me', name: 'Boss (me)', steps: ['next'] };
  m.characters = {};
  m.coverage.achievements = [shared, own];
  const game = emptyProgress('test');
  game.characters.alt = { ...newCharacter('alt', 'Alt', ''), steps: { next: { status: 'done', at: '2026-01-02' } } };
  game.account.steps = { future: { status: 'done', at: '2026-01-01' } };
  prog.accountSteps = accountDone(game);
  assert.deepEqual(Object.keys(prog.accountSteps).sort(), ['future', 'next']);
  assert.equal(coverageStatus(m, prog, shared), 'done', 'another character earned it');
  assert.equal(coverageStatus(m, prog, own), 'unfinished', 'per character');
  const stats = coverageStats(m, prog);
  assert.deepEqual([stats.account, stats.character], [{ total: 1, got: 1 }, { total: 1, got: 0 }]);
});

test('the loot watch shows the block covering the next step, with the rest before or after it', () => {
  const { m, prog } = fixture();
  const build = { ...emptyBuild, loot: [{ id: 'b-loot-1', from: 'p0', to: 'p0' }, { id: 'b-loot-2', from: 'p1', to: 'p2' }] };
  const ids = (x: ReturnType<typeof lootByPlace>) => [x.earlier.map((l) => l.id), x.current?.id, x.later.map((l) => l.id)];
  assert.deepEqual(ids(lootByPlace(m, prog, build)), [[], 'b-loot-1', ['b-loot-2']]);
  prog.steps.start = done;
  assert.deepEqual(ids(lootByPlace(m, prog, build)), [['b-loot-1'], 'b-loot-2', []]);
  prog.steps.next = done;
  prog.steps.future = done;
  assert.deepEqual(ids(lootByPlace(m, prog, build)), [['b-loot-1', 'b-loot-2'], undefined, []], 'every step handled: all behind');
});

test('how to play opens the current stage\'s block, or the block for every stage when no stage has one', () => {
  const { prog } = fixture();
  const build: BuildMeta = {
    ...emptyBuild,
    stages: [{ id: 'lv', title: 'Levelling', from: 'level 1' }, { id: 'fin', title: 'Final', from: 'goal:b-goal' }],
    brackets: [{ id: 'b-l-1', stage: 'lv', levels: '1–10' }, { id: 'b-f-1', stage: 'fin', levels: '100' }],
    goals: [{ id: 'b-goal', kind: 'item', target: 'Set' }],
    play: [{ id: 'b-play' }, { id: 'b-play-lv', stage: 'lv' }, { id: 'b-play-fin', stage: 'fin' }],
  };
  const rows = () => playByStage(build, prog).map((r) => [r.play.id, r.open, r.when]);
  assert.deepEqual(rows(), [['b-play', false, undefined], ['b-play-lv', true, 'Now'], ['b-play-fin', false, 'Later']]);
  prog.steps['b-l-1'] = done;
  prog.goals['b-goal'] = done;
  assert.deepEqual(rows(), [['b-play', false, undefined], ['b-play-fin', true, 'Now'], ['b-play-lv', false, 'Earlier']], 'final stage started');
  build.play = [{ id: 'b-play' }, { id: 'b-play-lv', stage: 'lv' }];
  assert.deepEqual(rows(), [['b-play', true, undefined], ['b-play-lv', false, 'Earlier']], 'no block for the current stage');
});

test('the keep list shows items from the player\'s place on, for the active mods', () => {
  const { m, prog } = fixture();
  const item = (id: string, where: string, when?: string) => ({ id, item: id, why: '', where, ...(when ? { when } : {}) });
  m.keep = [item('keep-a', 'start'), item('keep-b', 'p1'), item('keep-c', 'future'), item('keep-d', 'p2', 'mod:extra')];
  assert.deepEqual(keepItems(m, prog, true).map((k) => k.id), ['keep-a', 'keep-b', 'keep-c']);
  prog.steps.start = done;
  assert.deepEqual(keepItems(m, prog, true).map((k) => k.id), ['keep-b', 'keep-c'], 'items behind the next step drop out');
  assert.deepEqual(keepItems(m, prog, false).map((k) => k.id), ['keep-a', 'keep-b', 'keep-c'], 'show all keeps them');
  assert.ok(keepItems(m, { ...prog, terms: ['extra'] }, true).some((k) => k.id === 'keep-d'));
});

// ---- tracks: goals beside the story path
function trackFixture() {
  const step = (id: string, phase: string, more: Partial<StepMeta> = {}): StepMeta => ({ id, phase, title: id, kind: 'story', priority: 'required', ...more });
  const steps = [
    step('s0', 'p0'), step('s1', 'p1'), step('g1', 'p1'), step('s2', 'p2'), step('s3', 'p3'),
    step('g2', 'late'), step('g3', 'late'), step('x1', 'later'), step('bs', 'late', { build: 'b', after: 'late' }),
  ];
  const { m, prog } = fixture();
  const phase = (id: string, more = {}) => ({ id, title: id, spoilerTitle: id, steps: steps.filter((s) => s.phase === id).map((s) => s.id), ...more });
  const track = (id: string, opensAfter: string, ids: string[], more = {}) => ({ id, title: id, spoilerTitle: id, opensAfter, opens: id, introHtml: '', steps: ids, ...more });
  const game: GameManifest = {
    ...m, phases: [phase('p0'), phase('p1'), phase('p2'), phase('late'), phase('later', { opensAfter: 's2' }), phase('p3')],
    steps: Object.fromEntries(steps.map((s) => [s.id, s])),
    coverage: { achievements: [], collectibles: [] },
    tracks: {
      list: [track('mods', 's0', ['g1', 'g2', 'g3'], { enoughAt: 'g2' }), track('end', 's1', ['x1'])],
      power: [{ title: 'A', lines: [{ id: 'l1', title: '1', why: '', until: '', steps: ['g2'] }, { id: 'l2', title: '2', why: '', until: '', steps: ['s0', 's1'] }] }],
      now: [],
    },
  };
  return { m: game, prog: { ...prog, tracks: {} } as GameProgress };
}
const ids = (list: StepMeta[]) => list.map((s) => s.id);

test('ticking a goal step never opens the story', () => {
  const { m, prog } = trackFixture();
  prog.steps = { s0: done, g2: done, g3: done };
  assert.equal(maxReachedIndex(m, prog), 0);
  assert.equal(phaseOpen(m, prog, 'p1'), true);
  assert.equal(phaseOpen(m, prog, 'p2'), false);
  assert.equal(gateOpen(m, prog, 'p3'), false);
  assert.equal(gateOpen(m, prog, 'late'), true, 'a phase of goal steps follows its goal');
  assert.deepEqual(ids(progressTasks(m, prog)), ['s0', 's1', 'g2', 'g3', 'bs']);
});

test('the next story phase skips phases that hold only goal steps', () => {
  const { m, prog } = trackFixture();
  prog.steps = { s0: done, s1: done, s2: done };
  assert.equal(phaseOpen(m, prog, 'p3'), true);
  assert.equal(nextStep(m, prog)?.id, 's3');
});

test('a goal step waits for its goal, then for the story to reach its phase', () => {
  const { m, prog } = trackFixture();
  const [mods, end] = m.tracks!.list;
  assert.equal(trackOpen(m, prog, mods), false);
  prog.steps = { s0: done };
  assert.deepEqual(ids(trackSteps(m, prog, mods)), ['g1', 'g2', 'g3', 'bs'], 'a build step joins the goal of its anchor');
  assert.equal(nextInTrack(m, prog, mods)?.id, 'g2', 'g1 waits for phase p1');
  prog.steps = { s0: done, s1: done };
  assert.equal(nextInTrack(m, prog, mods)?.id, 'g1');
  assert.equal(trackOpen(m, prog, end), true);
  assert.equal(nextInTrack(m, prog, end), undefined, 'its phase waits for s2');
});

test('a goal step also waits for the story steps it requires, but not for other goal steps', () => {
  const { m, prog } = trackFixture();
  const [mods] = m.tracks!.list;
  prog.steps = { s0: done };
  m.steps.g2 = { ...m.steps.g2, requires: ['s2'] };
  m.steps.g3 = { ...m.steps.g3, requires: ['g2'] };
  assert.equal(nextInTrack(m, prog, mods)?.id, 'g3');
  prog.steps = { s0: done, s2: done };
  assert.ok(ids(trackSteps(m, prog, mods, true)).includes('g2'));
});

test('Next follows the goal the player was last in, and leaves paused goals alone', () => {
  const { m, prog } = trackFixture();
  prog.steps = { s0: done };
  prog.scope = 'mods';
  assert.equal(resumeStep(m, prog)?.id, 's1', 'only looked at, not started');
  prog.tracks = { mods: { status: 'active', at: '1' } };
  assert.equal(resumeStep(m, prog)?.id, 'g2');
  prog.tracks = { mods: { status: 'paused', at: '2' } };
  assert.equal(resumeStep(m, prog)?.id, 's1');
});

test('the power order offers the first open unfinished upgrade, with the build\'s changes', () => {
  const { m, prog } = trackFixture();
  prog.steps = { s0: done };
  assert.equal(nextUpgrade(m, prog)?.line.id, 'l1');
  assert.equal(nextUpgrade(m, prog, { ...emptyBuild, power: { before: { l2: 'l1' } } })?.step.id, 's1');
  assert.equal(nextUpgrade(m, prog, { ...emptyBuild, power: { drop: ['l1'] } })?.line.id, 'l2');
  assert.deepEqual(m.tracks!.power[0].lines.map((l) => l.id), ['l1', 'l2'], 'the shared order is not changed');
  prog.steps = { s0: done, g2: { status: 'skipped', at: '' } };
  assert.equal(nextUpgrade(m, prog)?.line.id, 'l2');
  assert.equal(trackView(m, prog, m.tracks!.list[0]).enough, true);
});

test('games without tracks keep one ordered route', () => {
  const { m, prog } = fixture();
  prog.steps.future = done;
  assert.equal(maxReachedIndex(m, prog), 2);
  assert.equal(resumeStep(m, prog)?.id, nextStep(m, prog)?.id);
});
