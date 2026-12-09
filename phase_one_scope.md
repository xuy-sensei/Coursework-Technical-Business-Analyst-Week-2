# Phase 1 scope: Smart-Recovery

Built from the ROI ranking ([opportunities_model.md](./opportunities_model.md), [opportunities_scenarios.md](./opportunities_scenarios.md)), the ADKAR risks ([ADKAR.md](./ADKAR.md)) and the prerequisites in [ss_candidate_table.md](./ss_candidate_table.md) and [pain_point_register.md](./pain_point_register.md).

Phase 1 is rep-entered promise capture with its controls: five capabilities, sized at 43 points against a 45-point cap that stands for one 3-month build (A-05, FA-11). Customer entry through the portal is Phase 1b, funded after the pilot (section 2c). Everything else is deferred in section 2. Sizes and the cut are in [user-story-to-be-process.md](./user-story-to-be-process.md), Estimates.

## 1. Included

| # | Capability | Why it is in |
|---|---|---|
| 1 | **SS-03 Promise-to-pay capture with date.** A promise cannot be saved without a date. It writes to the legacy system, and the spreadsheet is fed from it, so nothing is typed twice. It confirms the promise on screen to the rep. In Phase 1 it is filled out by reps taking a promise from a customer on a call, with the same form and rules the portal will use. Customer entry through the portal is Phase 1b (section 2c). | Best ROI: 1,387% base, 551% at half the uplift, payback 0.5 months. Medium build (£85k). It fixes PP-12 and PP-13 and removes about 101 h a month of reconciliation. |
| 2 | **PF-01 Enforced follow-up ownership (minimal).** Every open promise has a next action, due date and named owner. Team leaders see overdue and no-owner follow-ups and can reassign the owner. The owner then records the next action and due date. Chasing the owner is a conversation, not a system feature. To confirm with Gareth (A6). | PF-01 is the prerequisite for SS-03: promised dates must be recorded and honoured internally first. 15% of follow-ups have no date (B-03). |
| 3 | **Single status list for promise fields only.** The agreed status codes cover promise and follow-up status, and nothing else. | This is a narrow slice of PF-02. It stops the legacy system and the spreadsheet disagreeing on promises (PP-14) without cleaning the whole export. |
| 4 | **Moved to Phase 1b: "talk to a person" route with case context.** It is customer-facing, so it arrives with the portal (section 2c). | Mitigates the top customer ADKAR risk. That risk does not arise until customers use the portal. |
| 5 | **Screening of `risk_flag` = Y accounts (16%).** Flagged accounts get a rep-led path, not the promise form. Applied on the rep form in Phase 1. | Compliance's main concern is a vulnerable customer reaching automation. This is an exclusion rule, built as a simple check. |
| 6 | **Pilot with a control group and a weekly rep summary.** The summary shows promises captured, reconciliation hours saved and cases routed rep-led. Same-day re-contacts and context packs follow in Phase 1b. | Tests the Low-confidence uplift before more spend. Gives reps proof the new process works (Reinforcement). |

## 2. Excluded, with reasons

### 2a. Deferred for time

These were in the earlier draft. They are worth doing but may not fit the 3-month build alongside the five capabilities above.

| Item | Time reason | Revisit when |
|---|---|---|
| **Confirmation of promises by email** | On-screen confirmation comes with SS-03. Email adds a templating, sending and testing step to a build with no spare time. | Right after go-live, as a small release in the pilot period. |
| **Full audit trail for promises** | Phase 1 relies on the record's own date, user and owner. A single log across both systems needs PF-02, which is not in this window. | With PF-02 in Phase 2. Compliance should agree this gap early. |
| **SS-01 internal read-only status view for reps** | Needs a single contact record (PF-02), so it cannot be built in this window. Modelled ROI is -95%. | After PF-02. |
| **PF-03 Fixed outcome codes for contact logging** | No priced benefit. It would take build and training time from SS-03. | Phase 2, ahead of SS-04 sizing. |
| **Rep workshop on which cases stay rep-led** | It is cheap but sits before build and would delay the start. Reps' views are gathered through the pilot champions instead. | Hold it before SS-04 design, where the rep-led boundary matters most. |

