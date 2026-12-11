# User stories: Smart-Recovery To-Be promise-to-pay workflow

Source: [to-be-outcomes.md](./to-be-process/to-be-outcomes.md) and [to-be-process-map.bpmn](./to-be-process/to-be-process-map.bpmn) (step IDs S, R, G, X, E and outcomes O1 to O10). Scope: [phase_one_scope.md](./phase_one_scope.md). ROI: [opportunities_model.md](./submissions/markdown_files/opportunities_model.md). Adoption risks: [ADKAR.md](./ADKAR.md).

**Phasing.** The backlog is cut to fit a 45-point cap that stands for £85k and 3 months (see Estimates).
- **Phase 1 (P1):** rep-entered promise capture with its controls. 13 stories, 43 points.
- **Phase 1b (P2):** customer entry through the portal and everything only it needs, plus follow-up tooling, fuller reporting and quality extras. 24 stories, 62 points. Not in the £85k. Fund it after the pilot shows uplift.
- **Phase 2 (P3):** needs PF-02 or is deferred by the scope. 4 stories.

**Why rep entry first.** The measured pain (16% of promises with no date, about 101 hours a month of reconciliation, promises typed twice) comes from the tracker, which records rep activity. Rep entry carries the evidence-backed benefit and uses the same form and rules the portal will use later. Customer entry adds a channel and the heaviest controls (identity check, context packs, exits to a person).

`PF-02` (single contact record and clean data) is a Phase 2 programme item, not a story in this backlog.

---

## Epic: Access and verification

| Story ID | Title | User story | Business value | Dependencies | Priority |
|---|---|---|---|---|---|
| AV-01 | Confirm who I am at the portal | As a customer opening the portal, I want to confirm who I am with my account reference and one identifier, so that only I can record a promise on my account. | Protects accounts and gives Compliance a control they can sign off. Dependency in the scope doc, section 4 | None (blocked until Daniel signs off the check as the control, A1) | P2 |
| AV-02 | Hand over a failed identity check | As a customer who cannot be verified, I want my case passed to a representative, so that I can still get my promise recorded without starting again. | About 13% of portal identity checks fail (323 of 2,541). Without this exit those customers go back to calling | AV-01, RTE-01 | P2 |
| AV-03 | Verify a caller before taking a promise | As a collections representative on a call, I want the system to require that I have verified the customer before I open the promise form, so that I never record a promise against the wrong account. | Same identity control for the phone entry as for the portal | None (method TBC, A2) | P2 |
| AV-04 | Take a verification-failed case | As a collections representative picking up an identity-failed portal case, I want the context and a verification step before the form, so that a genuine promise is still captured with a date and the customer does not repeat themselves. | Recovers promises that would otherwise be lost. Removes the repeat-your-story pain (PP-06) | AV-02, AV-03, PTP-04 | P2 |

### Acceptance criteria for AV-01

- A customer who gives a matching account reference and identifier moves on to the `risk_flag` screen (S4).
- A customer gets two tries. After the second failure, self-service stops and a rep case is created (AV-02). A third try is not possible.
- The error message does not say which of the two values was wrong.
- Each attempt is recorded with the time and the result. The identifier itself is not stored in the log or in case notes.
- The two-tries limit cannot be bypassed by refreshing or reopening the page.
- Only the roles that need an identity result can see it.
- Not live until Daniel has signed off the check as the control (A1).

### Acceptance criteria for AV-02

- After the second failed check, the customer is told a representative will deal with it and the case is created at once.
- The case carries the context pack (RTE-01) with the trigger "identity check failed".
- The customer is not offered the promise form after a failed check.
- The case is counted in the weekly identity-failure figure (RPT-06).

### Acceptance criteria for AV-03

- The promise form cannot be opened from a call until the rep has recorded that the customer was verified.
- If the rep cannot verify the customer, no promise is saved and the case stays with the rep with its context kept.
- The verification outcome (verified or not) is recorded against the case with the rep's name and the time.

### Acceptance criteria for AV-04

- The rep sees the trigger, what the customer entered, the step reached and the time before contacting the customer.
- When the rep verifies the customer and the customer offers a promise, it goes through the same `risk_flag` screen and "no date, no save" rule as every other promise.
- When the rep cannot verify the customer, no promise is saved and the case stays with the rep with its context kept.
- The customer is not asked again for details already entered.

**Notes:** Map steps S1 to S3, G1, R1, R2, G6, X1.1, X1.2. All four stories are Phase 1b. In Phase 1 a rep verifies a caller by current practice, which is not documented (A2). R2 stays a placeholder until Gareth confirms current practice and Daniel signs it off. Nothing is assumed about the verification method.

---

## Epic: Account visibility

