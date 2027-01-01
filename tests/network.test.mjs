import assert from 'node:assert/strict';
import test from 'node:test';
import { categories } from '../src/lib/skills.js';
import { extra, membership, nodes, personal, timeline, practice, projects, relations, technology } from '../src/lib/network.js';

const skills = categories.flatMap(group => group.children.map(child => child.id));
// The embedded category doubles as a practice hub for the terminal article.
const vertices = [...skills, ...Object.keys(extra), 'embedded'];
const all = [...skills, ...Object.keys(extra), ...categories.map(group => group.id)];
const pairs = rows => rows.map(([a, b]) => [a, b].sort().join(' '));

function checkNetwork(ids, rows) {
  const neighbors = new Map(ids.map(id => [id, new Set()]));
  assert.equal(neighbors.size, ids.length, 'duplicate node');
  for (const [a, b] of rows) {
    assert.ok(neighbors.has(a) && neighbors.has(b), 'missing endpoint ' + a + ' / ' + b);
    assert.notEqual(a, b);
    assert.ok(!neighbors.get(a).has(b), 'repeated edge ' + a + ' / ' + b);
    neighbors.get(a).add(b);
    neighbors.get(b).add(a);
  }
  for (const id of ids) {
    assert.ok(neighbors.get(id).size, 'isolated node ' + id);
    const reached = new Set([id]);
    for (const vertex of reached) for (const next of neighbors.get(vertex)) reached.add(next);
    assert.deepEqual(reached, new Set(ids), 'unreachable from ' + id);
  }
  return neighbors;
}

test('all 36 skills, seven categories, projects and tools form a connected technical subgraph', () => {
  assert.equal(all.length, 50);
  assert.equal(membership.length, 36);
  const edges = relations.filter(e => all.includes(e.from) && all.includes(e.to));
  const neighbors = checkNetwork(all, edges.map(e => [e.from, e.to]));
  for (const [group, id] of membership) assert.ok(neighbors.get(group).has(id));
  checkNetwork(vertices, [...technology, ...practice]);
  checkNetwork(skills, technology);
  for (const id of skills) {
    const links = neighbors.get(id);
    const nonProjectLinks = [...links].filter(other => !projects.some(p => p.id === other));
    assert.ok(nonProjectLinks.length <= 6 && links.size <= 7, 'unexpected node degree: ' + id);
  }
});

test('the personal graph connects work and notes without losing skill links', () => {
  const ids = nodes.map(n => n.id);
  assert.equal(ids.length, 63);
  assert.deepEqual(new Set(ids), new Set([...all, ...personal.map(n => n.id)]));
  const graph = checkNetwork(ids, relations.map(e => [e.from, e.to]));
  checkNetwork([...vertices, ...personal.map(n => n.id)], relations.filter(e => !['category', 'expertise'].includes(e.kind)).map(e => [e.from, e.to]));
  assert.deepEqual(timeline.map(n => n.id), ['university', 'asia', 'rich', 'recall', 'office']);
  for (const [from, to] of [['office', 'assistant'], ['recall', 'qa'], ['qa', 'patent'], ['dsu', 'kruskal'],
    ['leetcode', 'dsu'], ['leetcode', 'kruskal'], ['pageindex', 'rag']]) {
    assert.ok(graph.get(from).has(to));
  }
  for (const { point, compact } of nodes) {
    assert.ok(point[0] > 0 && point[0] < 1200 && point[1] > 0 && point[1] < 1440);
    assert.ok(compact[0] > 0 && compact[0] < 320 && compact[1] > 0 && compact[1] < 1920);
  }
  assert.equal(relations.length, 125);
  for (const { id, owner } of projects) assert.ok(graph.get(owner).has(id));
  assert.equal(new Set(pairs(practice)).size, 26);
  for (const edge of relations) {
    if (edge.kind === 'practice') assert.match(edge.href, /^\/(blog\/posts\/post-|resume#experience)/);
    else assert.equal(edge.href, undefined);
    if (edge.kind !== 'category') assert.ok(edge.detail);
  }
});

test('each project has a short caption and a source for every practice link', () => {
  const ids = new Set(projects.map(project => project.id));
  assert.deepEqual(ids, new Set(['crm', 'nlp', 'qa', 'assistant']));
  for (const { id, article, text } of projects) {
    assert.ok(text && text.length <= 32);
    const steps = practice.filter(([a, b]) => a === id || b === id);
    assert.ok(steps.length > 0);
    assert.ok(steps.every(([, , , source]) => source === article || source.startsWith(article + '#')));
  }
});

test('the person studied and worked at each institution without implying links between them', () => {
  const adjacent = id => new Map(relations
    .filter(e => e.from === id || e.to === id)
    .map(e => [e.from === id ? e.to : e.from, e.kind]));
  const jobs = { asia: 'crm', rich: 'nlp', recall: 'qa', office: 'assistant' };
  assert.deepEqual(Object.fromEntries(adjacent('me')), {
    university: 'education', asia: 'employment', rich: 'employment', recall: 'employment', office: 'employment',
    language: 'expertise', backend: 'expertise', ai: 'expertise', frontend: 'expertise',
    infrastructure: 'expertise', ops: 'expertise',
    embedded: 'domain', exam: 'credential', nvidia: 'credential',
    leetcode: 'activity',
  });
  assert.deepEqual(Object.fromEntries(adjacent('university')), { me: 'education' });
  for (const [employer, project] of Object.entries(jobs)) {
    assert.deepEqual(Object.fromEntries(adjacent(employer)), { me: 'employment', [project]: 'work' });
  }
  assert.ok(!relations.some(e => e.kind === 'timeline'));
});

test('one embedded hub preserves both skill memberships and all four development notes', () => {
  const hub = nodes.find(n => n.id === 'embedded');
  assert.equal(hub.name, '嵌入式');
  assert.equal(hub.kind, 'category');
  assert.equal(hub.article, '/blog/posts/post-56');
  assert.ok(!nodes.some(n => n.id === 'esp42' || n.id === 'vector'));
  const notes = relations.filter(e => e.from === hub.id);
  assert.equal(notes.length, 4);
  for (const [name, section] of Object.entries({ esp32: 1, pi: 3, wifi: 4, wakenet: 7 })) {
    assert.equal(notes.find(e => e.to === name).href, hub.article + '#section-' + section);
  }
});

test('Qdrant has its own article and is only linked to technology used in the post', () => {
  const tool = nodes.find(n => n.id === 'qdrant');
  assert.equal(tool.kind, 'component');
  assert.equal(tool.article, '/blog/posts/post-24');
  const neighbors = relations.filter(e => e.from === tool.id || e.to === tool.id);
  assert.deepEqual(new Set(neighbors.map(e => e.from === tool.id ? e.to : e.from)), new Set(['pi', 'docker', 'rust']));
  assert.ok(neighbors.every(e => e.href.startsWith(tool.article + '#')));
});

test('all seven skill groups belong directly to 42tr in the connected overview', () => {
  const visible = relations.filter(e => e.overview);
  const graph = checkNetwork(nodes.map(n => n.id), visible.map(e => [e.from, e.to]));
  for (const job of timeline) assert.ok(graph.get('me').has(job.id));
  for (const group of categories) assert.ok(graph.get('me').has(group.id));
  assert.ok(graph.get('qa').has('patent'));
  assert.ok(graph.get('leetcode').has('dsu'));
  assert.ok(graph.get('rag').has('pageindex'));
});
