# Changelog

All notable changes to `tlb-design-system` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning uses a calendar scheme: `YYYY.Q.PATCH`.

## [Unreleased]

### Added (2026-12-04: portfolio company logos)
- The official logo files of the six firms the portal themes, in `public/brand/firms/<key>/`: Echelon (five layouts in up to six colourways), Hyperscayle (PNG only, as supplied), Improv, VEscape Labs, DX Foundation and Blue Trail Digital. 144 files, about 4.2 MB. Published with TLB IT's approval; see `decisions/2026-12-04-portco-logos-on-the-logos-page.md` for what was left out and why.
- The Logos page has a tab per firm (`#/logos?firm=<key>`), each with a link to the firm's brand guidelines. A logo with several colourways lists one row of downloads per colour.

### Changed (2026-12-04)
- The firm rule in AGENTS.md, docs 04 and 12 and the plugin skill now reads "never show a firm's logo in an app" instead of banning firm logos outright. Firms are still themed by colour only.
- The Logos page uses the Tabs primitive rather than `ToolTabs`: `ToolTabs` lets its strip wrap but keeps it one row high, so seven tabs on a phone spilled onto the content.

### Added (2026-12-04: the logo library)
- Every Launch Box logo in `public/brand/tlb/logos/`: primary (horizontal and stacked, black and white lettering), secondary (arrow, three block marks), "Accelerated by The Launch Box" and TLB Mexico. SVG masters, 2400px and 600px PNGs where the brand team supplied them. Archived artwork and the licensed fonts are not included.
- Two new transparent "Accelerated by The Launch Box" lockups with the badge removed: `accelerated-by-tlb-white.png` (dark backgrounds) and `accelerated-by-tlb-black.png` (light backgrounds). Both are cut from the dark badge, whose edges are clean; the cyan badge has resampling halos around the arrow.
- A Logos page (`#/logos`) that previews each logo on the background it is drawn for and links its files. Linked from the home page and the component board.

### Fixed (2026-12-04)
- `docs/00-brand-and-voice.md` described `tlb-logo.png` as white lettering on black. It is black lettering on a transparent background.