| Story ID | Title | User story | Business value | Dependencies | Priority |
|---|---|---|---|---|---|
| VIS-01 | See my promise confirmed | As a customer who has just made a promise, I want to see the date and details on screen, so that I know it was recorded. | Reinforces trust (customer ADKAR reinforcement gap) and cuts "did it work?" calls | PTP-03, PTP-06 | P2 |
| VIS-02 | See where each promise stands | As a collections representative, I want to see each of my open promises with its status, owner, next action and due date in one place, so that I do not carry follow-ups in my head or in a spreadsheet. | Fewer follow-ups lost between shifts (about 20% today, SN-040) | PTP-01, PTP-07 | P2 |
| VIS-03 | See contact history for an account | As a collections representative, I want a read-only view of who has contacted an account and what was said, so that we stop contacting the same customer twice. | Fewer duplicate contacts. Modelled ROI is -95% on its own, so it is an enabler | PF-02 (Phase 2) | P3 |
| VIS-04 | See my balance and status | As a customer, I want to see my balance and the status of my case, so that I do not have to call to find out. | Fewer repeat calls and one status story for customers. Modelled ROI is -100%, so not priced | PF-02, PTP-01 | P3 |

### Acceptance criteria for VIS-01

- The confirmation appears within the same session as the save and shows the promise date and the account reference.
- The confirmation only appears after the promise is saved. If the save fails, the customer sees that it was not saved and what to do next (NFR-01).
- The confirmation page tells the customer how to reach a person (RTE-06).

### Acceptance criteria for VIS-02

- Every open promise shows exactly one status from the agreed list (PTP-01), an owner, a next action and a due date.
- A rep sees only their own promises by default. A team leader can see the whole team's.
- The list and the legacy record always show the same status.

### Acceptance criteria for VIS-03

- A rep can see every contact on an account from one place, whichever rep or channel made it.
- The view is read-only.
- Not built until contacts sit in a single record (PF-02).

### Acceptance criteria for VIS-04

- A verified customer sees a balance and a status that match what a rep would see.
- A customer with `risk_flag` = Y is not shown the lookup and is routed to a rep (RTE-02).
- Not built until PF-02 delivers one status vocabulary and clean data.

**Notes:** VIS-03 and VIS-04 are SS-01 and SS-02. The scope defers them because they need PF-02. They are listed so the epic is complete. VIS-01 is map step S10. VIS-02 is S9 and S11. In Phase 1 a rep sees the result of a save in PTP-06 and works follow-ups in the legacy system's existing follow-up function.

---

## Epic: Promise-to-pay journey

| Story ID | Title | User story | Business value | Dependencies | Priority |
|---|---|---|---|---|---|
| PTP-01 | One status list for promises | As a team leader, I want every promise to carry one status from an agreed list, so that the legacy system and the spreadsheet stop disagreeing. | Fixes conflicting status (PP-14). Prerequisite for reliable reporting | None (list to be agreed with Operations and Compliance) | P1 |
| PTP-02 | Say what I want to do | As a customer who has passed the checks, I want to choose between making a promise, raising a dispute, complaint or hardship, or something else, so that I am sent to the right place straight away. | Stops customers being forced down a path that does not fit | AV-01, RTE-02, PTP-04 | P2 |
| PTP-03 | Give my promise date | As a customer, I want to enter the date I will pay, so that my promise is on record. | Adds the self-service channel to the SS-03 capture already live for reps | PTP-02, PTP-04 | P2 |
| PTP-04 | Record a promise taken on a call | As a collections representative, I want to record a promise a customer gives me on the phone in one form with fixed rules, so that every promise is captured the same way. | The core of SS-03: ROI 1,387%, payback 0.5 months. Reps record the promises where the measured pain sits | None (the rep verifies the caller by current practice, A2) | P1 |
| PTP-05 | No promise without a date | As a team leader, I want the system to refuse a promise that has no date, an unacceptable date or an account that does not exist, so that no promise sits in "pending callback" for months. | 16% of promises have no date today (192 of 1,195). Target: 0 | PTP-04 | P1 |
| PTP-06 | Save a promise once | As a collections representative, I want a promise saved once to the legacy system, with the spreadsheet fed from it, so that I never type it twice. | About 101 hours a month of reconciliation released (B-02). Capacity, not cash | PTP-05, PTP-01, NFR-01, legacy system write access (external dependency, scope section 4) | P1 |
| PTP-07 | Give every promise an owner and a due action | As a team leader, I want every promise saved with a named owner, a next action and a due date, so that nothing falls between shifts. | 15% of follow-ups have no date (about 675 a month). Prerequisite for SS-03 (PF-01) | PTP-06 | P1 |
| PTP-08 | Work the follow-up on time | As a collections representative, I want to see my follow-ups due and record what I did, so that each promise is followed up by its date. | Closes the loop: promise captured, followed up (E1). Drives the recovery uplift | PTP-07, VIS-02 | P2 |

### Acceptance criteria for PTP-01

- The list has one agreed set of values covering promise and follow-up status only. Anything else is out of scope.
- Every promise has exactly one status from the list. A free-text or blank status cannot be saved.
- The legacy record and the spreadsheet show the same status for the same promise.
- The count of distinct promise status codes falls to the agreed list after launch (RPT-04).

### Acceptance criteria for PTP-02

- The customer sees three visible options: promise to pay, dispute, complaint or hardship, and something else. None is free text.
- Choosing "promise to pay" opens the date step. The other two choices route to a rep (RTE-03, RTE-04).
- A customer cannot reach this screen without passing the identity check and the `risk_flag` screen.

