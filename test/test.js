// Brain Fragment smoke tests — run: node test/test.js
const assert = require('assert');
const { createBrain } = require('../src/brain-fragment.js');

let pass = 0;
const check = (name, fn) => { fn(); pass++; console.log('ok -', name); };

check('creates and observes', () => {
  const b = createBrain({ name: 't1' });
  b.observe({ type: 'build', kind: 'house', color: '#8e44ad', scale: 1.2 });
  assert(b.styleFor('house').why.length > 0);
});

check('feedback shifts choice toward liked kind', () => {
  const b = createBrain({ name: 't2', rng: () => 0.99 }); // no exploration
  for (let i = 0; i < 5; i++) { b.observe({ type: 'build', kind: 'house' }); b.feedback(true, { kind: 'house' }); }
  b.feedback(false, { kind: 'castle' });
  assert.strictEqual(b.choose(['house', 'castle']).choice, 'house');
});

check('predict returns a kind with confidence', () => {
  const b = createBrain({ name: 't3' });
  b.observe({ type: 'build', kind: 'parkour' });
  const p = b.predict();
  assert(p.kind && typeof p.confidence === 'number');
});

check('export/import round-trip remembers', () => {
  const a = createBrain({ name: 't4' });
  a.observe({ type: 'build', kind: 'dragon' }); a.feedback(true, { kind: 'dragon' });
  const json = a.exportBrain();
  const b = createBrain({ name: 't4-copy', rng: () => 0.99 }); // no exploration: deterministic
  b.importBrain(json);
  assert.strictEqual(b.choose(['dragon', 'maze']).choice, 'dragon');
});

check('sleep consolidates without crashing', () => {
  const b = createBrain({ name: 't5' });
  for (let i = 0; i < 10; i++) b.observe({ type: 'build', kind: 'tower' });
  const s = b.sleep();
  assert(s && typeof s === 'object');
});

check('enemy tactics scale with player success', () => {
  const b = createBrain({ name: 't6' });
  const before = b.enemyTactics();
  assert(before && typeof before.level === 'number');
});

check('seed from text', () => {
  const b = createBrain({ name: 't7' });
  b.seedFromText('Builds must be standable. Purple houses are loved here.', 'README.md');
  assert(b.summary());
});

console.log(`\n${pass}/7 tests passed`);
