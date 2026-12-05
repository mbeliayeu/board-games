'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const docs = path.join(__dirname, '../docs');
const guide = path.join(docs, 'skyrise');
const read = name => fs.readFileSync(path.join(guide, name), 'utf8');
const {sources, variants, setup, topics, rulebookPages, rulebookPDF} = vm.runInNewContext(
  [read('sources.js'), read('rules.js'), '({...rules, rulebookPages, rulebookPDF});'].join('\n')
);
const allRulings = Object.entries(topics).flatMap(([, group]) => Object.entries(group));
const rulings = new Map(allRulings);
const printedToSpread = {3: 2, 4: 3, 5: 3, '4–5': 3, 6: 4, 7: 4, 8: 5, 9: 5};

assert.equal(setup.length, 20);
assert.equal(new Set(setup.map(step => step.id)).size, setup.length);
assert.equal(rulings.size, allRulings.length);
assert.equal(Object.keys(topics['Wonder card FAQ']).length, 21);

for (const [count, bag, hand, wonders, smallKey] of [
  [2, 32, 5, 2, false], [3, 46, 3, 1, true], [4, 60, 3, 1, true]
]) {
  const variant = variants[count];
  assert.deepEqual([variant.bag, variant.hand, variant.wonders, variant.smallKey], [bag, hand, wonders, smallKey]);
  for (const {id, body, refs} of setup) {
    const explanation = typeof body === 'function' ? body(count, variant) : body;
    assert.ok(explanation.length > 10, id);
    if (id === 'outer') assert.match(explanation, new RegExp(`\\b${count} Outer Islands`));
    if (id === 'bag') assert.match(explanation, new RegExp(`\\b${bag} Neighborhood`));
    if (id === 'deal-wonders') assert.match(explanation, new RegExp(`Deal ${hand} face-down.*remaining ${20 - count * hand}`));
    assert.ok(refs.length, id);
    for (const ref of refs) assert.ok(sources[ref], ref);
  }
}

for (const [id, [title, body, refs, related]] of rulings) {
  assert.ok(title && body.length >= 1 && refs.length >= 1, id);
  for (const ref of refs) assert.ok(sources[ref], `${id} cites ${ref}`);
  for (const link of related) assert.ok(rulings.has(link), `${id} links to ${link}`);
}
const splitSpreads = new Set([2, 4, 5, 6]);
const readAsset = name => fs.readFileSync(path.join(guide, name));
const assets = ['index.html', 'rules.js', 'guide.js', 'style.css', 'art.js', 'examples.js', 'sources.js', 'citations.js', rulebookPDF];
for (const [pdf, [, files]] of rulebookPages.slice(1).map((page, i) => [i + 1, page])) {
  const split = splitSpreads.has(pdf);
  assert.deepEqual([...files], split ? [`${pdf}-left`, `${pdf}-right`] : [String(pdf)]);
  for (const name of files) {
    const asset = `pages/${name}.webp`;
    assert.equal(readAsset(asset).toString('ascii', 8, 12), 'WEBP', asset);
    assets.push(asset);
  }
}
assert.deepEqual(readAsset(rulebookPDF), fs.readFileSync(path.join(__dirname, 'Skyrise_-_Rulebook_-_Booklet.pdf')));

let cropCount = 0;
for (const {page, pdf, section, crops} of Object.values(sources)) {
  assert.ok(section);
  assert.equal(pdf, page ? printedToSpread[page] : 7, section);
  assert.ok(crops.length, section);
  for (const [left, top, right, bottom] of crops) {
    assert.ok(left >= 0 && top >= 0 && left < right && top < bottom && right <= 1000 && bottom <= 1000, section);
    if (splitSpreads.has(pdf)) assert.ok(right <= 500 || left >= 500, section);
    cropCount++;
  }
}
for (const [id, [, , refs]] of Object.entries(topics['Wonder card FAQ'])) {
  if (id !== 'wonder-effects') assert.deepEqual([...refs], [id]);
}
for (const file of assets) {
  assert.ok(read('offline.js').includes(JSON.stringify(file)), `Offline manifest includes ${file}`);
  assert.ok(readAsset(file).length);
}
const external = [...read('index.html').matchAll(/href="https?:[^"]+"/g), ...read('sources.js').matchAll(/https?:/g)];
assert.equal(external.length, 0, 'Rulebook files are local');
assert.ok(read('guide.js').includes('www.youtube.com/watch?v='));
assert.ok(read('guide.js').includes('music.apple.com/'));
assert.match(fs.readFileSync(path.join(docs, 'index.html'), 'utf8'), /href="\.\/skyrise\/"/);
console.log(`3 setup variants, ${rulings.size} rulings, ${cropCount} crop bounds, 7 PDF pages, and ${assets.length} offline assets passed.`);