### Acceptance criteria for PTP-03

- The customer enters a date and sees the date in full before submitting.
- The customer form uses the same fields and rules as the rep form (PTP-04, PTP-05).
- Pressing "talk to a person" is possible at any point on the form (RTE-06).
- The date is checked by PTP-05 before anything is saved.

### Acceptance criteria for PTP-04

- The form opens for an account only after it has passed the `risk_flag` screen (RTE-02).
- The record shows the promise was taken by phone, with the rep's name and the time.
- The form shows the option "Dispute, complaint or hardship". Selecting it routes the case as in RTE-03.
- The form carries the fields and rules in PTP-05 and PTP-07. Nothing can be saved by another route.

### Acceptance criteria for PTP-05

- A promise with no date cannot be saved. The person sees why.
- A date outside the allowed window cannot be saved. The person sees why. The window is set by Operations and Compliance (A3). A customer in Phase 1b is routed to a rep instead (RTE-05).
- A date typed in any accepted format is stored in one format. An impossible date is rejected.
- An account reference that does not exist is rejected.
- After launch, promises captured through the form with no date: 0.

### Acceptance criteria for PTP-06

- A promise is written to the legacy system once. The spreadsheet is updated from that record, with no separate typing.
- The rep sees the saved date and account reference only after the save succeeds. If the write fails, nothing is partly saved, the rep is told, and the case is flagged (NFR-01).
- A promise that is saved twice by mistake produces one record.
- Each saved promise records who entered it, the channel and the time.

### Acceptance criteria for PTP-07

- A promise cannot be saved without a named owner, a next action and a due date.
- A portal promise is given an owner by a rule agreed with Operations. Until the rule exists (A5, TBC), a portal promise with no owner appears on the team leader's no-owner list (RTE-07).
- Owner, next action and due date can be changed only by a rep or team leader. The record shows who last changed it and when (RPT-05).

### Acceptance criteria for PTP-08

- A rep sees each promise due today and overdue first.
- Recording the action requires a result and a new next action and due date, or the promise is closed with a status from the agreed list.
- When a promise has been reassigned by a team leader (RTE-08) or had no owner, its owner records the next action and due date (X5.2) before it counts as followed up.
- A promise with no recorded action by its due date appears on the team leader's list the same day (RTE-07).

**Notes:** PTP-04 to PTP-06 are the SS-03 build. PTP-01 and PTP-07 are the PF-01 and single-status prerequisites the scope says SS-03 cannot work without. The allowed date window is not defined (A3). The owner rule for portal promises is not defined (A5). Writing to the legacy system depends on write access, a test environment and a rollback plan from the legacy system owner (scope section 4, assumption 4). Broken-promise decisions (re-chase, reset, escalate) stay with reps and are not in this backlog. In Phase 1 the owner records the follow-up in the legacy system's existing follow-up function, so PTP-08 is Phase 1b.

### A weak version and a better version

- Weak story: "Add a date field to the promise form."
- Better story: PTP-05 above.
- Weak criteria: "Add a date picker", "Connect to the legacy API", "Show an error message".
- Better criteria: the outcomes under PTP-05. A tester can check each one, including the dateless and out-of-window cases.

---

## Epic: Routing and exception handling

| Story ID | Title | User story | Business value | Dependencies | Priority |
|---|---|---|---|---|---|
| RTE-01 | Send every routed case with its context | As a collections representative, I want every case routed to me from the portal to arrive with the trigger, what the customer entered, the step reached, the channel and the time, so that I never have to ask the customer again. | Faster next action (O5). Answers the rep concern that unsupported cases return with no context | None | P2 |
| RTE-02 | Keep flagged accounts out of the form | As a compliance officer, I want no account with `risk_flag` = Y to be offered the promise form, so that a vulnerable customer never reaches automation. | Control O8: 519 accounts (16%). Target: 0 offered the form. Removes the main compliance blocker | None (needs `risk_flag` accurate enough, A7) | P1 |
| RTE-03 | Take flagged and disputed cases out of the form | As a collections representative, I want a flagged account, or a customer who raises a dispute, complaint or hardship, taken out of the promise form and handled rep-led, so that a vulnerable or disputed customer never gets an automated promise. | Keeps vulnerable and disputed customers out of the promise path (PP-05). Evidence for Daniel's sign-off on the X2 / X3 exit | RTE-02, PTP-04 | P1 |
| RTE-04 | Route "something else" to a person | As a customer whose request the portal cannot take, I want to be told so and passed to a representative, so that I do not hit a dead end and give up. | Mitigates the top customer ADKAR risk: no route to a human | RTE-01, PTP-02 | P2 |
| RTE-05 | Route a date that is outside the window | As a customer whose promise date is outside the allowed window, I want a representative to take it, so that my promise is still considered. | Stops silent refusals and keeps the date rule firm | RTE-01, PTP-03, PTP-05 | P2 |
| RTE-06 | Talk to a person at any point | As a customer on the promise form, I want a "Talk to a person" option, so that I can leave self-service whenever it is not working for me. | Customers who cannot self-serve go to a rep, not back to calling without context | RTE-01, PTP-03 | P2 |
| RTE-07 | See overdue and ownerless promises | As a team leader, I want a list of promises that are overdue with no action, or that have no owner, so that I can act the same day. | Faster next action (O6). Ends cases stuck in "pending callback" for months | PTP-07 | P1 |
| RTE-08 | Reassign an overdue or ownerless promise | As a team leader, I want to reassign the owner of anything on the overdue or no-owner list, so that a named rep picks it up and records the next action. | Closes the manager intervention path (X5). Without a named owner, X5b promises have nobody to fix them | RTE-07 | P1 |
| RTE-09 | Handle an abandoned attempt | As a team leader, I want an abandoned portal attempt discarded cleanly and logged with the step reached, so that nothing half-saved reaches the records and we learn where customers stop. | Clearer reporting (O9). Where abandonment happens is not measured today | PTP-03 | P2 |

