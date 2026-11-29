# ADR 0022 Direct delivery to main

Date: 2026-11-29
Status: accepted by owner instruction

## Context

The owner reported missing features when starting work. GitHub's default `main` had the original scaffold while the application lived on a separate branch. The owner clarified that completed work should go straight to `main`.

## Decision

Push each completed feature or repository-changing task directly to `main` using a normal push. If work used a topic branch, integrate it locally first. Pull requests, manual checks, reviews, and CI waits are optional. Apply the same workflow to local and Cloud work. Confirm the commit on GitHub and report any push blocker.

## Consequences

New tasks start from the latest fetched `origin/main`. Normal Git pushes preserve concurrent history. Deployment and curriculum publication require separate authorisation. [Delivery workflow](../SESSION_WORKFLOW.md#delivery-to-main)
