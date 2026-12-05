# Quality

2026-12-05

## Scores

| Quality | Score | Reason |
|---|---|---|
| Functional suitability | 3 | Money maths; shares must never sum below the total (interview) |
| Interaction capability | 3 | Used on a phone, at a table, in a hurry (interview) |
| Performance efficiency | 2 | Phones on mobile data, but one page (guess) |
| Flexibility | 2 | Any phone browser (guess) |
| Compatibility | 1 | Talks to no other system |
| Reliability | 1 | Static page; only as reliable as its hosting (guess) |
| Security | 1 | No data, no backend, no accounts |
| Maintainability | 1 | Tiny codebase |
| Safety | 0 | Cannot hurt anyone |

## Picks

1. Functional suitability
2. Interaction capability (covers flexibility through the 360 px phone width)
3. Performance efficiency

No clashes between the picks.

## Scenarios

1. When a person enters a bill from 0.01 to 99,999.99, a tip from 0 to 100 % and 1 to 50 people, the page shows shares that add up to at least the total and exceed it by less than 1 cent per person, measured by automated tests over those ranges passing 100 %.
2. When a person opens the page on a phone 360 px wide, they see each share after 3 inputs without zooming, and the page passes an automated WCAG 2.2 AA accessibility check with 0 violations.
3. When a person opens the page on a mid-range phone on slow mobile data, the page is usable within 2 seconds, measured by a Lighthouse mobile performance score of at least 90.

## Open questions

None.
