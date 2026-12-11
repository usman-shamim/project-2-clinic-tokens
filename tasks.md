# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [x] **Task 1 (R1–R7): Fill spec.md, plan.md and tasks.md.** Check: every heading is filled, no `( )` placeholders left, rule numbers match client-brief.md R1–R7.
- [x] **Task 2 (R1, R2, R6): `createClinic`, `book`, `getTokens` in logic.js.** Trim and validate name and phone (at least one digit), refuse a second waiting token for the same phone comparing digits only, next number = highest ever + 1. Check: T1, T2 and T3 pass in tests.html.
- [x] **Task 3 (R3, R6): Daily limit of 20.** Count only waiting and called tokens; refuse a booking when the count reaches the limit. Check: T4 passes with limit 3; manual: with 3 tokens booked, cancel one, the next booking is accepted.
- [x] **Task 4 (R4, R6): `cancel(token)` in logic.js.** Cancel only an existing waiting token; refuse a missing, called or cancelled one. Check: T5 and T6 pass — the next booking after a cancel gets token 4, not 2.
- [x] **Task 5 (R5, R6): `callNext()` in logic.js.** Mark the lowest waiting token called; refuse when nobody is waiting. Check: T7 and T8 pass, and a refused call leaves the list unchanged.
- [x] **Task 6 (R7): `index.html` and `ui.js`.** Booking form, Call Next button, per-row Cancel, message line; save after every success and restore on load; corrupt or missing saved data starts empty. Check: book 2, call next, cancel 1, refresh — the list is unchanged; with storage cleared the page loads with no console errors.
- [x] **Task 7 (R2, R4, R6): Add our own tests at the bottom of tests.js.** Phone written with spaces or dashes matches the same patient, cancelling a called token is refused, the limit ignores cancelled tokens. Check: every test passes, T1–T8 untouched.

## Change round: delete a cancelled token (R8)

- [x] **Task 8 (R8): Update spec.md, plan.md, tasks.md and AGENTS.md.** Add R8, the delete edge cases, the numbering consequence, `deleteToken(token)` in the plan and in AGENTS.md. Check: R8 written in spec.md and the change log; no code changed yet.
- [ ] **Task 9 (R8): Write two or more R8 tests at the bottom of tests.js.** One checks that deleting a cancelled token removes it, one that a waiting token cannot be deleted, one that deleting the highest cancelled token frees its number. Check: the new tests FAIL now, because `deleteToken` does not exist yet; T1–T12 still pass.
- [ ] **Task 10 (R8, R6, R7): Add `deleteToken(token)` to logic.js, a Delete button on cancelled rows in ui.js, and save after a delete.** Check: all tests pass; in the page, cancel then delete removes the row, and the row is still gone after a refresh.
- [ ] **Task 11 (R8): Simple UI pass with the design skill.** Real labels, visible focus, 44px targets, empty state, status not by color alone, table usable at 320px. Check: keyboard-only booking, calling and deleting work; page has no horizontal scroll at 320px.
