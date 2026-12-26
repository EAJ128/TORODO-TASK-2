# Bug log

Write one row per bug you fixed. A "bug" is one root cause; one complaint can point to two bugs,
and two complaints can point to the same bug.

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
| --- | --- | --- | --- | --- | --- |
| 1 | C2 | No 11 pm slot on Saturday at Vijay Nagar, although the board says open till 12 | `src/slots.js`, `openHours`: it used only `venue.closes` and ignored `venue.lateClose` (Fri and Sat) | Use `lateClose.closes` when the date's weekday is in `lateClose.days` | `test/my-rules.test.js`: "section 1: Vijay Nagar has the 23:00 slot on Friday and Saturday only" |
| 2 | | | | | |

## The migration I added

File name, what it creates, and why a check in JavaScript alone could not stop double bookings.

## Replay results

- Self-check day 2026-11-28: paste the last line printed by `npm run replay -- data/replay-2026-11-28.jsonl`.
- Proof day 2026-12-05: paste the `fingerprint` line.

## One thing I learned

Two or three sentences.


## COMPLAINTS CORRECTION

**C2. Customer (Mehul), WhatsApp, 28 Nov**
> Your board at Vijay Nagar says "Fri-Sat open till 12". But the site does not show any 11 pm slot on Saturday. Is the board wrong?

=> I Corrected it by including the lateClose for friday and saturdays in slots.js


**C3. Owner, 29 Nov**
> I checked the money. A Thursday 5 pm game was charged Rs 800. 5 pm is peak, it should be Rs 1,400.

=> Corrected it by increasing the timing for peak pricing in pricing.js

**C5. Customer (Pooja), email, 28 Nov**
> I typed my number as +91 98xxx xxxxx and it said "Please give a valid 10-digit Indian mobile number". It is valid! It only worked when I removed +91.

=> Included a line in phone to accept +91 values but retuen only the standard 10 values
