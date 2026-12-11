// The 8 given tests. Do not change them. Add your own at the bottom.
function p(n) { return { name: "Patient " + n, phone: "0300-" + n }; }
function clinic(n) { const c = createClinic({ limit: 3 }); for (let i = 1; i <= n; i++) accepted(c.book(p(i)), "Booking " + i); return c; }
function statusOf(c, token) { const t = c.getTokens().find(x => x.token === token); return t ? t.status : "missing"; }

test("T1 (R1) The first patient gets token 1", () => {
  const r = clinic(0).book(p(1)); accepted(r); equal(r.token, 1, "Token");
});
test("T2 (R1) The second patient gets token 2", () => {
  const r = clinic(1).book(p(2)); accepted(r); equal(r.token, 2, "Token");
});
test("T3 (R2) The same phone cannot have two waiting tokens", () => {
  const c = clinic(1); refused(c.book(p(1))); equal(c.getTokens().length, 1, "Number of tokens");
});
test("T4 (R3) With a limit of 3, the fourth booking is refused", () => {
  const c = clinic(3); refused(c.book(p(4))); equal(c.getTokens().length, 3, "Number of tokens");
});
test("T5 (R4) Token 2 can be cancelled", () => {
  const c = clinic(3); accepted(c.cancel(2)); equal(statusOf(c, 2), "cancelled", "Status");
});
test("T6 (R3, R4) After token 2 is cancelled, the next booking gets token 4, not 2", () => {
  const c = clinic(3); refused(c.book(p(4)), "Booking when full"); c.cancel(2); const r = c.book(p(4)); accepted(r); equal(r.token, 4, "Token");
});
test("T7 (R5) Call next picks the lowest waiting token", () => {
  const c = clinic(3); c.cancel(1); const r = c.callNext(); accepted(r); equal(r.token, 2, "Token"); equal(statusOf(c, 2), "called", "Status");
});
test("T8 (R6) Nobody waiting gives a clear message", () => {
  refused(clinic(0).callNext());
});

// MY TESTS (write these after the client change)
// test("T9 (R8) ...", () => { ... });

test("T9 (R2) The same phone in another format cannot book a second waiting token", () => {
  const c = clinic(1); refused(c.book({ name: "Same phone", phone: "0300 1" })); equal(c.getTokens().length, 1, "Number of tokens");
});
test("T10 (R4) A called token cannot be cancelled", () => {
  const c = clinic(2); c.callNext(); refused(c.cancel(1)); equal(statusOf(c, 1), "called", "Status");
});
test("T11 (R3) Cancelled tokens do not count towards the limit", () => {
  const c = clinic(3); c.cancel(1); accepted(c.book(p(4))); equal(c.getTokens().length, 4, "Number of tokens"); refused(c.book(p(5)));
});
test("T12 (R7) Saved tokens are restored and numbering continues", () => {
  const c = clinic(2); const d = createClinic({ limit: 3, tokens: c.getTokens() }); equal(d.getTokens().length, 2, "Restored tokens"); equal(d.book(p(3)).token, 3, "Next token");
});

test("T13 (R8) A cancelled token can be deleted and leaves the list", () => {
  const c = clinic(3); accepted(c.cancel(2)); accepted(c.deleteToken(2));
  equal(c.getTokens().length, 2, "Number of tokens");
  equal(statusOf(c, 2), "missing", "Status");
});
test("T14 (R8) A waiting token cannot be deleted", () => {
  const c = clinic(2); refused(c.deleteToken(1));
  equal(c.getTokens().length, 2, "Number of tokens");
  equal(statusOf(c, 1), "waiting", "Status");
});
test("T15 (R8) Deleting the highest cancelled token frees that number again", () => {
  const c = clinic(3); accepted(c.cancel(3)); accepted(c.deleteToken(3));
  const r = c.book(p(4)); accepted(r);
  equal(r.token, 3, "Token");
});
