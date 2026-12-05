import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { JSDOM } from 'jsdom';

// Load the page as a document, then wire it with the page's own start().
async function open() {
  const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
  const dom = new JSDOM(html);
  const { start } = await import('../site/app.js');
  start(dom.window.document);
  const doc = dom.window.document;
  const text = (el) => el.textContent.trim();
  const labelled = (name) =>
    [...doc.querySelectorAll('label')].find((l) => text(l) === name)?.control ??
    doc.querySelector(`[aria-label="${name}"]`);
  const type = (name, value) => {
    const el = labelled(name);
    assert.ok(el, `no field labelled "${name}"`);
    el.value = value;
    el.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  };
  const button = (name) => {
    const b = [...doc.querySelectorAll('button')].find((x) => text(x) === name);
    assert.ok(b, `no button "${name}"`);
    return b;
  };
  const results = () => doc.querySelector('[aria-label="Results"]');
  const out = (name) => text(labelled(name));
  const message = (name) => {
    const id = labelled(name).getAttribute('aria-describedby');
    return text(doc.getElementById(id));
  };
  return { doc, labelled, type, button, results, out, message };
}

// Story 1: presets
test('Story 1: at start 15 % is pressed, Tip % is 15, People is 1, Bill empty', async () => {
  const p = await open();
  assert.equal(p.button('15 %').getAttribute('aria-pressed'), 'true');
  assert.equal(p.button('10 %').getAttribute('aria-pressed'), 'false');
  assert.equal(p.button('20 %').getAttribute('aria-pressed'), 'false');
  assert.equal(p.labelled('Tip %').value, '15');
  assert.equal(p.labelled('People').value, '1');
  assert.equal(p.labelled('Bill').value, '');
});

test('Story 1: pressing 20 % sets Tip %, presses it, and the tip uses 20 %', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.button('20 %').click();
  assert.equal(p.labelled('Tip %').value, '20');
  assert.equal(p.button('20 %').getAttribute('aria-pressed'), 'true');
  assert.equal(p.button('15 %').getAttribute('aria-pressed'), 'false');
  assert.equal(p.out('Tip'), '20.00');
});

test('Story 1: a custom tip value shows no preset pressed and is used', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.type('Tip %', '12');
  for (const n of ['10 %', '15 %', '20 %']) {
    assert.equal(p.button(n).getAttribute('aria-pressed'), 'false');
  }
  assert.equal(p.out('Tip'), '12.00');
});

// FR-4
test('FR-4: bill 100, 1 person, then people 4 shows each person pays 28.75', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.type('People', '1');
  assert.equal(p.out('Each person pays'), '115.00');
  p.type('People', '4');
  assert.equal(p.out('Each person pays'), '28.75');
});

test('FR-4: results show tip, total, share and rounding extra as you type', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.type('Tip %', '0');
  p.type('People', '3');
  assert.equal(p.results().hasAttribute('hidden'), false);
  assert.equal(p.out('Tip'), '0.00');
  assert.equal(p.out('Total'), '100.00');
  assert.equal(p.out('Each person pays'), '33.34');
  assert.equal(p.out('Rounding extra'), '0.02');
});

// FR-5
test('FR-5: bill "abc" hides results and the bill field has a message', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.type('Bill', 'abc');
  assert.equal(p.results().hasAttribute('hidden'), true);
  assert.notEqual(p.message('Bill'), '');
});

test('FR-5: empty bill hides results', async () => {
  const p = await open();
  assert.equal(p.results().hasAttribute('hidden'), true);
});

test('FR-5: people 51 shows a message by People, not by the other fields', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.type('People', '51');
  assert.equal(p.results().hasAttribute('hidden'), true);
  assert.notEqual(p.message('People'), '');
  assert.equal(p.message('Bill'), '');
  assert.equal(p.message('Tip %'), '');
});

test('FR-5: fixing the input clears the message and shows results again', async () => {
  const p = await open();
  p.type('Bill', '100');
  p.type('People', '51');
  p.type('People', '4');
  assert.equal(p.message('People'), '');
  assert.equal(p.results().hasAttribute('hidden'), false);
  assert.equal(p.out('Each person pays'), '28.75');
});
