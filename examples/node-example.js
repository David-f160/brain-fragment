// node examples/node-example.js
const { createBrain } = require('../src/brain-fragment.js');
const brain = createBrain({ name: 'demo-game' });

brain.seedFromText('Cozy building game. Houses, trees, purple roofs.', 'README.md');

// Simulate a player who loves purple houses, hates castles
for (let i = 0; i < 6; i++) {
  brain.observe({ type: 'build', kind: 'house', color: '#8e44ad', scale: 1.3 });
  brain.feedback(true, { kind: 'house' });
}
brain.observe({ type: 'build', kind: 'castle' });
brain.feedback(false, { kind: 'castle' });
brain.correct('scale-up');

console.log('Style for house:', brain.styleFor('house'));
console.log('Next build choice:', brain.choose(['house', 'castle', 'parkour', 'dragon']));
console.log('Prediction:', brain.predict());
console.log('Enemy tactics:', brain.enemyTactics());
console.log('Sleep:', brain.sleep());
console.log('Summary:', JSON.stringify(brain.summary()).slice(0, 300), '...');
