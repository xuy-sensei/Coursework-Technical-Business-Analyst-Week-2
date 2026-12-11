# To-Be process map: measurable outcomes

Map: [to-be-process-map.bpmn](./to-be-process-map.bpmn) (image: [to-be-process-map-phased.png](./to-be-process-map-phased.png), coloured by phase). It replaces the As-Is map (`as-is-process-map.bpmn` in the Week 1 repo) for the promise-to-pay journey only. Pain points (PP-xx) are in `pain_point_register.md` in the Week 1 repo. Scope is [phase_one_scope.md](../phase_one_scope.md). The map's step IDs (S, R, X, G, O) are the keys for Jira stories.

**Lanes:** customer, Smart-Recovery portal, collections representative, team leader / manager (the fourth lane is needed for manager intervention, X5).

## Outcomes annotated on the map

| ID | Step | Outcome | Measure (baseline, Week 1) | Week 1 pain point |
|---|---|---|---|---|
| O1 | S8 Save once | **Less admin.** A promise is saved once to the legacy system and the spreadsheet is fed from it. No re-typing. | About 101 h a month of reconciliation (B-02). Capacity released, not cash. | **PP-13** Typed twice |
| O2 | S7 No promise without a date | **Consistent follow-up.** A promise cannot be saved without a date. | 16% of promises have no date (192 of 1,195). Target: 0 for promises taken through the form. | **PP-12** Promise date not recorded |
| O3 | S8 Owner, next action, due date | **Consistent follow-up.** Every open promise has a named owner, a next action and a due date. | 15% of follow-ups have no date (B-03, about 675 a month). About 20% lost between shifts (SN-040; FA-06 says 14%). | **PP-17** No context or owner; PP-08 Follow-up date missing |
| O4 | S9 Single status list | **One status.** Promise status comes from one agreed list, so the legacy system and the spreadsheet stop disagreeing. | Count of distinct promise status codes falls to the agreed list. Mixed spellings today (PP-01). | **PP-14** Conflicting status |
| O5 | X1.1, X2.1, X4.1 Context pack | **Faster next action.** A rep gets the trigger, what the customer entered, the step reached and the time. Nobody asks again. | Share of routed cases with a context pack (target 100%). Time from routing to first rep action (not measured today; baseline in pilot). | **PP-17** Cases return with no context; PP-06 Customers repeat their story |
| O6 | X5.1 Overdue / no-owner list | **Faster next action.** An overdue or no-owner promise shows on the team leader's list the same day. | Overdue promises with no action, counted weekly. Cases stuck in "pending callback" for months today. | **PP-08**, **PP-12**, PP-17 |
| O7 | S11 Weekly rep summary | **Clearer reporting.** Promises captured, reconciliation hours saved and cases routed rep-led in Phase 1 (same-day re-contacts and escalated cases with context in Phase 1b), from one record. | Summary issued weekly and the numbers match the legacy system. This is a partial fix: the month-end reconciliation figures stay unreliable until PF-02. | PP-18 (part), **PP-13** |
| O8 | G2 `risk_flag` screen | **Control.** No flagged account sees the promise form. | 519 accounts (16%) flagged. Target: 0 of them offered the form. | PP-05 Vulnerable cases not treated differently |
| O9 | X6 Abandonment log | **Clearer reporting.** An abandoned attempt is logged with the step reached, not lost. | Abandoned attempts per week and where they stop. Not measured today. | **PP-12** |
| O10 | E1 Pilot vs control group | **Recovery.** About 2.5% uplift, about £200k a month at base. | Finance monthly recoveries, pilot vs control. Break-even about 0.14%. **Low confidence** (FA-08). | **PP-12**, PP-15 Broken promises restart the chase |

Bold pain points are the six on the As-Is map (PP-04, 12, 13, 14, 16, 17). **Not removed in Phase 1:** PP-04 (re-contact) and PP-16 (escalations pile up). Their fixes (SS-01/SS-02 and SS-04) are deferred.

## Where it follows the ROI ranking

The map is built around the top-ranked opportunity, SS-03 (ROI 1,387%, payback 0.5 months), plus its prerequisite PF-01 and the promise-only status list. SS-04 plan selection (ranked second, 1,082%) is deferred and so is not drawn, and neither is SS-01 / SS-02 account visibility (negative ROI, needs PF-02). The "ineligible payment-plan" path therefore ends in a hand-off to a rep. It does not offer a plan.

