Copied from user-story-to-be-process.md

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