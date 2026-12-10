# Smart-Recovery clickable prototype

A static HTML/CSS prototype of the promise-to-pay journey. No backend, no database, no authentication. All data is fake (account `SR-1001`). A few lines of JavaScript (`script.js`) only show the variant named in the URL and check required fields.

**Open** `index.html` (customer portal) or `rep-start.html` (rep entry) in a browser.

Every screen has an annotation panel on the right with its story IDs, key data shown, rule, next step and branch outcome. Orange dashed "Simulate" buttons stand in for checks the prototype does not run (a failed identity match, `risk_flag`, a date outside the window, a timeout).

Story IDs are the ones in `submissions/jira.csv` (CLTBPKH keys in the panels). Step IDs (S, R, G, X) are from [to-be-outcomes.md](../../to-be-process/to-be-outcomes.md).

## Phasing

| Journey | Phase | Source |
|---|---|---|
| Rep entry (`rep-*.html`) | Phase 1, in the 45-point build | [phase_one_scope.md](../../phase_one_scope.md) section 1 |
| Customer portal (all other pages) | Phase 1b, target journey, not in the £85k build | [phase_one_scope.md](../../phase_one_scope.md) section 2c |

## Screens

| Screen | File | Stories | Next step and branches |
|---|---|---|---|
| Landing page | `index.html` | No dedicated story. Nearest MSG-06, AV-01 | Start: Identity verification |
| Identity verification | `verify.html`, `verify-retry.html` | AV-01, MSG-01 | Match: Account confirmed. Fail twice: Routed (AV-02) |
| Account summary (minimal) | `account.html` | AV-01, RTE-02 | `risk_flag` N: Choose next action. Y or unreadable: Routed |
| Choose next action | `choose.html` | PTP-02, RTE-03, RTE-04 | Promise: Promise to pay. Dispute, complaint or hardship / something else: Routed |
| Promise to pay (customer) | `promise.html` | PTP-03, PTP-05, RTE-05, RTE-06, RTE-09 | Valid date: Confirmation. No date: error. Outside window / talk to a person: Routed. Timeout: Abandoned |
| Confirmation | `confirmation.html` | VIS-01, PTP-06, PTP-07 | End of the main path |
| Routed to a representative | `routed.html?t=identity\|flag\|dispute\|else\|window\|person` | RTE-01, AV-02, RTE-02 to RTE-06, MSG-01 to MSG-03 | A rep takes the case with a context pack |
| Abandoned journey | `abandoned.html` | RTE-09, MSG-04 | Start again or talk to a person |
| Rep entry start | `rep-start.html` | PTP-04 | Opens the rep form |
| Promise form (rep) | `rep-form.html` | PTP-04, PTP-05, PTP-07, RTE-02, RTE-03 | Valid: Rep confirmation. Missing field / bad date: error. Flagged or option: Rep exit |
| Confirmation (rep) | `rep-confirmation.html` | PTP-06, PTP-07, RPT-05, RPT-03, NFR-01 | End of the Phase 1 main path |
| Rep exit | `rep-exit.html?t=flag\|dispute` | RTE-02, RTE-03 | Rep-led, no promise saved |

## Exception paths

- **Failed verification:** `verify.html` → `verify-retry.html` → `routed.html?t=identity` (AV-02).
- **Flagged account:** `account.html` → `routed.html?t=flag`; rep side `rep-form.html` → `rep-exit.html?t=flag` (RTE-02, RTE-03).
- **Dispute, complaint or hardship:** `choose.html` → `routed.html?t=dispute`; rep side `rep-form.html` → `rep-exit.html?t=dispute` (RTE-03).
- **Something else, date outside window, talk to a person:** `routed.html?t=else|window|person` (RTE-04, RTE-05, RTE-06).
- **Abandoned journey:** `promise.html` → `abandoned.html` (RTE-09, MSG-04). The attempt is logged with the step reached. No rep case is created, as the story says.

## Not in the prototype, by decision

- Payment-plan flow (SS-04): excluded by the scope. An ineligible case ends in a hand-off to a rep (X4).
- Balance and status view (VIS-04, Phase 2). The account screen shows the reference only.
- Team leader list and weekly summary (RTE-07, RTE-08, RPT-01): not among the requested screens.

## Values left undefined

The date window (A3), inactivity timeout (A4), portal owner rule (A5), rep verification method (A2) and the status list are not defined in the case materials. The prototype uses no numbers for them.
