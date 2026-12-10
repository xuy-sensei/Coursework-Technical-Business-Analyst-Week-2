# Smart-Recovery clickable prototype

A static HTML/CSS prototype of the promise-to-pay journey. No backend and no database. All data is fake (accounts `SR-1001`, `SR-1002`, `SR-1003`). `script.js` holds the fake accounts and test logins, checks the login fields, keeps the state for one browser tab (`sessionStorage`) and builds the account summary and interaction history. Nothing is real authentication: the test logins sit in client-side code and are for demo only.

**Open** `index.html` (customer portal) or `rep-login.html` (rep entry) in a browser.

Every screen has an annotation panel on the right with its story IDs, key data shown, rule, next step and branch outcome. Pages with a login or verification step also show a **Test logins** box in the panel. Orange dashed "Simulate" buttons stand in for checks the prototype does not run (a timeout, a customer leaving part-way).

Story IDs are the ones in `submissions/jira.csv` (CLTBPKH keys in the panels). Step IDs (S, R, G, X) are from [to-be-outcomes.md](../../to-be-process/to-be-outcomes.md). Where no story exists, the panel says so and leaves the ID blank.

## Test logins

| Use | Account reference | Date of birth | Result |
|---|---|---|---|
| Customer or caller | `SR-1001` | 14 March 1985 | Verifies, risk_flag N, plan dropdown shown |
| Customer or caller | `SR-1002` | 2 November 1979 | Verifies, risk_flag Y: customer routed to a rep, rep form does not open |
| Customer or caller | `SR-1003` | 23 July 1990 | Verifies, risk_flag N, different balance and dates |
| Rep | Staff ID `REP-01` | Password `demo-pass` | Signs in |

Any other values fail. Two failures in a row hand the case to a rep (customer) or end the call path (rep). The attempt count survives a refresh. Use **Reset demo data** on `index.html` or `rep-login.html` to clear the history, attempts and saved promises.

## Phasing

| Journey | Phase | Source |
|---|---|---|
| Rep promise form and confirmation (`rep-form.html`, `rep-confirmation.html`, `rep-exit.html`) | Phase 1, in the 45-point build | [phase_one_scope.md](../../phase_one_scope.md) section 1 |
| Rep sign-in, caller verification and rep account summary (`rep-login.html`, `rep-start.html`, `rep-account.html`) | Phase 1b, shown as normal screens | AV-03, AV-04, VIS-03 |
| Customer portal (all other pages) | Phase 1b, target journey, not in the £85k build | [phase_one_scope.md](../../phase_one_scope.md) section 2c |

## Screens

| Screen | File | Stories | Next step and branches |
|---|---|---|---|
| Landing page | `index.html` | No dedicated story. Nearest MSG-06, AV-01 | Start: Identity verification |
| Identity verification | `verify.html`, `verify-retry.html` | AV-01, MSG-01 | Match, risk_flag N: Account summary. Match, risk_flag Y: Routed (flag). Fail twice: Routed (AV-02) |
| Account summary (customer) | `account.html` | VIS-04, AV-01, RTE-02. Plan dropdown and customer history view: no story | Plan chosen: Plan confirmation. Continue: Choose next action |
| Payment plan confirmation | `plan-confirmation.html` | None (SS-04 is an opportunity, not a story) | Back to the account |
| Choose next action | `choose.html` | PTP-02, RTE-03, RTE-04 | Promise: Promise to pay. Dispute, complaint or hardship / something else: Routed |
| Promise to pay (customer) | `promise.html` | PTP-03, PTP-05, RTE-05, RTE-06, RTE-09 | Valid date: Confirmation. No date: error. Outside window / talk to a person: Routed. Timeout: Abandoned |
| Confirmation | `confirmation.html` | VIS-01, PTP-06, PTP-07 | End of the main path |
| Routed to a representative | `routed.html?t=identity\|flag\|dispute\|else\|window\|person` | RTE-01, AV-02, RTE-02 to RTE-06, MSG-01 to MSG-03 | A rep takes the case with a context pack, which is logged in the history |
| Abandoned journey | `abandoned.html` | RTE-09, MSG-04 | Start again or talk to a person |
| Rep sign-in | `rep-login.html` | None | Signed in: caller verification |
| Caller verification | `rep-start.html` | AV-03, AV-04, PTP-04 | Match: Account summary (rep). Fail twice: Rep exit (identity) |
| Account summary (rep) | `rep-account.html` | VIS-03, AV-04. Balance and dates for reps: no story | Opens the rep form |
| Promise form (rep) | `rep-form.html` | PTP-04, PTP-05, PTP-07, RTE-02, RTE-03 | Valid: Rep confirmation. Missing field / bad date: error. Flagged or option: Rep exit |
| Confirmation (rep) | `rep-confirmation.html` | PTP-06, PTP-07, RPT-05, RPT-03, NFR-01 | End of the Phase 1 main path |
| Rep exit | `rep-exit.html?t=identity\|flag\|dispute` | AV-03, AV-04, RTE-02, RTE-03 | Rep-led, no promise saved |

## Account summary and interaction history

- **Customer summary:** outstanding balance, payment due date, last allowed date for a promise to pay, status. A payment-plan dropdown (3 months, 6 months, 1 year, with the monthly amount) shows only for `risk_flag` = N. A flagged account is routed to a rep before this page, so it never shows a balance or plan.
- **Rep summary:** the same fields plus `risk_flag`, which is never shown to the customer.
- **Interaction history:** one list per account, shown to both the customer and the rep. It records logins (including failed ones), context packs sent, caller verification, promises, plan choices, rep-led exits and abandoned sessions. Entries for flagged and dispute cases are worded neutrally (MSG-03).
- The last allowed promise date is a demo value per account. The date inputs on both promise forms enforce it. A date after it, or in the past, is treated as outside the window.

## Exception paths

- **Failed verification:** `verify.html` → `verify-retry.html` → `routed.html?t=identity` (AV-02). Failed logins appear in the history.
- **Failed caller verification (rep):** `rep-start.html` (two tries) → `rep-exit.html?t=identity` (AV-03).
- **Flagged account:** customer login for `SR-1002` → `routed.html?t=flag`; rep side `rep-account.html` → `rep-form.html` → `rep-exit.html?t=flag` (RTE-02, RTE-03).
- **Dispute, complaint or hardship:** `choose.html` → `routed.html?t=dispute`; rep side `rep-form.html` → `rep-exit.html?t=dispute` (RTE-03).
- **Something else, date outside window, talk to a person:** `routed.html?t=else|window|person` (RTE-04, RTE-05, RTE-06).
- **Abandoned journey:** `promise.html` → `abandoned.html` (RTE-09, MSG-04). The attempt is logged with the step reached. No rep case is created, as the story says.

## Not in the prototype, by decision

- Payment-plan pricing and rules (SS-04): the dropdown and confirmation are a demo. There are no fees, interest, affordability check or Compliance screening, and no story yet. A case that is not plan-eligible is handed to a rep (X4).
- Status values: the status text is a demo, the list is not agreed.
- Team leader list and weekly summary (RTE-07, RTE-08, RPT-01): not among the requested screens.
- Real sign-in, lock-out and password rules for reps.

## Values left undefined

The date window (A3), inactivity timeout (A4), portal owner rule (A5), rep verification method (A2) and the status list are not defined in the case materials. The last allowed promise dates, the caller check (account reference and date of birth) and the status text in the prototype are demo stand-ins. The prototype uses no timeout number.