### Changed (2026-12-02: brand sheet colours, two faces, the label style)
Follows tlb-financial-tools#401 and its decision 0024. A consumer sees all of this the next time it re-pulls.
- **Fonts: two faces, from the brand sheet.** `--font-display` is Bebas Neue Pro with Bebas Neue as the fallback. `--font-mono` is the Inter stack with tabular numerals; there is no monospace face and JetBrains Mono is no longer loaded. `.font-display` is uppercase by default (`normal-case` opts out).
- **Bebas Neue Pro is licensed and is not in this public repo.** The token file declares the Bold and Bold Italic cuts at `/fonts/`; a consuming app self-hosts both files (the portal's are in `apps/web/public/fonts/`). Without them the stack falls back to Bebas Neue.
- **Colours.** Improv's dark accent is Pulse Raspberry `#CC3366` (was `#C13C86`, on no sheet). Echelon's light theme takes Echelon Blue `#000066` with a white label for fill, ink and lead chart series (was a darkened Acid Yellow). `applyFirmTheme` reads the new optional `accent-foreground-light`. TLB orange was already `#FF6400`.
- **The label style.** `eyebrow` is Inter, sentence case, 12px medium, no capitals, no letter-spacing. `figures` is tabular numerals in Inter. `KpiCard` labels, `TableHead` and the `DataTable` sort header are `text-xs font-medium text-muted-foreground`; the `ToolTabs` count pill drops `font-mono`.
- Docs: AGENTS.md, 00, 02, 03, 04, 09, 12, 14, both SKILL.md files and the starter kit. Three typography rules added to AGENTS.md and 03.

### Changed (2026-11-09: tlb-financial-tools is the source of truth)
- `src/styles/tailwind.css` is now the portal's `apps/web/src/index.css`: orange `#FF6400`, light and dark tracks, firm token sets, tool palettes, flapboard and card motion. `info`, `info-dim`, `warning-dim` and `bg-sunken` now come from the portal (tlb-financial-tools#366); a marked "Design-system additions" block keeps only motion tokens and the console utilities. `--ease-out` is no longer redefined.
- Fonts match the portal: Bebas Neue, Inter, JetBrains Mono from Google Fonts; Bebas Neue Pro only for the wordmark. Manrope, Helvetica, Arial Black and Barlow are gone.
- Primitives `badge`, `button`, `card`, `dialog`, `input`, `select`, `table`, `tabs`, `tooltip` and composites `chart-tooltip`, `data-table`, `empty-state`, `file-upload`, `filter-bar`, `kpi-card`, `notice`, `tool-page`, `tool-tabs` replaced with the `@tlb/ui` copies; `dropdown-menu`, `label`, `separator`, `textarea` with the portal's.
- `AppShell` rebuilt as the portal header and column (auth-free props).
- Docs 00, 02, 03, 04, 06, AGENTS.md, both SKILL.md files, README, llms.txt and the starter kit rewritten to match.

### Added (2026-11-09)
- `firm-themes` registry lib item (`applyFirmTheme`), `theme-toggle` composite, Firm themes page.
- `docs/12-firm-themes.md` and `docs/14-tlb-financial-tools-blueprint.md`; `starter-kit/index.html`.

### Removed (2026-11-09)
- Portco components, pages, token blocks and the Echelon and Improv logos; `docs/12-portco-themes.md`; `@fontsource/barlow-condensed`.
- `KpiCard` `sparkline`, `tone`, `emphasis` props and `FilterBar` `options` props (the portal's versions do not have them).

### Added
- Claude Code plugin marketplace (`.claude-plugin/`, `skills/tlb-design-system/SKILL.md`) so any TLB repo's agents load the design system; `docs/13-agent-access.md`, `starter-kit/claude-settings.json`, `public/llms.txt`.
- Tool-page composites from tlb-financial-tools: `ToolPage`, `ToolTabs`, `FilterBar`, `Notice`/`LoadingState`, `AppSwitcher`, `Flapboard`.
- Review-flow composites from the Echelon Automation Hub: `ReviewItemCard`, `PayloadList`/`RawJson`, `FieldDiff`, `AuditTimeline`, `ActorBadge`.
- `StatusBadge` workflow statuses; `KpiCard` `tone` and `emphasis`; `bg-bg-sunken` token; `eyebrow`, `figures`, `pip`, `lift` utilities.

### Fixed
- Three stray NUL bytes at the end of `src/styles/tailwind.css` that made Tailwind drop the next rule.
- Stale `tlb-ui-standards` references in docs and starter-kit templates.

### Added (earlier)
- `docs/00-brand-and-voice.md`: product context, voice and copy rules, visual foundations (dark-first surface ladder, orange-only-for-action, green/red-only-for-data), iconography, and brand-mark spec. Lifted and adapted from the external Launch Box Design System reference; closes the gap where Manrope, JetBrains Mono, and the bg-0/1/2/3 ladder were declared as tokens but not documented.
- `SKILL.md` at repo root: Claude Code skill manifest pointing AI agents at `AGENTS.md`, the docs set, and the production component sources.
- Initial `tlb-design-system` scaffold migrated from `_tlb-ui-standards-STAGING/` in `tlb-financial-tools`.
- 22 shadcn primitives re-styled with TLB tokens (`@theme` in `src/styles/tailwind.css`).
- 6 TLB composites: `AppShell`, `PageHeader`, `DataTable`, `KpiCard`, `EmptyState`, `StatusBadge`.
- shadcn custom registry pipeline: `registry/registry.json`, `scripts/build-registry.ts`, GitHub Actions deploy to GitHub Pages.

### Notes
- GitHub Pages CDN cache is ~10 minutes. After a release, hard-refresh the registry URL or wait one cache cycle.
- Consumers must use shadcn CLI 2.x (the URL install form). Pin install commands to `npx shadcn@latest`.
