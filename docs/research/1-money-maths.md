# Research: exact money maths (ticket #1)

- **Question:** How does the maths stay exact to the cent for bill 0.01 to 99,999.99, tip 0 to 100 % and 1 to 50 people? Feeds the maths ticket (#2).
- **Date:** 2026-12-05. Facts as of this date. Check again before relying on it later.

## Findings

- Integers up to 2^53 − 1 are exact in a JavaScript Number. [MDN MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) (checked by hand)
- Addition and multiplication return the nearest double to the exact result, so an integer result in that range is exact. [ECMAScript Number::add](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-numeric-types-number-add), [Number::multiply](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-numeric-types-number-multiply)
- `Math.ceil` returns the smallest integer greater than or equal to its input. [MDN Math.ceil](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil) (checked by hand)
- Converting typed text with `parseFloat(x) * 100` is not exact: 0.07 × 100 is 7.000000000000001, which rounds up to 8 cents. Run in Node; MDN shows the same kind of error for `toFixed`. [MDN toFixed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed)
- `toFixed(2)` on cents ÷ 100 picks the closest 2-decimal value. [ECMAScript toFixed](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-number.prototype.tofixed)
- BigInt has no Math methods and division truncates. [MDN BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)
- Largest intermediate here is about 10^11, far below 2^53 (about 9 × 10^15). Own arithmetic.

## Options

1. **Integer cents in Number**: parse text straight to cents and tip % to hundredths, integer maths, `Math.ceil` for the share. Pros: exact, native, no dependency. Cons: hand-written parsing and rounding.
2. **BigInt**: exact at any size. Cons: no Math methods, cannot mix with Number, more code; the range is not needed.
3. **Decimal library**: decimal maths built in. Cons: a dependency; not covered by primary sources.

## Recommendation

Option 1.

## Decision

Option 1, decided 2026-12-05 (dry run, recommendation taken automatically). Tip % may have up to 2 decimals; the tip is rounded half-up to the cent (the research's open point). Recorded in `docs/spec.md` (FR-1, FR-2, Decisions).

## Not found

- Browser support for formatting a number given as a string with `Intl.NumberFormat`; not needed with option 1.
