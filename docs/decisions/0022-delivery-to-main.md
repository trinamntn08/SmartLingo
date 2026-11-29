# ADR 0022 Delivery to main

Date: 2026-11-29
Status: accepted by owner instruction

## Context

The owner reported missing features when starting work. GitHub's default `main` contains the original scaffold, while the application and other work have been pushed to topic branches. The existing checkpoint workflow verifies an upload to each task branch.

## Decision

Every completed feature and repository-changing task must reach `main`. Keep topic branches for checkpoints and use pull requests targeting `main`. After required checks and reviews pass, merge the authorised work and verify the resulting commit on the live default branch. Apply the same workflow to local and Cloud work. A blocked delivery remains pending, with the checkpoint and blocker recorded.

## Consequences

New tasks start from the latest fetched `origin/main`. The existing [app PR](https://github.com/trinamntn08/SmartLingo/pull/1) must land before that branch can serve as the app baseline. Other existing branches need scope and dependency review before integration. Deployment and curriculum publication require separate authorisation. [Delivery workflow](../SESSION_WORKFLOW.md#delivery-to-main)
