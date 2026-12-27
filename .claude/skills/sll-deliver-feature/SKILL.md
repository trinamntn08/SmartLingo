---
name: sll-deliver-feature
description: Implement a complete SmartLingo product slice, including learner UI, domain logic, storage, and relevant validation. Use for app features and bug fixes, not curriculum-only authoring or read-only reviews.
---

# Deliver a feature

1. Read root AGENTS.md, docs/STATUS.md, and the relevant PROJECT_PLAN.md requirements.
2. Identify the observable learner outcome, existing implementation, and smallest complete scope.
3. Write or update an execution plan under docs/plans/ for multi-step changes. Use docs/templates/EXECUTION_PLAN.md.
4. Set interface contracts before parallel work. Delegate independent tasks with exclusive file ownership when beneficial.
5. Implement the actual journey, including persisted state, useful feedback, and relevant empty/error/offline states.
6. Keep API keys server-side and AI calls explicit. Preserve manual/text alternatives.
7. Run npm run check and appropriate application checks. Verify the learner journey and record actual results.
8. Update docs/STATUS.md and material architecture decisions. Commit the reviewed step and verify its task-branch push using docs/SESSION_WORKFLOW.md. Follow the current main delivery policy in AGENTS.md.

Use sll-tdd for features and fixes. Use sll-orchestrate when work spans dependent assignments.
