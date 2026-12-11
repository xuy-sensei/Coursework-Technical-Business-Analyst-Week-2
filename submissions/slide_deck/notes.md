# Smart-Recovery executive briefing: speaker script

Presented by Sigma Labs. About 6 to 6.5 minutes. Read each section as written. Backup facts for questions are at the end.

---

## Slide 1: Recommendation (about 45 seconds)

Thanks for your time, Daniel and Gareth. I'm asking for one approval and one agreement.

The approval is Phase 1 of Smart-Recovery: about £85,000 and a three-month build. Reps record every promise to pay with a date, an owner and a next action. No date, no save. Vulnerable and disputed accounts stay with a rep, and we run it as a pilot against a control group.

It's deliberately narrow: 13 stories, 43 points against a 45-point cap, and a stop rule. If the pilot's uplift comes in below about 0.14 percent, we stop before spending more.

The agreement: Phase 1b, the customer portal, about £117,000 more, is only released if that pilot beats break-even.

---

## Slide 2: Why it matters now (about 50 seconds)

Why now? Fifty-plus agents work over a hundred thousand accounts using emails, spreadsheets and memory. The result is that reps type promises twice, managers can't see which follow-ups happened, and customers get repeat calls.

In our tracker sample, 16 percent of promises to pay have no date, so nobody can chase them. 49 percent of follow-ups came after the due date, though Finance's own figure is lower, so I treat that as a pointer. 19 percent of accounts were contacted twice or more in a day. And reps spend about a hundred hours a month reconciling spreadsheets.

One caution: the 15 percent revenue loss is an estimate. The pilot measures it.

---

## Slide 3: The value case (about 60 seconds)

Of the five options we modelled, three never pay back.

Promise capture does: about a 1,387 percent return in year one, and still 551 percent at half the assumed uplift. Payback is about half a month. Plan selection also pays back, but it's a bigger build, so it waits.

Now the honest part. Year-one cost is about £102,000. Nearly all of the benefit comes from one finance estimate, a 2.5 percent uplift, which we rate low confidence. Break-even is only about 0.14 percent. In pounds, that's about £11,400 a month of extra recoveries, against the roughly £200,000 a month we assume. Time saved is capacity, not cash. And the model hasn't been rerun for the rep-first approach.

So we pilot first.

---

## Slide 4: Phase 1 scope (about 55 seconds)

Phase 1 is promise capture with a date. An owner, next action and due date on every promise. One status list. A risk flag screen that sends flagged, disputed or hardship cases to a rep. And the pilot.

Out: the customer portal, plan selection at £170,000, online payment and balance lookup, which don't pay back, and hardship cases, which stay with reps.

The trade-off is that customers can't self-serve until Phase 1b. Why rep-first? The measured pain is in promises that reps take on calls. Putting the portal into Phase 1 would need about 105 points, 2.3 times our cap. And reps use the same form and rules the portal will reuse later, so nothing is thrown away.

---

## Slide 5: The To-Be workflow (about 50 seconds)

Here's the flow. A customer calls with a date and the rep verifies them. How reps do that today isn't documented, so that step is still to be confirmed with Gareth.

The risk flag screen runs, the rep completes the form, and it won't save without a date. It saves once, and the promise is tagged pilot or control.

The exception matters most for compliance, Daniel. A flagged account, or a dispute, complaint or hardship, leaves to a rep. Nothing is saved, and the exit is recorded so you can count it.

Gareth, your team leaders also get a same-day list of overdue or ownerless promises, and they can reassign them. Customer entry and its exits, like a failed identity check, arrive in Phase 1b.

---

## Slide 6: Backlog and prototype readiness (about 30 seconds)

On readiness: all 41 stories are in Jira. Phase 1 is 13 stories and 43 points against a 45-point cap. That's two points of margin, which is thin.

These screens are from the clickable prototype: no date, no save; saved once with a pilot or control tag; and a flagged account exiting to a rep.

A few inputs are still to be confirmed, and we haven't invented them: caller verification, the date window and the owner rule. The point sizes are our own estimates.

---

## Slide 7: Change risks and mitigations (about 45 seconds)

Change risks. Reps could keep spreadsheets running in parallel, so we give them a weekly summary of hours saved and use experienced reps as pilot champions.

Compliance could withhold approval, so we share the process map early, and the risk flag screen, rep-led exit and audit record are all in Phase 1.

Customers aren't exposed in Phase 1. Before any customer sees the portal, there will be a clear talk-to-a-person route that passes the case to a rep with its context, so nobody repeats their story.

We also carry three delivery risks: the uplift, the legacy system write, and that thin margin.

---

## Slide 8: The ask (about 60 seconds)

Three decisions today.

First, approve Phase 1: about £85,000 and three months.

Second, approve rep-first delivery. That means customers don't self-serve until Phase 1b.

Third, agree the gate. Phase 1b is released only if the pilot beats break-even, Daniel signs off the identity check, and the talk-to-a-person route is built first. The £117,000 is a scaling estimate, and nobody has costed it yet.

To get started, we need Daniel's compliance sign-offs, Gareth on caller verification and the owner rule, and Amina and Finance on the date window and pilot figures.

