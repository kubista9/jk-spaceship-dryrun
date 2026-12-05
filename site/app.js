import { split } from './split.js';

const wrong = {
  bill: 'Enter a bill of 0.01 to 99999.99, like 42.50.',
  tip: 'Enter a tip from 0 to 100 %.',
  people: 'Enter a whole number of people from 1 to 50.',
};

export function start(doc) {
  const $ = (id) => doc.getElementById(id);
  const fields = { bill: $('bill'), tip: $('tip'), people: $('people') };
  const presets = [...doc.querySelectorAll('.presets button')];
  const results = doc.querySelector('[aria-label="Results"]');

  function update() {
    const v = Object.fromEntries(Object.entries(fields).map(([k, el]) => [k, el.value.trim()]));
    for (const b of presets) b.setAttribute('aria-pressed', String(b.textContent.trim() === `${v.tip} %`));
    const r = split(v);
    for (const k in fields) $(`${k}-msg`).textContent = r.error === k && (k !== 'bill' || v.bill) ? wrong[k] : '';
    results.hidden = Boolean(r.error);
    if (r.error) return;
    const set = (name, value) => (results.querySelector(`[aria-label="${name}"]`).textContent = value);
    set('Tip', r.tip);
    set('Total', r.total);
    set('Each person pays', r.share);
    set('Rounding extra', r.roundingExtra);
  }

  for (const el of Object.values(fields)) el.addEventListener('input', update);
  for (const b of presets) {
    b.addEventListener('click', () => {
      fields.tip.value = b.textContent.trim().replace(' %', '');
      update();
    });
  }
  update();
}
