# Plan: Tip Split

2026-12-05

## Overview

| Milestone | Goal | Status |
|---|---|---|
| M1 Tip Split works | A person can split a bill with a tip on the page | in progress |

## M1 Tip Split works

- **Goal**: A person can open the page, enter bill, tip and people, and read a correct share.
- **Result**: The page works locally and in CI; going live is step 8.
- **Stories**: 1, 2.
- **Requirements**: FR-1, FR-2, FR-3, FR-4, FR-5, NFR-1, NFR-2, NFR-3.
- **Definition of done**:
  - Every Coverage row of `docs/test-plan.md` for these requirements passes in `npm run check` or CI.
  - The Lighthouse job passes (performance ≥ 0.9, accessibility 1).
- **Depends on**: none.
- **Research first**: how to do money maths in JavaScript without floating-point errors (adding 0.1 and 0.2 does not give exactly 0.3).
- **What we learned**: empty until it is finished.

One milestone: the project is one page. It is still a walking skeleton (a thin path through everything): maths, page and checks together.

## Later

None.

## Unassigned

None.
