# spec.md: WHAT we are building

## Goal
A small clinic runs for one day at a desk. Patients crowd the desk and argue about their turn. We build a single page that hands out token numbers, calls the next patient in a fixed order, and shows everyone their place and status.

## Features
- **Book a token**: enter a name and a phone number, get the next token number.
- **Cancel a token**: cancel a token that is still waiting.
- **Delete a cancelled token**: remove a cancelled token from the list for good.
- **Call the next patient**: mark the lowest waiting token as called.
- **Show all tokens**: one list with token number, name, phone and status (waiting, called or cancelled).
- **Keep the data**: the list survives a page refresh.
- **Clear messages**: every refused action shows a clear reason and changes nothing.

## Rules
- **R1**: A booking needs a name and a phone number. Tokens start at 1 and go up by 1.
  - Name and phone are trimmed; both must be non-empty.
  - The phone must contain at least one digit (the given tests use short numbers like "0300-1").
  - The next token number is the highest token number in the list plus 1. It is 1 when the list is empty.
  - A cancelled number is never reused while its record exists. Deleting a cancelled token (R8) erases the record, so that number can be issued again.
- **R2**: One phone number cannot have two waiting tokens. After being called or cancelled, the patient can book again.
  - "Same phone" compares digits only, so `0300-1234567` and `0300 1234567` are the same number.
- **R3**: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
  - The limit counts tokens with status waiting or called; cancelled tokens are excluded.
  - The limit is a property of the clinic instance; the page creates one clinic for the day with a limit of 20.
- **R4**: Only a waiting token can be cancelled. A cancelled number is never used again.
  - Cancelling a token that does not exist, or one that is already called or cancelled, is refused.
- **R5**: "Call next" picks the lowest waiting token and marks it called.
  - If no token is waiting, the action is refused.
- **R6**: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
  - A refused action returns `{ ok: false, error: "clear message" }` and leaves the token list exactly as it was.
- **R7**: The data is still there after refreshing the page.
  - After every successful action the page saves the token list, and on load it restores it.
- **R8**: A cancelled token can be deleted. Deleting removes the token from the list for good.
  - Only a token with status cancelled can be deleted. A waiting, called or missing token is refused.
  - Deleting a cancelled token does not change the count toward the limit, because cancelled tokens never counted.
  - A deleted token disappears from the page and from saved data, so it is still gone after a refresh.
  - Because the next number comes from the highest token in the list, deleting the highest-numbered cancelled token lets that number be issued again. This is intended: cancel keeps the record, delete erases it.

## Edge cases
- **Empty name** → refused, "Please enter a name."
- **Empty phone** → refused, "Please enter a phone number."
- **Phone with no digits** → refused, "Please enter a valid phone number."
- **Phone already has a waiting token** → refused, naming the token that phone already holds.
- **Booking when the limit is reached** → refused, telling the patient the clinic is full for the day.
- **Cancel a token number that does not exist** → refused, "That token does not exist."
- **Cancel a token that is already called or cancelled** → refused, stating the current status.
- **Delete a waiting or called token** → refused, "Only a cancelled token can be deleted."
- **Delete a token number that does not exist** → refused, "That token does not exist."
- **Delete the highest-numbered cancelled token** → allowed; the next booking gets that number back.
- **Call next with nobody waiting** → refused, "Nobody is waiting."
- **Saved data missing on first load** → start with an empty list and no error.
- **Saved data corrupt or not a list** → start with an empty list instead of crashing.
- **Very long name** → accepted and shown as entered; not truncated in the rules.
- **Token numbers typed by the desk** → the cancel action takes a token number; text that is not a whole number is refused.

## Not included
- Login, accounts or roles.
- SMS or any notification.
- Automatic new day or reset: this version is for one day only.
- Booking on behalf of more than one day, history, or reports.
- Editing a booking after it is made.
- Multiple clinics or multiple desks.
- Undo or a trash bin for deletion: a deleted token is gone.

## Change log
- Version 1: first version. Rules R1–R7 as above.
- Version 2: rule R8 added (delete a cancelled token). R1 now numbers from the highest token in the list, so deleting the highest cancelled token frees that number. Nothing else changed.
