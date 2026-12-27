---
name: sll-orchestrate
description: "Coordinate dependent SmartLingo changes, independent lesson and workspace testing, or a resumed handoff."
---

# Coordinate SmartLingo work

For planning, review or testing alone, stay read-only and return the requested plan, findings or evidence. Skip implementation and publication.

Act as the primary agent. Keep small sequential edits with the primary. For a focused change without a handoff, use delivery.

1. **Define the outcome.** Check the branch, starting commit and existing edits. Identify the entry point, a passing control, the requested behavior, a failure case and applicable checks. For dependent edits or a handoff, maintain one task record under docs/SESSION_CHECKPOINT.md following docs/SESSION_WORKFLOW.md. Reconcile it with the current tree on resume.
2. **Assign ownership.** Settle shared contracts, workflow formats, fixtures and dependencies first. Give `api-builder` integrations, `domain-builder` learning rules, `curriculum-author` French drafts and `ui-builder` the interface work. Assign each file to one writer. Specify prerequisites, acceptance cases and evidence. Run independent assignments in parallel within session limits. Serialize work that shares output paths, sessions or ports.
3. **Establish the failure.** Follow TDD for each feature or fix. Builders own focused tests. For shared cases, assign `tdd-engineer` the relevant test files and confirm the intended failure before releasing dependent implementation work. Revisit affected cases if a contract changes.
4. **Test affected behavior.** Use read-only assignments for testers and reviewers. Choose `lesson-tester` or `workspace-tester` for exploratory testing. Use both on the same candidate when lesson and workspace behavior change together. Run their trials, return evidence and repeat affected trials after corrections.
5. **Close.** Give a separate `change-reviewer` the final diff, authors and evidence for independent review. Resolve findings and recheck corrections. Report the candidate, observed results, skipped checks and open risks. Follow the Git rules for completed changes.