### 2c. Phase 1b: customer entry and its extras

Cut to keep Phase 1 inside the 45-point cap. About 62 points, so roughly £117k and 8 more sprints at the rate the cap implies. Not in the £85k. Fund it after the pilot shows uplift. All of it is in the P2 stories.

| Item | Reason it is not in Phase 1 | Revisit when |
|---|---|---|
| **Customer portal entry:** identity check at entry, customer promise form, on-screen confirmation, customer messaging | The measured pain sits in promises that reps record, so rep entry carries the evidence-backed benefit. Customer entry adds a channel and the heaviest controls. About 31 points. | After the pilot shows uplift and Daniel has signed off the identity check (A1). |
| **"Talk to a person" route, context pack and the X1, X4, X6 exits** | They exist only to protect customers on the portal. | Before any customer sees the portal. |
| **Rep verification gate (AV-03)** | Current rep verification is not documented (A2). A gate built around an unknown method is premature. | When Gareth documents current practice and Daniel signs it off. |
| **Rep follow-up view and recording (VIS-02, PTP-08)** | Reps use the legacy system's existing follow-up function. The team leader list is what PF-01 needs. | With the portal, so customer and rep follow-ups share one view. |
| **Compliance exit counts, abandonment count, baseline re-measure (RPT-06, RPT-02, RPT-04)** | Not needed to start the pilot. Compliance counts are needed before wider rollout. | With the portal. RPT-06 before wider rollout. |
| **Accessibility and response-time standards (NFR-02, NFR-03), returning-customer message and portal awareness (MSG-04, MSG-06)** | Customer-facing and not named in the earlier scope. | With the portal. |

### 2b. Excluded for cost, risk or missing prerequisites

| Item | Reason | Revisit when |
|---|---|---|
| **SS-04 Plan selection** | Highest cash benefit (£2.2m base), but a large build (£170k, Low confidence), and it needs a rule for straightforward cases (PF-05) and compliance sign-off on screening. | After the SS-03 pilot clears break-even (about 0.14% uplift, about £11,400 a month) and PF-05 and compliance are agreed. About month 7. |
| **SS-05 Online payment** | ROI -99%. No uplift from finance. Highest cost for the weakest evidence. Needs a payment provider integration and a status model that keeps history. | After PF-02 is complete and finance gives an uplift or a cost case. |
| **SS-02 Balance and status lookup** | No priced benefit. Customers would see statuses staff do not trust yet. | After PF-02 delivers one status vocabulary and clean data. |
| **Hardship, vulnerable, legal, complaint and disputed cases (G2)** | Hardship cannot be told apart from avoidance, and a wrong call is a regulatory breach (SN-069, SN-006). | Phase 2 or later, once PF-04 and a triage rule exist. Not planned for self-service. |
| **Specialist routing and triage (T16, G8, PF-05)** | Straightforward and specialist cases cannot yet be told apart. Needs rules, data and compliance approval. | After PF-05. |
| **Non-standard plans and broken-promise decisions** | Needs negotiation and judgement. Reps decide whether to re-chase, reset or escalate. | Stays rep-led. |
| **PF-04 Hand-off protocol for neighbouring teams** | Specialist teams' internals are out of scope. Phase 1 only keeps flagged cases out of the portal. | With SS-04. |
| **Full PF-02 data clean-up (de-duplication, whole-export statuses) and PF-05 contact prioritisation** | Large, no direct priced benefit, and not needed to capture a dated promise. | Phase 2. |

## 3. Assumptions that must be true