### Acceptance criteria for RTE-01

- 100% of cases routed from the portal (identity failure, flagged, dispute, "something else", date outside window, "talk to a person") have a context pack.
- The pack holds: account, trigger, what was entered, step reached, channel, time and `risk_flag`.
- The rep never has to ask the customer for something already in the pack.
- If part of the pack is missing, the case is still created and the missing item is shown as missing.

### Acceptance criteria for RTE-02

- The screen runs before the promise form, on the rep form and, in Phase 1b, on the customer entry.
- 0 accounts with `risk_flag` = Y are offered the promise form.
- A flagged account goes to RTE-03. In Phase 1b the customer is not told the reason in terms of a flag.
- If the `risk_flag` value cannot be read, the account is treated as flagged.

### Acceptance criteria for RTE-03

- A flagged account does not open the promise form. The rep is told the account is handled rep-led.
- A rep selecting the visible option "Dispute, complaint or hardship" saves no promise and marks the case rep-led. The option is not free text.
- Each exit is recorded with its trigger (flag or selected option), the rep and the time, so Compliance can count them (RPT-06).
- Handling after the exit is outside Phase 1. A customer choosing the option on the portal, and the context pack, arrive in Phase 1b (PTP-02, RTE-01).

### Acceptance criteria for RTE-04

- Choosing "something else" shows the "we can't take that online" message (MSG-02) and creates a rep case.
- The case carries the context pack and the trigger "something else".
- No promise is saved from this path.

### Acceptance criteria for RTE-05

- A date outside the window is not saved. The customer is told a representative will take it.
- The case carries the date entered and the trigger "date outside window".
- The rep can record a promise from this case only through the standard form (PTP-04).

### Acceptance criteria for RTE-06

- The option is visible on every step of the form.
- Pressing it stops the form, discards unsaved entries and creates a rep case with the context pack and the step reached.
- The customer sees a confirmation that a representative will contact them.

### Acceptance criteria for RTE-07

- A promise whose due date has passed with no recorded action appears on the list the same day, with no grace period (A6, to confirm).
- A legacy open promise with no named owner appears on the list.
- The list shows owner, status, due date and days overdue, and can be filtered by owner.
- A promise leaves the list once its owner has recorded a next action and a due date that has not passed (X5.2).

### Acceptance criteria for RTE-08

- A team leader can set a new owner on any promise on the list. The owner is required.
- Setting an owner does not clear the item from the list. It stays until the owner records the next action and due date.
- The record shows who made the change and when (RPT-05).
- The promise appears on the new owner's follow-up list.

### Acceptance criteria for RTE-09

- A portal session with no activity for the agreed time (A4, TBC) discards the unsaved form. Nothing is saved.
- The attempt is logged with the step reached and the time.
- An abandoned attempt creates no rep case and sends no reminder.

**Notes:** Map steps X1 to X6 and G2 to G5. In Phase 1 only X2 and X3 (on the rep form) and X5 are built. X1, X4 and X6 arrive with the portal in Phase 1b. X2, X3 and X4 never open the promise form. Hardship and specialist handling after the exit is a separate, unmapped process. **Team leader role at X5 (RTE-07, RTE-08):** the team leader sees the list and reassigns the owner (map X5.1, assumption A6). The owner records the next action and due date (map X5.2, rep lane) in the legacy system's existing follow-up function. Chasing the owner is a conversation, not a system feature. The scope doc, the map and these stories say the same. To confirm with Gareth (A6) before build.

---

## Epic: Reporting and audit trail

