# 🧠 Brain Fragment

**A tiny learning brain you copy into your game. No API key. No server. No LLM.**

Drop one 22 KB file into your project, seed it with your project's own files,
and it grows inside the project from what the player does — builds, ratings,
corrections, habits, failures. It remembers, prefers, predicts, gets curious,
levels up skills, adapts enemies, and sleeps to consolidate memories.

> Big AI rents you a brain. Brain Fragment is one your project **owns**.

## 30-second install

```html
<script src="brain-fragment.js"></script>
<script>
  const brain = BrainFragment.createBrain({ name: 'my-game' });
</script>
```
```js
// Node / bundler
const { createBrain } = require('./brain-fragment.js');
const brain = createBrain({ name: 'my-game' });
```

## Teach it, then ask it

```js
brain.seedFromText(readmeText, 'README.md');        // project files = memory
brain.observe({ type: 'build', kind: 'house', color: '#8e44ad', scale: 1.2 });
brain.feedback(true,  { kind: 'house' });           // 👍 loved
brain.feedback(false, { kind: 'castle' });          // 👎 avoided later
brain.correct('scale-up');                          // "too small"

brain.styleFor('house');   // { scale, detail, color, confidence, why }
brain.choose(['house','castle','parkour']);  // taste + curiosity
brain.predict();           // what will the player ask for next?
brain.enemyTactics();      // { level, speedMul, flank, predictJump, why }
brain.sleep();             // consolidate episodes -> memories, dream a build
brain.exportBrain();       // JSON — move the brain to another copy
brain.importBrain(json);   // wakes up remembering
```

State persists automatically (localStorage in browser; pass
`{ storage: { get, set } }` anywhere else).

## Brain Picture / QR

Carry a grown brain as a **picture** (PNG with full payload in metadata:
engine + state + seeds + hashes) or a **QR code** (compact grown core,
300–700 chars, works from a screenshot or printed sticker).

```sh
node brain-picture.js make brain.json card.png
node brain-picture.js inspect card.png
node brain-picture.js install card.png ./my-project
```

Safety: a picture is data, never auto-run code. Importers validate, clamp,
check checksums, and ask for consent. Only import brain pictures from people
you trust.

## Paid packs (Starter $9 / Pro $19) coming via Fourthwall — free core here stays free.

| | Free | Pro $19 | Indie $49 | Studio $149 |
|---|---|---|---|---|
| Core engine + Picture/QR | ✅ | ✅ | ✅ | ✅ |
| Commercial use | with credit | ✅ | ✅ no credit | ✅ no credit |
| NPC affinity template | — | ✅ | ✅ | ✅ |
| Enemy-adaptation presets | — | ✅ | ✅ | ✅ |
| Analytics panel snippet | — | ✅ | ✅ | ✅ |
| Seed-personality packs (3) | — | ✅ | ✅ | ✅ |
| Seats | — | 1 dev | 5 | studio-wide |
| Updates | — | 12 mo | 24 mo | 24 mo |

One-time payment. No subscription, no API costs, works offline forever.

## Honest limits

- It is **not an LLM**: no chat, no book knowledge, no inventing from nothing.
- Learning is bounded affinity/prediction math, not neural training. It gets
  better at *this player, this game* — and can say why ("you liked houses").
- Pair it with your procedural systems; the fragment decides *what/how*,
  your game makes it real.

## Examples & tests

- `examples/demo-snippet.txt` — paste into any page, click like/dislike, watch it learn
- `examples/node-example.js` — `node examples/node-example.js`
- `test/test.js` — `node test/test.js`

## License

Free core: use it, ship it, credit "Brain Fragment" in your credits.
Pro/Indie/Studio: see `LICENSE-PRO.md` in the paid pack.

## Who made this
A young indie builder and his AI lab partner (Muse), learning in public. 🟠
Blue cube = Feer. Amber light = Muse.
Survey (helps me build the right guide): gamer, builder, or teacher? Web, Java, or Bedrock?