## Phasing: what is built in Phase 1

The map shows the target process and is coloured by phase: teal is Phase 1 and purple is Phase 1b, with the outline colour still showing the path type (see the legend on the map). Phase 1 builds the rep entry path only, to fit the 45-point cap (see [user-story-to-be-process.md](../user-story-to-be-process.md), Estimates). The customer portal entry is Phase 1b. Shared steps (S4 to S12, G2 to G5) are teal because Phase 1 builds them for reps and Phase 1b extends them to customers. In Phase 1 the rep path does not use the X4a and X4b exits: a bad date returns to the form (PTP-05) and "something else" is not offered. The image [to-be-process-map-phased.png](./to-be-process-map-phased.png) was rendered from the coloured map with bpmn.io, so it carries the bpmn.io watermark. Re-export from Camunda Modeler for a clean copy.

| Map element | Phase | Stories |
|---|---|---|
| Entry B: R1, R3, S4, G2, S6 to S9, E1. R2 stays a manual placeholder | 1 | PTP-04 to PTP-07, RTE-02 |
| S11 weekly rep summary: promises captured, reconciliation hours saved, cases routed rep-led (O7) | 1 | RPT-01 |
| X2, and X3 where the rep selects the option on the rep form | 1 | RTE-03 |
| X5 manager intervention (X5a, X5b, X5.1, X5.2) | 1 | RTE-07, RTE-08. The owner records the action in the legacy follow-up function |
| E1 pilot vs control group (O10) | 1 | RPT-03 |
| Entry A: S1 to S3, G1, S5, customer S6, S10 | 1b | AV-01, PTP-02, PTP-03, VIS-01 |
| X1 failed verification, X4 ineligible (X4a, X4b, X4c), X6 abandonment | 1b | AV-02 to AV-04, RTE-01, RTE-04 to RTE-06, RTE-09 |
| X3 where the customer selects the option on the portal | 1b | PTP-02, RTE-03 |
| Same-day re-contacts and context packs in the weekly summary | 1b | RPT-01 follow-on |

## Paths and triggers

| Path | Trigger (testable) | Ends |
|---|---|---|
| **Main, self-service** | Customer opens the portal (entry A, S1) **or** a rep takes a promise on a call (entry B: R1, or an X1 hand-off). Entry B passes rep verification (R2, placeholder) and opens the rep-entry form (R3). Both entries pass the same `risk_flag` screen (S4/G2), the same form (S6) and the same "no promise without a date" check (S7). | E1: promise captured, owned, followed up |
| **X1 Failed verification** (agent escalation) | Identity check fails twice at S3 (A1). About 13% of portal identity checks fail (323 of 2,541, portal events data). | Rep takes case (X1.2) and verifies the customer (R2, placeholder). Verified: rejoins the main path at R3, so the date is enforced. Not verified: ends with the rep, no promise taken (handling TBC, A2) |
| **X2 Compliance / legal exit, system trigger** | `risk_flag` = Y at G2. | Rep takes case (X2.2), rep-led, outside Phase 1 handling |
| **X3 Compliance / legal exit, customer trigger** | The customer (portal) or the rep (rep-entry form) selects the visible option "Dispute, complaint or hardship" (G3). Not free text. | Same exit as X2 |
| **X4 Ineligible / "can't take that online"** (agent escalation) | Three triggers, each with its own labelled arrow into X4.1: **X4a** customer picks "Something else" (G4); **X4b** date outside the allowed window (G5, A3); **X4c** customer presses "Talk to a person" on the form (boundary event on S6). | Rep takes case (X4.2) with the context pack |
| **X5 Manager intervention** | X5a: due date passed with no recorded action (timer on S12); X5b: a legacy open promise has no named owner. | Rep records next action, due date and owner; promise returns to normal follow-up |
| **X6 Abandonment** | Portal session inactive (A4). | Unsaved form discarded, attempt logged, nothing saved |

**Where self-service ends:** at the `risk_flag` screen (G2) and the "talk to a person" exits (X4). The X2/X3 exit is where vulnerable and disputed customers leave the portal. Compliance sees the exit but not the hardship or specialist steps behind it, which are a separate process that is not mapped.

