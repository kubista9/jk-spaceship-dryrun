import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split } from '../site/split.js';

const ok = (bill, tip, people, want) =>
  assert.deepEqual(split({ bill, tip, people }), want);
const wrong = (bill, tip, people, input) =>
  assert.deepEqual(split({ bill, tip, people }), { error: input });

// FR-2
test('FR-2: bill 100, tip 15 gives tip 15.00 and total 115.00', () => {
  ok('100', '15', '1', { tip: '15.00', total: '115.00', share: '115.00', roundingExtra: '0.00' });
});

test('FR-2: tip rounds half-up to the cent (bill 0.10, tip 5 -> 0.005 -> 0.01)', () => {
  ok('0.10', '5', '1', { tip: '0.01', total: '0.11', share: '0.11', roundingExtra: '0.00' });
});

test('FR-2: tip below half a cent rounds down (bill 0.03, tip 15 -> 0.0045 -> 0.00)', () => {
  ok('0.03', '15', '1', { tip: '0.00', total: '0.03', share: '0.03', roundingExtra: '0.00' });
});

// FR-3
test('FR-3: bill 100, tip 0, people 3 gives share 33.34 and rounding extra 0.02', () => {
  ok('100', '0', '3', { tip: '0.00', total: '100.00', share: '33.34', roundingExtra: '0.02' });
});

test('FR-3: even split has rounding extra 0.00', () => {
  ok('100', '0', '4', { tip: '0.00', total: '100.00', share: '25.00', roundingExtra: '0.00' });
});

test('FR-3: float trap, bill 0.07, tip 0, people 1 gives share 0.07', () => {
  ok('0.07', '0', '1', { tip: '0.00', total: '0.07', share: '0.07', roundingExtra: '0.00' });
});

test('FR-3: float trap, bill 1.10, tip 0, people 1 gives share 1.10', () => {
  ok('1.10', '0', '1', { tip: '0.00', total: '1.10', share: '1.10', roundingExtra: '0.00' });
});

// FR-1 accepted edges
test('FR-1: lowest edges accepted (bill 0.01, tip 0, people 1)', () => {
  ok('0.01', '0', '1', { tip: '0.00', total: '0.01', share: '0.01', roundingExtra: '0.00' });
});

test('FR-1: highest edges accepted (bill 99999.99, tip 100, people 50)', () => {
  ok('99999.99', '100', '50', { tip: '99999.99', total: '199999.98', share: '4000.00', roundingExtra: '0.02' });
});

test('FR-1: tip with 2 decimals accepted (bill 100, tip 12.5 and 12.50)', () => {
  const want = { tip: '12.50', total: '112.50', share: '112.50', roundingExtra: '0.00' };
  ok('100', '12.5', '1', want);
  ok('100', '12.50', '1', want);
});

// FR-1 rejected, just outside
test('FR-1: bill just outside the range is wrong', () => {
  for (const b of ['0', '0.00', '100000', '100000.00', '-1']) wrong(b, '15', '2', 'bill');
});

test('FR-1: tip just outside the range is wrong', () => {
  for (const t of ['100.01', '-0.01', '-1']) wrong('100', t, '2', 'tip');
});

test('FR-1: people just outside the range is wrong', () => {
  for (const p of ['0', '51', '-1']) wrong('100', '15', p, 'people');
});

test('FR-1: people must be a whole number', () => {
  for (const p of ['2.5', '2.0', '1.']) wrong('100', '15', p, 'people');
});

test('FR-1: more than 2 decimals is wrong', () => {
  wrong('10.001', '15', '2', 'bill');
  wrong('100', '15.001', '2', 'tip');
});

test('FR-1: empty or non-numeric is wrong, naming the input', () => {
  for (const v of ['', 'abc', '1e2', ' ']) {
    wrong(v, '15', '2', 'bill');
    wrong('100', v, '2', 'tip');
    wrong('100', '15', v, 'people');
  }
});

test('FR-1: first wrong input is named, in order bill, tip, people', () => {
  wrong('abc', 'abc', 'abc', 'bill');
  wrong('100', 'abc', 'abc', 'tip');
});

// NFR-1: property-based, seeded, whole cents only
const SEED = 20260101;
function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const cents = (s) => {
  assert.match(s, /^\d+\.\d\d$/);
  return Number(s.replace('.', ''));
};
const fmt = (c) => `${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`;

test(`NFR-1: shares never sum below the total, under 1 cent over per person (seed ${SEED}, 10,000 inputs)`, () => {
  const rnd = mulberry32(SEED);
  const int = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
  for (let i = 0; i < 10000; i++) {
    const input = { bill: fmt(int(1, 9999999)), tip: fmt(int(0, 10000)), people: String(int(1, 50)) };
    try {
      const r = split(input);
      assert.ok(!r.error, 'valid input rejected');
      const total = cents(r.total);
      const spread = cents(r.share) * Number(input.people);
      assert.ok(spread >= total, 'shares sum below total');
      assert.ok(spread - total < Number(input.people), '1 cent or more over per person');
      assert.equal(cents(r.roundingExtra), spread - total, 'rounding extra mismatch');
    } catch (e) {
      e.message = `seed ${SEED}, input ${JSON.stringify(input)}: ${e.message}`;
      throw e;
    }
  }
});
