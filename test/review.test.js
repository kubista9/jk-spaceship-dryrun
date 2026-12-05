import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { URL } from 'node:url';
import { JSDOM } from 'jsdom';
import { start } from '../site/app.js';

async function open() {
  const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
  const dom = new JSDOM(html);
  start(dom.window.document);
  return dom.window;
}

test('FR-5: clearing a typed bill shows the bill message', async () => {
  const w = await open();
  const bill = w.document.getElementById('bill');
  bill.value = '10';
  bill.dispatchEvent(new w.Event('input', { bubbles: true }));
  bill.value = '';
  bill.dispatchEvent(new w.Event('input', { bubbles: true }));
  assert.notEqual(w.document.getElementById('bill-msg').textContent, '');
});

test('FR-5: an empty bill on first load shows no message', async () => {
  const w = await open();
  assert.equal(w.document.getElementById('bill-msg').textContent, '');
});
