# Test plan: Tip Split

2026-12-05

## How to run

- `npm run check`: lint, then all tests (unit, property-based, component). Same command locally, in CI and in the end-of-run hook.
- Tests live in `test/`. The speed and accessibility measures run only in CI.

## Seams

1. **Maths function**: the maths module's one public function. Takes bill, tip % and people; returns tip, total, share and rounding extra, or which input is wrong. Catches every maths and rounding case, fast. Misses everything on the page.
2. **The page**: the page loaded as a document, typed into and read like a person would. Catches wiring, live updates and messages. Misses real-browser layout; that is measured in CI.

## Strategies

| Strategy | Runs | Notes |
|---|---|---|
| Lint | locally and in CI | |
| Unit tests | locally and in CI | at the maths function |
| Property-based tests | locally and in CI | NFR-1 over generated inputs |
| Component tests | locally and in CI | at the page |
| Regression tests | in CI | one per fixed bug |
| Smoke tests | after every deploy | set up in step 8 |

## Coverage

| Requirement | Check | Seam | Level | Example or measure | Automated |
|---|---|---|---|---|---|
| FR-1 | Accepts the edges of each range, rejects just outside | Maths function | Unit | Given bill 0.01, tip 0, people 1, when split, then share 0.01; given people 51, then "people" is wrong | Yes |
| FR-2 | Tip and total | Maths function | Unit | Given bill 100, tip 15, when split, then tip 15.00 and total 115.00 | Yes |
| FR-3 | Share rounds up, rounding extra | Maths function | Unit | Given bill 100, tip 0, people 3, when split, then share 33.34 and rounding extra 0.02 | Yes |
| FR-4 | Results follow every input change | The page | Component | Given bill 100 and 1 person, when people changes to 4, then share shows 28.75 | Yes |
| FR-5 | Wrong input hides results, shows a message by the field | The page | Component | Given bill "abc", when typed, then no share is shown and the bill field has a message | Yes |
| Story 1: presets | Preset buttons set the tip, 15 % at start | The page | Component | Given the page just opened, then 15 % is selected; when 20 % is pressed, then the tip uses 20 % | Yes |
| NFR-1 | Shares never sum below the total, less than 1 cent over per person | Maths function | Property-based | Over 10,000 generated valid inputs: share × people ≥ total and share × people − total < 0.01 × people | Yes |
| NFR-2 | Accessibility and phone layout | The page in a real browser | Measured | Accessibility audit in CI: 0 violations; a person checks 360 px width once (exploratory) | Partly |
| NFR-3 | Speed | The page in a real browser | Measured | Mobile performance score ≥ 90 in CI | Yes |

## Exploratory sessions

- **Phone check**, 10 minutes: open the live page on a real phone about 360 px wide, split three bills, note anything hard to read or tap.

## Test data

Generated inputs for the property-based tests, from a fixed seed so a failure can be repeated. Worked examples above come from the spec, worked by hand.

## Locked tests

During the build, implementers cannot edit these test files. A needed change goes back to the user.

- `test/split.test.js`
- `test/page.test.js`

## Not tested

- Static analysis beyond lint: tiny plain JavaScript.
- Fuzz, load and soak, mutation, contract tests, threat modeling, canaries: nothing to attack, no server, no API, no real users.
- Monitoring and exception tracking: nothing runs on a server.

## Open questions

None.
