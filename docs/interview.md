# Interview

## 2026-12-05

- **Purpose:** Tip Split is a single web page that splits a restaurant bill between people, tip included.
- **Settled:**
  - One person at the table uses it on a phone. No accounts, no sign-in.
  - Inputs: bill, tip percentage (presets 10, 15, 20 % plus a custom value), number of people.
  - Shows the tip, the total, each person's share, and the rounding extra.
  - Each share is rounded up to the next cent, so the group never pays less than the total.
  - Done means: live at a public address, works on a phone, the maths has automated tests.
  - Name: Tip Split. No decision record for rounding up: it is easy to change.
- **Out of scope:** uneven splits, currency choice (plain numbers with 2 decimals), saved history, any backend.
- **Still open:** none.
- **Date:** 2026-12-05
