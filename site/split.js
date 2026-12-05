// All maths in whole cents (integers); never floats. See docs/research/1-money-maths.md.
const cents = (s) => {
  const [i, f = ''] = s.split('.');
  return Number(i) * 100 + Number(f.padEnd(2, '0'));
};
const fmt = (c) => `${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`;
const money = /^\d+(\.\d{1,2})?$/;

export function split({ bill, tip, people }) {
  if (!money.test(bill) || cents(bill) < 1 || cents(bill) > 9999999) return { error: 'bill' };
  if (!money.test(tip) || cents(tip) > 10000) return { error: 'tip' };
  if (!/^\d+$/.test(people) || Number(people) < 1 || Number(people) > 50) return { error: 'people' };

  const b = cents(bill);
  const n = Number(people);
  // tip percent in hundredths, so divide by 10000; +5000 rounds half-up
  const t = Math.floor((b * cents(tip) + 5000) / 10000);
  const total = b + t;
  const share = Math.ceil(total / n);
  return { tip: fmt(t), total: fmt(total), share: fmt(share), roundingExtra: fmt(share * n - total) };
}
