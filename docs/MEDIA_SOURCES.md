# Vocabulary illustration sources and rights

Created 2026-11-14 for the visual topic browser.

Curriculum rework, 2026-11-15: the 125 existing bindings are retained, with 122 used by the current banks. Three bindings (`fr.bakery.chouquette`, `fr.administration.telephone`, `fr.administration.enveloppe`) remain explicitly historical so older notebook captures and lesson revisions keep their original pictures. New topics add no images. Abstract/unillustrated entries use visible meanings and meaning matching; the expanded course does not claim full picture coverage.

## Original bundled drawings
The ten initial illustrations live in apps/learner/src/ui/Illustration.tsx. New reusable vector drawings and word associations live in packages/content/src/visuals.ts and render through WordIllustration.tsx. All new SVG geometry and compositions were written originally for SmartLingo with AI assistance. No stock photo, Facebook image, textbook artwork, emoji font, icon library or third-party image was copied or fetched. No third-party attribution or licence grant is claimed. The owner must still review clarity, sense, accessibility descriptions and suitability before wider publication.

The new visual catalogue is separate from lesson revisions. Associations use stable vocabulary IDs and exact current target text; changed targets do not receive an outdated new illustration. Existing concrete curriculum pictures remain the fallback. SVGs bundle with ordinary web assets, have no scripts or remote image dependencies, and require no AI/API request during use. The explicit offline web download now saves those bundled assets for cold reloads; see [ADR 0012](decisions/0012-offline-web-assets.md).

## Interface assets

- The original code-drawn paired speech bubbles in `apps/learner/public/icon.svg` replace the earlier geometric star. The header and web manifest use this same mark.
- `apps/learner/public/paris-cafe.webp` is original AI-generated decorative artwork for SmartLingo, created with OpenAI image generation for this redesign and encoded locally as WebP. No stock or reference pixels were supplied to the generator. It illustrates the French setting, carries no course meaning and has empty alternative text. The mark and scene await owner review before wider distribution.
- The unmodified DM Sans Latin variable weight font comes from `@fontsource-variable/dm-sans` 6.0.0, file `dm-sans-latin-wght-normal.woff2`. Copyright 2014 The DM Sans Project Authors. See the [SIL Open Font License](../apps/learner/public/design/dm-sans-license.txt).
- The local SVG paths in `apps/learner/src/ui/iconPaths.ts` come from `lucide-static` 1.96.0. Icon.tsx applies stroke colour and size. See the [Lucide and Feather notices](../apps/learner/public/design/lucide-license.txt). The exported app bundles both licence files. No third-party font or icon service is contacted during study.

## Meaning and accessibility
Draw recognizable concrete objects where possible, with descriptive English alt text. A scene must describe its context honestly; an abstract word does not need a decorative object masquerading as its literal meaning. Word targets, English senses, original examples/translations and explanations remain directly visible with or without an illustration. Picture practice keeps its explicitly authored answer key; new meaning practice continues to use written meanings.

The new catalogue covers 125 stable vocabulary IDs with 122 distinct original drawings: 108 literal and 17 explicitly described context scenes, across all 12 topics. Canonical ID/target and resource-isolation checks pass. All 125 SVG data URIs decoded in Chromium, with no failures; the complete contact sheets and desktop/320px word grids were visually inspected. The independent reviewer checked generated path syntax, word associations and the unknown-ID fallback (including the JavaScript inherited name constructor). No remaining actionable finding. Full results are recorded in docs/SESSION_CHECKPOINT.md. Automated asset identity/render checks do not establish linguistic or visual teaching quality. Phone/Safari/assistive-technology and owner review remain required.