If you approve, the first steps are to confirm owners and secure legacy system write access, a test environment and a rollback plan. Reps were burned by the last update, so that comes first. Then we build in order, foundations first. Every promise is tagged pilot or control from the first one, and the weekly rep summary is live when the pilot starts. Finance reports monthly recoveries for both groups.

After a pilot of two to three months, we compare the measured uplift with break-even and bring the Phase 1b decision back to you.

---

## If asked (do not read out)

- **Where £117k comes from:** Phase 1 is capped at 45 points, which stands for £85k, so about £1.9k a point. Phase 1b is 62 points, so about £117k and about 8 more sprints. It assumes the same price per point and is build cost only. Source: phase_one_scope.md section 2c.
- **How points work:** relative sizes, not hours. XS = 1, S = 2, M = 5, L = 8. The 45-point cap is about 6 two-week sprints at about 7.5 points a sprint. Phase 1 is about 28 points of promise capture plus about 17 of controls. Source: user-story-to-be-process.md, Estimates.
- **If sizes slip, what to drop first:** the weekly summary (run it manually), then team leader reassign, then the status list.
- **What is in Phase 1, in detail:** promise capture with a date, saved once to the legacy system with the spreadsheet fed from it; owner, next action and due date on every promise, with team leaders seeing overdue and no-owner promises and able to reassign; one status list for promises; the risk flag screen (flagged accounts and "dispute, complaint or hardship"); pilot with a control group, a weekly rep summary and an interim audit record.
- **What is out, and why:** plan selection needs a £170k build, a rule for straightforward cases (PF-05) and compliance sign-off. Online payment (SS-05) has the weakest evidence and needs a payment provider integration. Balance lookup (SS-02) and the internal status view (SS-01) need one contact record and status list first (PF-02). Email confirmation and a full audit trail have no room in a 3-month build, so Phase 1 relies on the record's own date, user and owner.
- **Why not put the portal in Phase 1:** it would need about 105 points, 2.3 times the cap.
- **ROI detail:** SS-03 is 1,387% base, 551% at half the uplift (1.25%), 2,419% at 1.5 times (3.75%). Payback is 1.0, 0.5 and 0.3 months. SS-04 is 1,082%, SS-01 is -95%, SS-05 is -99% and SS-02 is -100%. Benefit is £1,516,665, of which £1,500,000 is the uplift (2.5% of £8m a month). Year 1 cost £102k = £85k build + £17k running.
- **Break-even:** about 0.14% uplift, about £11,400 a month.
- **The tracker figures:** 192 of 1,195 promises have no date; 2,761 of 5,684 follow-ups came after the due date (Finance says 14% missed or late, FA-06); 617 of 3,214 accounts had 2+ activities in a day; 218.7 hours of reconciliation in the sample (about 101 a month). The sample is about 3,200 accounts from 1 Jan to 7 Mar 2026 (about 9.5 weeks) and is indicative, not scaled to the full book.
- **Flagged accounts:** 519, which is 16% of accounts. Target: none offered the form.
- **Workflow steps:** call and verify (R1, R2, method TBC); risk flag screen; promise form (date, owner, next action, due date); date check; save once (legacy system, spreadsheet fed, single status list); confirm and tag pilot or control. Team leaders get a same-day list of overdue or ownerless promises (X5) and can reassign.
- **What happens after the exit:** hardship and specialist handling is a separate process that is not mapped.
- **Phase 1b adds:** customer entry and its exits: failed identity check (about 13% of portal checks fail, 323 of 2,541; a rep verifies and the case rejoins the same form), "cannot take that online", and abandoned sessions.
- **Backlog:** 41 stories: Phase 1 is 13 stories and 43 points, Phase 1b is 24 and 62, Phase 2 is 4 and 29. Build order: foundations (status list, risk flag screen, safe write), core promise path, controls and exceptions, pilot measurement.
- **Open items:** caller verification (A2), date window (A3), inactivity timeout (A4, Phase 1b), owner rule (A5), overdue grace period and who reassigns (A6).
- **Legacy system:** needs write access, a test environment and a rollback plan. Reps were burned by the last update (SN-084).
- **Change risks in full:** reps keep spreadsheets and phone running in parallel, so duplicate outreach and reconciliation continue (mitigation: weekly summary, pilot champions). Compliance withholds approval or a vulnerable customer is automated (mitigation: share the To-Be map early, risk flag screen, rep-led exit, interim audit record, agree pilot compliance metrics). Customers find no route to a person (mitigation: talk-to-a-person route with case context, built before any customer sees the portal).
- **Ratings:** the change-risk ratings are our judgement of interview evidence, not measured scores.
- **If approved:** confirm owners; secure legacy write access, test environment and rollback plan; Gareth confirms A2, A5, A6; Daniel reviews the To-Be map and signs off the flagged and dispute exit and the interim audit record; build in order; weekly rep summary live at pilot start; Finance reports monthly recoveries for pilot and control; at the gate compare the measured uplift with break-even.
- **Timing (indicative):** build about 3 months, pilot 2 to 3 months, then the go/no-go gate. Plan selection is reviewed from about month 7.