| Story ID | Title | User story | Business value | Dependencies | Priority |
|---|---|---|---|---|---|
| RPT-01 | Weekly rep summary | As a collections representative, I want a weekly summary of promises captured, reconciliation hours saved and cases routed rep-led, so that I can see the new process is working for me. | Clearer reporting (O7). Addresses rep resistance, the main adoption risk. Must be live at pilot start | PTP-06, PTP-07, RTE-03 | P1 |
| RPT-02 | Where customers give up | As an operations leader, I want a weekly count of abandoned attempts by the step reached, so that I can see where the portal loses customers. | Clearer reporting (O9). Gives a baseline that does not exist today | RTE-09, RPT-01 | P2 |
| RPT-03 | Compare pilot and control recoveries | As a finance partner, I want each promise tagged as pilot or control, so that I can split the monthly recoveries and prove or disprove the uplift before more is spent. | The 1,387% ROI rests on a Low-confidence 2.5% uplift. Break-even is about 0.14% | PTP-06 | P1 |
| RPT-04 | Re-measure the baselines | As an operations leader, I want the Week 1 baselines re-measured the same way after launch, so that benefits are shown against evidence. | Shows reconciliation hours, follow-ups with no date and status codes moving | PTP-06, PTP-01 | P2 |
| RPT-05 | Record who created and last changed each promise | As the Finance and Compliance Director (Daniel), I want every promise to show who created it, through which channel, when, its current owner, and who last changed it and when, so that I can check what happened and sign off the interim audit position. | Interim audit position the scope accepts (the record's own date, user and owner). Compliance approval is a critical dependency for go-live | PTP-06 | P1 |
| RPT-06 | Compliance view of exits | As the Finance and Compliance Director (Daniel), I want counts of identity failures, flagged accounts and customer-selected dispute, complaint or hardship exits, and of flagged accounts offered the form, so that I can see the controls working and sign off the X2 / X3 exit before wider rollout. | Agreed compliance metrics for the pilot (ADKAR mitigation). Evidence for Daniel's sign-off on the X2 / X3 exit | RTE-02, RTE-03, AV-02, RTE-01 | P2 |
| RPT-07 | One audit trail across both systems | As the Finance and Compliance Director (Daniel), I want a single log of promise and contact events, including every earlier owner, next action, due date and status, across the legacy system and the spreadsheet, so that I do not reconcile two sources to answer an audit question. | Removes the gap Compliance flagged (no single audit trail, SN-008). Replaces the interim position in RPT-05 | PF-02 (Phase 2), RPT-05 | P3 |

### Acceptance criteria for RPT-01

- A summary is issued weekly to each rep with three figures, each worked out as follows:
  - **Promises captured:** promises saved through the form that week.
  - **Reconciliation hours saved:** `spreadsheet_reconcile` time that week against the baseline of about 101 hours a month (B-02), by the same tracker query. Shown as capacity released, not cash.
  - **Cases routed rep-led:** exits recorded by RTE-03 that week.
- The numbers match the legacy system for the same period.
- The summary says clearly that month-end reconciliation figures stay unreliable until PF-02.
- A rep with no activity gets a summary stating zero, not a blank.
- Same-day re-contacts (accounts with 2 or more activities on the same day, B-04) and escalated cases with their context pack are added in Phase 1b. They are not "avoided", because avoidance needs a counterfactual.

### Acceptance criteria for RPT-02

- The count is weekly and split by step reached.
- Abandoned attempts also appear as a line in the weekly rep summary (RPT-01).
- Abandoned attempts are never counted as promises.

### Acceptance criteria for RPT-03

- Every promise records pilot or control group from the first one captured.
- Group membership cannot be changed after the promise is saved.
- Finance can split its monthly recoveries by group. Finance builds the comparison from its own monthly figure.
- The comparison states the break-even uplift (about 0.14%) next to the observed uplift.

### Acceptance criteria for RPT-04

- The same four checks used for the baseline are rerun: reconciliation hours (B-02), follow-ups with no date (B-03), re-contacts (B-04) and distinct promise status codes.
- Results are shown against the baseline for the same period length.
- Dates in different formats are handled before counting.

### Acceptance criteria for RPT-05

- Every promise shows its creator, channel (portal or call), the time it was created and its current owner.
- Every promise shows who last changed it and when. Earlier values are not kept in Phase 1 (RPT-07).
- Daniel can look up any promise by account reference and see these details without a developer.

### Acceptance criteria for RPT-06

- Counts are available weekly: identity failures, `risk_flag` exits, customer-selected dispute, complaint or hardship exits, other routed cases.
- "Flagged accounts offered the form" is shown, with a target of 0.
- Each exit can be traced to its case and context pack.
- Daniel receives the counts weekly and can open any exit's case without a developer.

### Acceptance criteria for RPT-07

- Promise and contact events from both systems appear in one log in time order.
- Every earlier owner, next action, due date and status of a promise is kept, with who changed it and when.
- Not built until PF-02.

**Notes:** RPT-05 is Daniel's interim audit position in Phase 1: the record's own date, user and owner (scope section 2a). He signs off the interim position and the X2 / X3 exit, so he is the named user of RPT-05, RPT-06 and RPT-07. In Phase 1 the exits he can count are the ones RTE-03 records. RPT-06 completes the picture in Phase 1b, before wider rollout. RPT-03 is P1 because group membership cannot be added after the fact. RPT-01 is P1 because it must be live when the pilot starts, and is cut to three figures to fit.

---

## Epic: Non-functional needs and customer messaging

| Story ID | Title | User story | Business value | Dependencies | Priority |
|---|---|---|---|---|---|
| NFR-01 | Write to the legacy system safely | As a team leader, I want a promise written to the legacy system without breaking or duplicating existing records, so that we can trust it and roll back if something goes wrong. | Reps were burned by the last update (SN-084). Protects adoption | Legacy system write access, test environment and rollback plan (external dependency, scope section 4) | P1 |
| NFR-02 | Usable by every customer | As a customer using a phone, a tablet or assistive technology, I want to complete the form without help, so that I am not forced back to calling. | Customers who cannot self-serve add to call volume | PTP-03 | P2 |
| NFR-03 | Responsive saves | As a customer or rep, I want a save to finish quickly or tell me it has not, so that I never wonder whether my promise was recorded. | Prevents repeat submissions and duplicate records | PTP-06 | P2 |
| MSG-01 | Tell me what happens after a failed check | As a customer who failed the identity check, I want to be told plainly what happens next, so that I am not left confused or locked out. | Fewer repeat calls from the 13% who fail | AV-01 | P2 |
| MSG-02 | Say "we can't take that online" | As a customer with a request the portal cannot take, I want a clear message that says so and that a person will deal with it, so that I do not feel ignored. | Mitigates the "hit a case it cannot handle" risk | RTE-04 | P2 |
| MSG-03 | Neutral wording for sensitive exits | As a customer who is being passed to a person for a sensitive reason, I want wording that is respectful and does not blame me or reveal an internal flag, so that I stay willing to engage. | Avoids a complaint or breach at the most sensitive exit | RTE-03, PTP-02 | P2 |
| MSG-04 | Tell me when nothing was saved | As a customer returning after my session timed out, I want to be told nothing was saved and how to start again, so that I do not assume my promise is on record. | Prevents false confidence and missed promises | RTE-09 | P2 |
| MSG-05 | Confirm my promise by email | As a customer, I want an email confirming my promise date, so that I have a record outside the portal. | Reinforces trust. Scope defers it for time, to be released soon after go-live | PTP-06, VIS-01, RPT-05 | P3 |
| MSG-06 | Know the portal exists | As a customer contacted by Legacy Trust about a debt, I want to be told I can record a promise online and reach a person from the form, so that I use the portal. | Awareness is Low (SN-017). About 40% want control (SN-099) | AV-01, RTE-06 | P2 |

### Acceptance criteria for NFR-01

- A failed write leaves no partial or duplicate record, tells the person it was not saved, and flags the case for a rep.
- The person never sees a confirmation for a promise that was not saved.
- The change can be switched off and rolled back without losing promises already saved.
- Existing legacy records are unchanged after the release.

### Acceptance criteria for NFR-02

- The form can be completed on a phone, a tablet and a desktop browser.
- The form can be completed using a keyboard only and a screen reader. The standard to meet is TBC with the build team.
- Error messages say what to change and are not shown by colour alone.

### Acceptance criteria for NFR-03

- A save, or a message that it failed, appears within a time agreed with the build team (TBC).
- Pressing submit twice creates one promise.
- If the page is slow, the person is told the promise is not yet saved.

### Acceptance criteria for MSG-01

- The message says the check failed, that a representative will contact them, and gives a phone number.
- It does not say which value was wrong.
- It does not offer the promise form.

### Acceptance criteria for MSG-02

- The message says the portal cannot take the request and that a representative will deal with it.
- It does not ask the customer to retype anything.
- It is the same message for every cause of the "something else" route.

### Acceptance criteria for MSG-03

- The wording for flagged and dispute exits does not mention a flag, a risk or vulnerability.
- It tells the customer what will happen next and by what channel.
- Compliance has approved the wording before go-live.

### Acceptance criteria for MSG-04

- A returning customer sees that the earlier attempt was not saved.
- The customer can start again or choose "Talk to a person".
- No promise is shown as recorded unless it was saved.

### Acceptance criteria for MSG-05

- The email arrives within a time agreed with Product (TBC) of the save.
- It shows the promise date and the contact number.
- If it cannot be sent, the on-screen confirmation stands and the failure is recorded against the promise.

### Acceptance criteria for MSG-06

- Customer contact about a debt mentions the online option and the "talk to a person" option.
- Wording is agreed with Compliance.
- Share of promises arriving through the portal is reported in the pilot (RPT-03).

**Notes:** NFR figures marked TBC are not defined in the case materials. They are not invented here. The accessibility standard, response time and email timing need owners. Protecting identity details is a criterion of AV-01, and data-quality rules are criteria of PTP-05, so neither is a separate story. NFR-02, NFR-03, MSG-01 to MSG-04 and MSG-06 are customer-facing, so they move to Phase 1b with the portal. MSG-05 is the email confirmation the scope defers. MSG-06 is a communication step, not a screen.

---

## Prioritisation note

**How the order links to the ROI model.** SS-03 is the top-ranked opportunity (ROI 1,387%, payback 0.5 months, about £102k year 1 cost) and almost all of the benefit is the Low-confidence 2.5% uplift (break-even about 0.14%). So Phase 1 is the SS-03 path (PTP-04 to PTP-07) plus what it cannot work without, and RPT-03 is P1: without pilot and control tagging from the first promise, the uplift cannot be proven and the ROI stays a guess. SS-01, SS-02 and SS-05 do not pay back (ROI -95%, -100%, -99%), so VIS-03, VIS-04 and the full audit trail (RPT-07) are P3 and wait for PF-02. SS-04 plan selection is not in this backlog. The ROI model has not been rerun for rep-first delivery or for the Phase 1b cost.

**How it links to the To-Be workflow and dependencies.** Phase 1 is the rep entry path (entry B: R1, R3, S4, S6 to S9, S12, E1) plus the X2, X3 and X5 exits. Build in this order, because each group needs the one before it:
1. **Foundations:** PTP-01, RTE-02, NFR-01. NFR-01 and PTP-06 also need legacy system write access, which is an external dependency to secure before build starts.
2. **Core promise path (SS-03 and PF-01):** PTP-04, PTP-05, PTP-06, PTP-07.
3. **Controls and exceptions:** RTE-03, RTE-07, RTE-08.
4. **Measurement for the pilot:** RPT-05, RPT-03, RPT-01.
5. **Phase 1b (P2), in step order:** the customer entry path (AV-01, PTP-02, PTP-03, VIS-01, RTE-01 and the X1, X4, X6 exits with their messages), then follow-up tooling (VIS-02, PTP-08), fuller reporting (RPT-02, RPT-04, RPT-06) and quality extras (NFR-02, NFR-03, MSG-04, MSG-06).
6. **Phase 2 (P3):** VIS-03, VIS-04, RPT-07, MSG-05.

**How it links to change risk and adoption.** Phase 1 does not expose the portal to customers, so the top customer ADKAR risk (no route to a human) does not arise until Phase 1b. That is why the "talk to a person" route and the context pack move with the portal, and must be built before any customer sees it. The rep risk is live in Phase 1: the weekly summary (RPT-01) is the reinforcement and the pilot champions carry it. The compliance risk is live too: the screen (RTE-02), the exit (RTE-03) and the interim audit record (RPT-05) are all P1, because Compliance approval is the critical go-live dependency and a flagged customer reaching the form is a regulatory breach. Safe write and rollback (NFR-01) comes first because reps were burned by the last update.

**Not yet decided.** The verification method for calls (A2), the date window (A3), the inactivity timeout (A4), the owner rule for portal promises (A5), the overdue grace period and who can reassign (A6, with Gareth), the accessibility standard, and response and email times are open. Whether the sizes hold is also open: see Estimates. Product needs to confirm that a rep-first Phase 1 is acceptable, because the customer-facing portal moves to Phase 1b.

---

## Scope check

Every P1 story against [phase_one_scope.md](./phase_one_scope.md). P2 and P3 are listed in its section 2.

| Stories | Basis in the scope doc |
|---|---|
| PTP-04 to PTP-06, NFR-01 | Capability 1: SS-03 promise capture with date, saved once. Entered by reps in Phase 1 |
| PTP-07, RTE-07, RTE-08 | Capability 2: PF-01 ownership. Team leaders see overdue and no-owner items and can reassign the owner |
| PTP-01 | Capability 3: single status list for promise fields |
| RTE-02, RTE-03 | Capability 5: `risk_flag` screening. Applied on the rep form in Phase 1 |
| RPT-01, RPT-03 | Capability 6: pilot with a control group and weekly rep summary |
| RPT-05 | Section 2a, "Full audit trail": Phase 1 relies on the record's own date, user and owner. The change history is RPT-07 (P3) |
| AV-01 to AV-04, PTP-02, PTP-03, VIS-01, RTE-01, RTE-04 to RTE-06, RTE-09, MSG-01 to MSG-04, MSG-06, NFR-02, NFR-03 | Phase 1b, section 2c. Capability 4 ("talk to a person") and the identity check move here with the customer portal |
| VIS-02, PTP-08, RPT-02, RPT-04, RPT-06 | Phase 1b, section 2c: follow-up tooling and fuller reporting |

---

## Estimates

**Scale.** Relative sizes, not hours: XS = 1 point (wording or one rule, no integration), S = 2, M = 5, L = 8. These are my estimates and have not been checked with the build team. P3 stories are sized so the deferral is visible.

**Cap.** Phase 1 is cut to 45 points, agreed with Product. That is the SS-03 core (28 points) plus about 17 points of minimum controls, and it stands for the £85k and 3 months of FA-11. Over 6 two-week sprints it implies about 7.5 points a sprint and about £1.9k a point. The build team should confirm both.

| Story | Priority | Size | Points | Basis |
|---|---|---|---|---|
| PTP-01 | P1 | S | 2 | Validated list. Agreeing the values is a decision outside the build |
| PTP-04 | P1 | S | 2 | The rep form and its stamps |
| PTP-05 | P1 | M | 5 | Date rule, window, format, account check |
| PTP-06 | P1 | L | 8 | Legacy write, spreadsheet feed, no duplicates. The main integration risk |
| PTP-07 | P1 | M | 5 | Owner, action and date required. Owner rule TBC |
| RTE-02 | P1 | S | 2 | Check on the form, fails safe |
| RTE-03 | P1 | S | 2 | Block the form, record the exit |
| RTE-07 | P1 | M | 5 | Overdue timer, scan of legacy ownerless records, list |
| RTE-08 | P1 | S | 2 | Owner change |
| NFR-01 | P1 | M | 5 | Failed-write handling, switch-off, rollback. The integration itself is in PTP-06 |
| RPT-01 | P1 | S | 2 | Weekly report with three figures, no new screen |
| RPT-03 | P1 | S | 2 | Group tag on each promise. Finance builds the comparison |
| RPT-05 | P1 | XS | 1 | Stamp fields are set by PTP-06. This adds read access |
| AV-01 | P2 | M | 5 | Rule-based gate, two-try limit, logging without the identifier |
| AV-02 | P2 | S | 2 | Creates a rep case. Reuses RTE-01 |
| AV-03 | P2 | S | 2 | Gate on the rep form and a recorded outcome. Method TBC |
| AV-04 | P2 | S | 2 | Rep case view. Reuses PTP-04 |
| VIS-01 | P2 | S | 2 | Confirmation after a customer save |
| VIS-02 | P2 | M | 5 | Follow-up list with own and team views |
| PTP-02 | P2 | S | 2 | Three-option screen |
| PTP-03 | P2 | S | 2 | Customer date step on the existing form |
| PTP-08 | P2 | M | 5 | Recording the action and closing the promise |
| RTE-01 | P2 | M | 5 | One context pack across six triggers |
| RTE-04 | P2 | S | 2 | One trigger, one message |
| RTE-05 | P2 | S | 2 | One trigger, keeps the date entered |
| RTE-06 | P2 | S | 2 | Always-visible exit that discards the form |
| RTE-09 | P2 | S | 2 | Timeout, discard, log |
| RPT-02 | P2 | S | 2 | Weekly count by step |
| RPT-04 | P2 | S | 2 | Rerun the baseline queries |
| RPT-06 | P2 | M | 5 | Counts across exits and Daniel's access |
| NFR-02 | P2 | M | 5 | Accessibility across devices and assistive technology |
| NFR-03 | P2 | S | 2 | Double submit and slow save |
| MSG-01 | P2 | XS | 1 | Wording |
| MSG-02 | P2 | XS | 1 | Wording |
| MSG-03 | P2 | XS | 1 | Wording, plus Compliance approval |
| MSG-04 | P2 | S | 2 | Returning-session message |
| MSG-06 | P2 | XS | 1 | Content, not build |
| VIS-03 | P3 | L | 8 | Needs PF-02 |
| VIS-04 | P3 | L | 8 | Needs PF-02 |
| RPT-07 | P3 | L | 8 | Needs PF-02 |
| MSG-05 | P3 | M | 5 | Email sending and testing |

| Cut | Stories | Points | Against the cap |
|---|---|---|---|
| Phase 1 (P1) | 13 | 43 | 2 points of margin (4%) |
| Phase 1b (P2) | 24 | 62 | Not in the £85k |
| Phase 2 (P3) | 4 | 29 | Needs PF-02 or deferred by the scope |

**What changed to make it fit** (previous P1 was 30 stories and 96 points):
- **Customer entry moved to Phase 1b.** The identity check, the customer form, the exits to a person, the context pack, abandonment handling, customer messaging and the customer confirmation (31 of the old P1 points) leave Phase 1. Reps record promises on the same form and rules, which the portal will reuse.
- **Rep verification gate moved to Phase 1b.** The method is undocumented (A2), so Phase 1 keeps the current practice rather than build a gate around an unknown.
- **Rep follow-up tooling moved to Phase 1b (10 points).** Reps use the legacy system's existing follow-up function, and the team leader list (RTE-07, RTE-08) is what PF-01 needs.
- **Merged or narrowed (12 points).** The data-quality story is now part of PTP-05, and the form and option screen are merged into PTP-04 and RTE-03. The weekly summary drops to three figures (no re-contact count, no context packs). Pilot tagging is a tag only, with Finance building the comparison from its monthly figure. The status list and audit stamp were re-sized for the narrower scope.
- **The four unconfirmed quality and messaging stories** (MSG-04, MSG-06, NFR-02, NFR-03) are Phase 1b, as you leaned.

**Does it fit?** On these sizes, yes, with 2 points of margin. That is thin. If the build team's estimate comes in higher, drop in this order: RPT-01 (run it as a manual report), then RTE-08 (the team leader edits the owner in the legacy system), then PTP-01 (keep the current spellings and report the mix). Phase 1b at the same rate is about £117k and about 8 more sprints. Putting the customer portal in Phase 1 would need about 105 points, 2.3 times the cap.

---

## Why this works

- Each story says who needs something, what they need and why, and can be discussed and tested by a delivery team.
- The criteria describe outcomes and rules, including what happens on failure. They avoid build tasks such as "add button" or "connect API".
- Needs that are not screens are covered: routing (RTE), reporting (RPT), audit trail (RPT-05, RPT-07), data and safety (PTP-05, NFR-01).
- The dependency column puts foundations first and shows the order.
- The note links the order to value, dependencies and adoption risk.
- Every story is sized, and Phase 1 is cut to fit the cap.