**Which routed cases can enter a promise.** X2/X3 and X4 end in "rep takes case" steps (X2.2, X4.2) and never open the promise form. X1 is different: the customer may have a genuine promise, so after the rep verifies them (R2) it rejoins through entry B. That way an identity-failed promise still goes through the `risk_flag` screen and the "no date, no save" rule (S4, S6, S7), and PF-01 has no gap. Entry B covers two cases: a customer on a call who offers a promise date (R1), and an identity-failed hand-off (X1.2).

**Context pack (rep case):** account, trigger (X1, X2, X3 or X4a/b/c), what was entered, step reached, channel (portal or call), time, `risk_flag`.

## Assumptions and open points

| ID | Assumption | Who confirms |
|---|---|---|
| A1 | An identity check at portal entry (account reference plus one identifier, two tries) is a rule-based gate. It is **not a listed Phase 1 capability**, so it is shown as a dependency (S2, S3) and listed in the scope doc's dependencies. Daniel's sign-off is the control. | Daniel (compliance-relevant) |
| A2 | **Unvalidated.** How reps verify a customer on a call today, and what they do when it fails, is not documented in the case materials. R2 is a placeholder (yellow on the map) and the "not verified" end has no defined handling. Nothing is assumed about the method. | Gareth confirms current practice; Daniel signs off as the control |
| A3 | The allowed promise-date window is not defined in scope. No number is used. Proposed owner: Amina Rahman, agreed with compliance. | Amina, compliance |
| A4 | The inactivity timeout is not defined. No reminder is sent (email is deferred). | Build team |
| A5 | A promise cannot be saved without a named owner, so new records never lack one. The no-owner case (X5b) catches **legacy records**. The rule that picks the owner for a portal promise is not defined. | Gareth |
| A6 | Overdue means the due date has passed with no recorded action, with no grace period. Team leaders can reassign and chase. | Gareth |
| A7 | `risk_flag` is accurate enough to screen out vulnerable customers (scope assumption 8). | Compliance |
| A8 | "Dispute, complaint or hardship" is a visible, selectable option in the portal and the rep-entry form. | Build team |

Also assumed: logging abandoned attempts (X6) adds a line to the Phase 1 weekly summary. Sign-off wanted from Daniel on A1 and on the X2/X3 exit.

## Draft story for the identity check (S2, S3, G1, X1)

This draft is now story AV-01 (CLTBPKH-10) in the backlog, with its full acceptance criteria in [user-story-to-be-process.md](../user-story-to-be-process.md) and `submissions/jira.csv`. The draft stays here so the map, the scope doc and the backlog stay aligned.

> **As a** customer opening the portal, **I want** to confirm who I am with my account reference and one identifier, **so that** only I can record a promise on my account.
>
> - Given a correct reference and identifier, when I submit, then I go to the `risk_flag` screen (S4).
> - Given two failed attempts, when the second fails, then self-service stops and a rep case is created with the context pack (X1.1).
> - Blocked until Daniel signs off the check as the control (A1).

## Draft story for the failed-check escalation (X1.1, X1.2, R2, G6, R3)

About 13% of portal identity checks fail (323 of 2,541 in `smart_recovery_portal_events.csv`). That is large enough to need its own acceptance criteria.

> **As a** representative picking up an identity-failed portal case, **I want** the context pack and a verification step before the promise form, **so that** a genuine promise is still captured with a date and the customer isn't asked to repeat themselves.
>
> - Given a portal case that failed identity twice, when it reaches the rep, then the case shows the trigger (X1), what the customer entered, the step reached and the time (X1.1, X1.2).
> - Given the rep verifies the customer (R2), when the customer offers a promise, then the rep opens the same rep-entry form (R3). The case passes the `risk_flag` screen (S4) and cannot be saved without a date (S7).
> - Given the rep cannot verify the customer, then no promise is saved, and the case ends with the rep with its context kept.
> - Blocked: the verification method (R2) and the handling when it fails are placeholders until Gareth confirms current practice and Daniel signs off (A2).

## Scope check

Not drawn, because Phase 1 excludes them: email confirmation of promises, plan selection (SS-04), online payment (SS-05), balance and status lookup (SS-01/SS-02), a full audit trail, fixed outcome codes (PF-03), the hand-off protocol for neighbouring teams (PF-04), triage and prioritisation (PF-05), and handling of hardship, vulnerable, legal, complaint and disputed cases. Confirmation is on screen only (S10).
