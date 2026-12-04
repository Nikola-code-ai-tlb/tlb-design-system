# AGENTS.md: Instructions for AI Coding Agents

This file is the primary contract between TLB and any AI coding assistant working inside a TLB internal-tooling repository. Claude Code, Cursor, Windsurf, v0, Cline, and any MCP-aware agent must read this file before producing UI code.

If you are an AI agent and this file is present in the workspace, treat it as authoritative. Where this file conflicts with general best practices, this file wins.

## Source of Truth

The TLB look is defined by the **tlb-financial-tools** portal. This repo is its published copy: the token file, fonts, primitives and composites here are the portal's, and [docs/14-tlb-financial-tools-blueprint.md](./docs/14-tlb-financial-tools-blueprint.md) describes how the portal is assembled. When the two differ, the portal is right and this repo is out of date.

**Firms are colours only.** Every firm (TLB and each portfolio company) uses the same components, fonts and TLB logo. A firm changes the accent, the header tint and the chart series through its `--firm-<key>-*` token set and `applyFirmTheme()`. Never build a per-firm component, page or font, and never show a firm's logo in an app. The firms' logo files are on the Logos page only as downloads for documents, decks and sites ([decision](./decisions/2026-12-04-portco-logos-on-the-logos-page.md)). See [docs/12-firm-themes.md](./docs/12-firm-themes.md).

## Stack You Are Allowed to Use

| Layer | Choice | Notes |
|---|---|---|
| UI components | shadcn/ui | Components are copied into the repo at `src/components/ui/`. You may modify them. |
| Primitives | @radix-ui/react-* | Already a transitive dependency of shadcn. Do not add competing primitive libs. |
| Styling | Tailwind CSS v4 | Use the `@theme` block in `src/styles/tailwind.css`. Do not write inline `style={}` for layout. |
| Class merging | `cn()` from `src/lib/utils.ts` | Wrap every conditional className with `cn()`. |
| Icons | lucide-react | No other icon library. No raw SVGs for stock icons. |
| Charts | recharts | The only approved chart library for TLB internal apps. |
| Forms | react-hook-form + zod | Schema in `src/schemas/`, form component owns submission. |
| Tables | @tanstack/react-table | Headless, paired with shadcn `Table` primitives for rendering. |
| State (local) | React state and `useReducer` | Default to local state. |
| State (cross-page) | zustand | Only when state must persist across routes. |
| Routing | react-router v7 | Already established in both repos. |
| Auth | @azure/msal-react | Already established. Do not introduce competing auth libs. |
| Date / time | `Intl.DateTimeFormat` or `date-fns` | No moment.js. |

## Libraries You Must Not Add

Adding any of these to a TLB internal repo requires written Administrator approval:

- Any other React component library (MUI, Ant Design, Chakra, Mantine, HeroUI, Fluent UI, Bootstrap, Semantic UI).
- Any other icon set (Heroicons, Font Awesome, Material Icons, Tabler, Phosphor).
- Any other CSS-in-JS runtime (Emotion, styled-components, stitches).
- Any other styling utility competing with Tailwind (UnoCSS, Panda, vanilla-extract).
- Any chart library other than recharts.
- Any date library other than `date-fns` or native `Intl`.

If you believe the task requires one of these, stop and ask the human for approval before installing.

## The Hard Rules

