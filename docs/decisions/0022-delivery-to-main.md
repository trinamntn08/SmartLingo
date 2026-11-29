# ADR 0022 Direct delivery to main

Date: 2026-11-29
Status: historical. On 2026-11-29 the owner replaced the standing direct-main rule with the task-branch workflow in AGENTS.md.

## Context

The owner reported missing features when starting work. GitHub's default `main` had the original scaffold while the application lived on a separate branch. The owner clarified that completed work should go straight to `main`.

## Original decision

Push each completed feature or repository-changing task directly to `main` using a normal push. If work used a topic branch, integrate it locally first. Pull requests, manual checks, reviews, and CI waits are optional. Apply the same workflow to local and Cloud work. Confirm the commit on GitHub and report any push blocker.

## Later decisions

The owner first restored a topic-branch workflow and scoped main merges to explicit requests. Later on 2026-11-29, the owner established verified main delivery and cleanup for completed tasks. See [ADR 0055](0055-task-closeout.md) for the current decision.

## Original consequences

New tasks start from the latest fetched `origin/main`. Normal Git pushes preserve concurrent history. Deployment and curriculum publication require separate authorisation. [Delivery workflow](../SESSION_WORKFLOW.md#delivery-to-main)
