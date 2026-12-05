# Spec: Tip Split

2026-12-05

## Problem

At a restaurant, splitting a bill with a tip means mental maths under time pressure. People get it wrong, or the group pays short.

## Solution

One phone-first web page: enter the bill, tip and number of people; see the tip, total, each share (rounded up to the cent) and the rounding extra, live as you type.

## Goal and actors

- Goal: a correct share per person in seconds, on a phone.
- Success: shares never sum below the total; 3 inputs, no zoom.
- Actor: one person at the table.

## Process

Open the page, type the bill, keep or change the tip, set the number of people, read the share.

## Stories

1. As a person at the table, I want to enter the bill, tip and people, so that I see what each person pays.
   - Shares appear as soon as all three inputs are valid, with no button.
   - Tip offers 10, 15 and 20 % and a custom value; it starts at 15 %. People start at 1.
   - Shown: tip, total, share and rounding extra, each with 2 decimals.
   - Covers: FR-1, FR-2, FR-3, FR-4
2. As a person at the table, I want wrong input pointed out, so that I never read a wrong share.
   - Empty, non-numeric or out-of-range input shows no shares and a short message next to that field.
   - Covers: FR-5

## Functional requirements

- FR-1: The page takes a bill (0.01 to 99,999.99), a tip (0 to 100 % with up to 2 decimals, presets 10, 15 and 20, and custom) and people (1 to 50).
- FR-2: Tip = bill × tip %, rounded half-up to the cent; total = bill + tip.
- FR-3: Share = total ÷ people, rounded up to the next cent; rounding extra = share × people − total.
- FR-4: Results update on every input change.
- FR-5: Invalid input shows a message next to its field and hides all results.

## Quality requirements

- NFR-1: Over the full input ranges, shares sum to at least the total and exceed it by less than 1 cent per person; automated tests pass 100 %.
- NFR-2: On a 360 px wide phone, shares are visible after 3 inputs without zoom; an automated WCAG 2.2 AA check finds 0 violations.
- NFR-3: Lighthouse mobile performance score of at least 90.

## Decisions

- Shares round up, so the group never pays short. No ADR: easy to change.
- All maths in whole cents, never in fractions of a currency unit, so it is exact ([research](research/1-money-maths.md)).

## Out of scope

Uneven splits, currency choice, saved history, backend, offline support: not needed for one bill at one table.

## Assumptions and constraints

- Free services only, no deadline.
- Private repo; free hosting may need it public (architecture decides).
- Any modern phone browser; no app install.

## Open questions

None.
