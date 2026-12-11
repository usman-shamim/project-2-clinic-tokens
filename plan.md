# plan.md: HOW we will build it

## Files
- **index.html** — the page: booking form (name, phone, Book button), a Call Next button, a message line, and the token list. Each cancelled row offers a Delete button; waiting rows offer Cancel. Loads `logic.js` then `ui.js` with normal script tags.
- **logic.js** — the rules only (R1–R8 logic). Holds no token state of its own outside the clinic object, touches no DOM and no localStorage.
- **ui.js** — reads the form, calls the clinic functions, renders the list, writes the message line, and saves/restores the token list with localStorage.
- **test-tool.js**, **tests.html**, **tests.js** — given, not changed. T1–T8 stay as written; our own tests are appended at the bottom of `tests.js` only.

## Data
One token:
```js
{ token: 1, name: "Ayesha", phone: "0300-1234567", status: "waiting" }
```
- `token`: whole number, starts at 1, only increases.
- `status`: `"waiting"`, `"called"` or `"cancelled"`.
- Saved as a JSON array under one localStorage key, `clinic-tokens-v1`.
- No counter is saved: the next number is the highest saved token number plus 1, or 1 when the list is empty. This is what keeps a cancelled number from being reused.
- The limit is not saved; `ui.js` creates the clinic with the fixed limit of 20.
- Deleting (R8) removes the token object from the list and from saved data. It is the only way a number can come back into use, because the next number is the highest token still in the list plus 1.

## Functions
| Function | Rules | Job |
| --- | --- | --- |
| `createClinic({ limit, tokens })` | R1, R3, R7 | Builds a clinic from saved tokens. `limit` defaults to 20, `tokens` defaults to no tokens. |
| `book({ name, phone })` | R1, R2, R3, R6 | Validates input, checks the waiting token for that phone, checks the limit, then appends a waiting token. Returns `{ ok: true, token }`. |
| `cancel(token)` | R4, R6 | Finds the token; refuses if missing or not waiting; otherwise sets it cancelled. Returns `{ ok: true }`. |
| `callNext()` | R5, R6 | Takes the lowest waiting token, marks it called. Returns `{ ok: true, token }`; refuses when nobody waits. |
| `deleteToken(token)` | R8, R6 | Finds the token; refuses if missing or not cancelled; otherwise removes it from the list. Returns `{ ok: true }`. |
| `getTokens()` | R7 | Returns the tokens for display, as copies so the page cannot change the clinic's state. |

Every refusal returns `{ ok: false, error: "clear message" }` and changes nothing (R6).

How the page uses them:
- On load: read the saved list, `createClinic({ limit: 20, tokens: saved })`, render.
- After a successful book, cancel, call or delete: save `getTokens()` back to localStorage, then render.

## How we will test
- **Rules**: open `tests.html` in a browser. It loads `test-tool.js`, `logic.js` and `tests.js` and prints "N of N tests passed". The 8 given tests (T1–T8) and every test we add must pass before a task is marked done.
- **Our own tests**: appended at the bottom of `tests.js` — phone formatting counts as the same number, cancelling a called token is refused, the limit ignores cancelled tokens, a cancelled token can be deleted, a waiting token cannot, and deleting the highest cancelled token frees that number.
- **The page**: book two patients, call next, cancel one, then refresh. The list must look identical after the refresh, and no page errors in the console.
- **First run**: open the page with storage cleared; it must load empty with no errors.