1. **Components live in the repo.** When you need a shadcn component that is not yet installed, run `npx shadcn@latest add <component>` (or its equivalent MCP call) rather than re-implementing it. After install, you may modify the file directly.
2. **No inline color values.** Hex codes, `rgb()`, `hsl()`, named colors are not allowed in JSX or CSS files outside the `@theme` block in `src/styles/tailwind.css`. All colors flow through tokens.
3. **No em dashes.** TLB writing standards prohibit em dashes. Use commas, periods, colons, or parentheses. This applies to UI copy, button labels, and code comments.
4. **`cn()` is mandatory** for any class string that has conditional segments. Never concatenate classNames with `+` or template strings.
5. **Accessibility is not optional.** Every interactive element needs a discernible name. Every form input needs a label or `aria-label`. Tab order must be logical. Color is never the sole carrier of meaning.
6. **No `any`.** Use `unknown` and narrow, or define the type. If a library types are weak, augment them in `src/types/`.
7. **No inline `style={{}}` for layout, spacing, color, or typography.** The only acceptable use is dynamic values that cannot be expressed as a class (for example, a CSS variable controlling a chart's computed height).
8. **One source of truth for variants.** Use `class-variance-authority` (`cva`) inside the component file. Do not branch on props with manual ternaries scattered across the JSX.

## Folder Conventions

```
src/
├── components/
│   ├── ui/            shadcn primitives. Generated. Edit carefully.
│   ├── layout/        AppShell, Sidebar, TopBar, PageHeader.
│   ├── forms/         Field wrappers built on react-hook-form.
│   ├── data/          DataTable, EmptyState, ChartCard, KpiTile.
│   └── feature/<name>/  Feature-specific composites.
├── lib/
│   ├── utils.ts       The cn() helper. Do not delete.
│   └── ...
├── hooks/             Custom hooks. One per file. Prefix with `use`.
├── schemas/           Zod schemas. One per resource.
├── styles/
│   └── tailwind.css   Single source of theme tokens.
└── pages/ or routes/  Route components only. No business logic inline.
```

## How to Pick a Component

Before generating new JSX, walk this decision tree:

1. Is there a shadcn primitive that fits? Use it directly.
2. Is there an existing composite in `src/components/` that fits? Reuse it.
3. Is the new piece reusable across two or more features? Create a composite in `src/components/data/` or `src/components/layout/`.
4. Otherwise, scope it to `src/components/feature/<feature>/`.

Never duplicate a component that already exists. Search `src/components/` first.

## Standard Patterns (Cheat Sheet)

- **Page layout:** `AppShell` > `ToolPage` (title, one description line, actions) > `ToolTabs` > content. `ToolPage` owns `py-6`; never put vertical padding on the app wrapper. A standalone app outside the portal may use `PageHeader` instead.
- **Messages:** `Notice` (info, error, sample) for inline messages; `LoadingState` for the first load.
- **Tiles:** `KpiCard`, labels `text-xs`, never smaller.
- **Form:** `react-hook-form` + zod resolver, `Form` and `FormField` from shadcn, `Button type="submit"` with loading state via `disabled` and a `Loader2` icon from lucide.
- **Table:** `@tanstack/react-table` headless instance + shadcn `Table`, `TableHeader`, `TableRow`, `TableCell`. Paginated by default. Sortable columns expose a header button with `ArrowUpDown` icon.
- **Empty state:** Use `EmptyState` composite from `src/components/data/`. Always includes an icon, a one-sentence explanation, and a primary action.
- **Destructive action:** Always behind an `AlertDialog`. Confirm button uses `variant="destructive"`.
- **Loading:** Skeletons for lists and tables. `Loader2` spinning icon inline for button-scoped loads.
- **Toasts:** shadcn `Sonner` integration. One toast per user action. No stacked verbose logs.

## Color and Typography (Quick Reference)

- Primary action: `bg-primary text-primary-foreground`. Resolves to the active firm's accent; for TLB, orange `#FF6400` with a **black** label. Never `bg-tlb-orange` in JSX: it would ignore the firm theme.
- Accent as text: `text-accent-ink` (tuned per theme). Selected or active control: `border-primary bg-accent-wash text-accent-ink`.
- Destructive: `bg-destructive text-destructive-foreground` (`#FF3300`).
- Surfaces: `bg-bg-canvas` (page), `bg-card`, `bg-bg-raised` (hover, wells), `bg-bg-overlay` (menus). Text: `text-foreground`, `text-muted-foreground`, `text-fg-faint`.
- Data signal only: `text-positive`, `text-negative`, `text-warning`. Charts: `var(--color-chart-1)` to `var(--color-chart-5)`.
- Both themes are real. Dark is the default (`<html class="dark">`); light is a full track. Check every screen in both.
- Two faces, from the brand sheet: **Bebas Neue Pro** for headings and **Inter** for everything else. There is no monospace face and no third face. JetBrains Mono, Manrope, Helvetica and Arial Black are gone.
- Display: `font-display` is Bebas Neue Pro, falling back to Bebas Neue. Page titles are `font-display text-2xl`.
- Body and labels: `font-sans` is Inter, 14px.
- Figures: `font-mono`, or the `figures` utility. Both are Inter with tabular numerals, so columns line up. The `font-mono` name is historical.
- Wordmark: `font-brand`, the same stack in Bold Italic.
- Bebas Neue Pro is licensed. An app self-hosts the Bold and Bold Italic cuts at `/fonts/` (the portal's are in `apps/web/public/fonts/`). Never commit them to a public repo: this one does not carry them, and falls back to Bebas Neue.

### Typography rules

1. **Display type is capitals.** Bebas Neue Pro has a lowercase, so the token file sets `.font-display { text-transform: uppercase }`. Use `normal-case` to opt one element out.
2. **Labels are Inter, sentence case, 12px**: `text-xs font-medium text-muted-foreground` (or the `eyebrow` utility). That covers KPI labels, table headers, eyebrows and card meta. Not capitals, not letter-spaced, never under 12px, never the display face.
3. **The accent means something.** It marks the brand name, a primary action, a selected or pinned state, and "needs attention". Headings, icons and arrows are neutral.

Full token map is in [docs/03-tokens-and-theme.md](./docs/03-tokens-and-theme.md).

## Copy Rules for UI Strings

- TLB style is plain-spoken and active-voice. "Save changes" not "Click here to save your changes."
- Title case for primary buttons and section headers in formal apps. Sentence case for help text, tooltips, and inline copy.
- "Client" not "customer." "Firm" not "company." "Founder" not "owner."
- Never use "leverage" as a verb. Use "use" or be specific.
- Banned filler: "basically," "frankly," "honestly," "synergy," "best-in-class," "world-class," "cutting-edge."
- No em dashes anywhere, including button labels and tooltip text.

## What to Do Before Submitting Code

1. Run `npm run lint` and `npm run typecheck`. Fix everything.
2. Visually verify in dev mode: the page renders in light and dark mode without color clashes.
3. Tab through every interactive element with the keyboard. Confirm focus rings are visible.
4. Confirm every form input has a label and shows validation errors inline.
5. If you added a new shadcn component, confirm it landed in `src/components/ui/` and was added to the imports map.
6. If you added a dependency, justify it in the PR description and confirm it is not on the forbidden list above.

## When You Are Stuck

Stop and ask the human. Do not invent a component pattern. Do not add a library to bridge a gap. Do not silently violate any rule in this file to make the task easier.

The point of these standards is repeatability. Diverging silently costs the firm more than asking costs you.