1. **The finance uplift holds.** A promise with a date raises recoveries by about 2.5% (FA-08, Low confidence). Break-even is about 0.14%.
2. **A pilot can be run against a control group** for 2 to 3 months, and finance can report monthly recoveries for both.
3. **Build is about 3 months and £85k** (FA-11, medium complexity). Phase 1 is sized at 43 points against a 45-point cap, which implies about 7.5 points a sprint over 6 sprints. The build team has to confirm the sizes and that rate. The 50% benefit in months 4 to 6 is an own estimate, not a finance figure. The ROI model has not been rerun for rep-first delivery or for the Phase 1b cost.
4. **Promise capture can write to the legacy system through an interface or API.** Writing to both systems until PF-02 is done is acceptable.
5. **Promises without a date are the main gap.** The tracker shows 16% of promises with no date. This is a sample (3,214 of 3,246 accounts, 9.5 weeks), so it needs validating.
6. **Enough customers will use it (Phase 1b).** About 40% want control (SN-099), but awareness is low (SN-017), so a communication step is needed.
7. **Reps will follow the new date rule** and stop keeping the spreadsheet as the main record. Time freed is capacity, not cash savings.
8. **The `risk_flag` field is accurate enough** to screen out vulnerable customers.

## 4. Dependencies and constraints

| Item | Type | Why it matters |
|---|---|---|
| **Compliance approval of the To-Be map and screening rules** | Dependency (critical) | Without it, go-live is delayed or late controls are added. Share the map early with decision points and escalation rules. Agree compliance metrics for the pilot. |
| **Legacy data quality** | Constraint | The export has 32 duplicate account IDs, 69 blank statuses and mixed status spellings (PP-01). Mixed date formats (dd/mm/yyyy and ISO) break date checks. Promise data must be clean at the point of entry. |
| **Identity check at portal entry** | Dependency (compliance), Phase 1b | Not one of the five Phase 1 capabilities. It is needed before a customer can record a promise on the portal (S2, S3), so it arrives with the portal. A failed check routes to a rep, who verifies the customer (R2, method unvalidated until Gareth confirms). The case then rejoins the same promise form and date rule (X1). It is a simple rule-based check: account reference plus one identifier, two tries. Daniel signs it off as the control. In Phase 1 a rep verifies a caller by current practice (A2). |
| **Legacy system access** | Dependency | Needs write access for promise records. Reps were burned by the last system update (SN-084), so changes need testing and a rollback plan. |
| **Agreed status definitions** | Dependency | Needed to stop "resolved" in one system being "in progress" in another. |
| **Rep participation** | Dependency | Champions and a parallel pilot. Without them, spreadsheets and phone contact continue alongside the portal. |
| **Finance reporting** | Dependency | Uplift can only be proven with a monthly recovery figure and a control group (it is not measured today). |
| **Budget cap** | Constraint | £85k build and £17k a year to run, held as a 45-point cap on Phase 1. High-complexity items are not affordable or defensible in Phase 1. |
| **Regulatory limits** | Constraint | Vulnerable, disputed and legal cases cannot be handled by the promise form or the portal. |

## 5. Why this scope is credible

Phase 1 is built around SS-03, the top-ranked opportunity: 1,387% ROI in the base case, 551% in the conservative case, and payback in about a month. It costs £85k with a medium, rules-based build, and it removes about 101 hours a month of double entry and fixes the 15% of follow-ups with no date. PF-01 and a narrow status list are added because SS-03 cannot work without them. SS-04, the second-ranked opportunity, is held back because its build is twice the cost, its rule for straightforward cases is not agreed, and it depends on compliance sign-off. SS-01, SS-02 and SS-05 do not pay back in any scenario.

The change risks are handled in the scope, not left to later. In Phase 1 the portal is not shown to customers, so the top customer risk (no route to a human) is deferred with the portal and the "talk to a person" route has to be built before any customer sees it. The weekly summary and pilot champions address rep resistance, and the risk-flag screening and early compliance review address the compliance risk. The deferred items (the customer portal, email confirmation, a full audit trail, the rep workshop) are a known gap, and compliance should agree the interim audit position early. The main weakness is that almost all of the benefit rests on a Low-confidence finance uplift, and the ROI model has not been rerun for rep-first delivery. The control-group pilot tests this before SS-04 or Phase 1b is funded, and the scope stops if the uplift falls below break-even.
