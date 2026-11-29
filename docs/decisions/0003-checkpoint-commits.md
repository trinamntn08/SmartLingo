# ADR 0003: Automatic local checkpoint commits

Date: 2026-11-14
Status: accepted for local checkpoints. See ADR 0022 for the current delivery workflow.

## Context

The owner requested automatic commits after each step, a review of the preparation work, and a commit before application implementation begins. Uncommitted session notes alone do not provide a Git recovery point.

## Decision

The primary agent creates a focused local commit after each small, coherent step is complete, without asking for permission again. Include the task's checkpoint notes and stage task paths deliberately. Report the resulting commit.

Preserve unrelated work. On interruption or commit failure, keep the changes and record how to resume. [Session workflow](../SESSION_WORKFLOW.md#automatic-checkpoint-commits)

The agent creates checkpoints while actively working. Later decisions added automatic branch pushes and delivery to `main`. [ADR 0021](0021-automatic-task-branch-pushes.md) · [ADR 0022](0022-delivery-to-main.md)

## Alternatives

- Committing after every edit would create checkpoints without coherent behaviour or validation.
- Committing only at final handoff would lose intermediate recovery points during longer tasks.
- A blanket auto-commit hook could capture unrelated or unvalidated work and lacks the context needed for review.

## Consequences

Break authorised implementation into coherent steps with acceptance criteria and a checkpoint commit for each completed step. Push the completed task directly to `main`. [ADR 0022](0022-delivery-to-main.md)
