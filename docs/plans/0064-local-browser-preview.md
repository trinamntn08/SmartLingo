# Local browser preview with the shared course system

Status: completed.

## Outcome

Serve the latest shared French and Japanese course system at the existing local preview address. Preserve the prior browser preview's Japanese course outline, direct writing links, and saved lesson navigation.

## Source and steps

Use the verified shared-course branch as the candidate, comparing its bundled material and normal learner routes with the prior web preview. Carry forward the two Japanese browser preferences that the candidate missed. The primary agent owns the integration and verification. A read-only explorer compares the two lineages.

## Validation

Recheck origin before export. Run repository and TypeScript checks and focused browser and offline tests. Compare served manifest and file digests with the build, then walk through the French and Japanese routes on the live preview.

## Progress and handoff

The shared-course export is available at `http://localhost:8082`. French and Japanese catalogue, outline, Grammar and reload checks passed at desktop and narrow widths. The verified asset inventory, browser and offline results, and source comparisons are in the [work log](../WORK_LOG.md#2026-11-29-build-the-latest-local-browser-preview).
