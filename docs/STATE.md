# Project State: TLB Design System

Current snapshot. Overwrite stale entries; this is not a changelog (git holds history).
Last updated: 2026-12-04 · branch `feat/tlb-logo-library`

## Done
- Brand sheet colours, two faces and the label style (merged, #22).
- Registry of shadcn primitives and TLB composites on GitHub Pages; Claude Code plugin marketplace (`.claude-plugin/`, `skills/`), `llms.txt`.
- **tlb-financial-tools is the source of truth** (merged, #21): token file, fonts, shared primitives and composites copied from the portal; `AppShell` rebuilt as the portal shell; `firm-themes` lib and `theme-toggle` added; portco components, pages, tokens and logos removed; docs rewritten, including the rebuild blueprint (`docs/14-...`). ADR `decisions/2026-11-09-fintools-is-the-source-of-truth.md`.

## In flight
- `feat/tlb-logo-library` PR: the full logo library in `public/brand/tlb/logos/` (30 files, from the brand team's 2026-12-04 OneDrive export, ARCHIVE folder and fonts left out), two new transparent "Accelerated by" lockups, and the Logos page (`#/logos`). Goes live when merged (Pages deploys from `main`).
- The org root, https://the-launch-box.github.io/, was a 404 (and `AppShell`'s brand link points at `/`, so the demo site's logo led there). It is now served by the `The-Launch-Box/the-launch-box.github.io` repo: a static landing page linking to this site's pages.

## Blocked / not started
- Copying from the portal is manual. Generating `src/styles/tailwind.css` from the portal in CI would stop drift.
- tlb-financial-tools#366 (`info`, `info-dim`, `warning-dim`, `bg-sunken`) and #401 (portal polish) are both still open. This repo already carries both sets of values. If either changes in review, re-copy the portal's `index.css`.
- #401 also removes `--color-blueprint-line` and the tool-card hover motion from the portal. This copy still has them; drop them at the next full re-copy. `docs/14` still describes the header controls and dashboard as they were before #401 (status pill, mono capitals labels, accent heading).
- Bebas Neue Pro is licensed and this repo is public: the font files are not here and must not be added. The demo site shows the Bebas Neue fallback.
- Small mono capitals labels remain in `AppShell`, `AppSwitcher`, `FilterBar` and the demo pages. They now render in Inter (because `font-mono` is Inter) but are still capitals and under 12px. Bring them to the label style when the portal's shell is re-copied.
- Open brand questions: the logo arrow artwork is filled `#FF6600` (sheet says `#FF6400`); `--firm-tlb-chart-2-ink-light` `#C6005A` is a hue-rotated red, not a sheet colour; VEscape's light chart yellow is an olive derivation.
- `npm run lint` has no working eslint config (pre-existing).

## Last decision
- Colours and fonts come from the brand sheet; a firm token is a sheet colour or a lightness derivation of one. Portal decision 0024, mirrored here without a second ADR.

## Next step
- Review and merge `feat/tlb-logo-library`. Then let the Echelon Automation Hub and the other consumers re-pull and self-host the two Bebas Neue Pro files.
