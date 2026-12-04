# Firm Themes

TLB apps serve several firms: TLB itself and its portfolio companies. **A firm changes colours, nothing else.** Every firm gets the same TLB components, the same two fonts (Bebas Neue Pro and Inter), the same layout and the TLB logo. This is how tlb-financial-tools works, and it replaces the per-portco component sets, fonts and logos this repo used to carry. The firms' logo files are published again on the Logos page, but only as downloads for documents, decks and sites: an app still never shows one ([decision](../decisions/2026-12-04-portco-logos-on-the-logos-page.md)).

Why: one component set means one place to fix a bug and one look to learn. Portco brand assets also carry legal weight. Echelon's are restricted, and adding any portco's logo or typeface to a TLB app needs written approval from TLB IT.

Live demo: the Firm themes page (`src/pages/firm-themes.tsx`).

## The firms

From `src/lib/firm-themes.ts` (`FIRM_THEMES`). The `key` must match the entity key the app's API returns **exactly**, dashes included.

| Key | Header and flapboard name | Display name |
|---|---|---|
| `tlb` | TLB | TLB |
| `echelon` | ECHELON | Echelon |
| `improv` | IMPROV | Improv |
| `hyperscayle` | HYPERSCAYLE | Hyperscayle |
| `vescape-labs` | VESCAPE | VEscape Labs |
| `dx-foundation` | DX FOUNDATION | DX Foundation |
| `bluetrail` | BTD | Blue Trail Digital |

Blue Trail Digital is keyed `bluetrail`, not `btd`, because the key has to match the entity and the token set.

## How it works

1. **Each firm owns a token set** in `src/styles/tailwind.css` (portal: `apps/web/src/index.css`), on `:root`, named `--firm-<key>-<part>`:

   | Part | Meaning |
   |---|---|
   | `accent`, `accent-light` | The brand fill, dark and light track. Drives `primary` and `ring`. |
   | `ink`, `ink-light` | The accent used as text, dark and light track. Drives `text-accent-ink`. |
   | `accent-foreground` | Label colour that sits on the fill (black or white). |
   | `accent-foreground-light` | Optional. The label colour on the light track, for a firm whose light fill needs a different one. Only Echelon sets it. |
   | `primary` | The firm's dark base. Tints dark cards, canvas and the dark header. |
   | `chart-1..4` | Chart series, dark track. |
   | `chart-1..4-light` | Chart series as marks on the light canvas (3:1). |
   | `chart-1..4-ink-light` | Chart series as text on the light canvas (4.5:1). |

2. **Runtime slots** (`--accent`, `--accent-ink`, `--accent-foreground`, `--firm-primary`, `--firm-chart-N`, `--firm-chart-N-ink`) are what the semantic tokens read. Their defaults on `:root` and `.dark` are TLB's.

3. **`applyFirmTheme(firm, isDark)`** copies the active firm's set into the runtime slots, picking the dark or light track. On the light track the label colour is `accent-foreground-light` when the firm defines it, and `accent-foreground` otherwise. For TLB, or an unmapped key, it removes the overrides so the TLB defaults apply. `html { transition: --accent ... }` animates the change.

```tsx
import { useEffect } from "react";
import { useTheme } from "next-themes";
import { applyFirmTheme, firmThemeByKey } from "@/lib/firm-themes";

// In the app shell, once:
const { resolvedTheme } = useTheme();
const firm = firmThemeByKey(activeEntityKey);
useEffect(() => {
  applyFirmTheme(firm, resolvedTheme === "dark");
}, [firm, resolvedTheme]);
```

Run it on **theme change too**, not only firm change: the slots are theme-specific. Pass `isDark` rather than letting it read the `dark` class, which is stale during an in-page flip because child effects run before the theme provider's.

## What retints, and what never does

| Retints with the firm | Never retints |
|---|---|
| `bg-primary`, `ring-ring`, focus outlines | Fonts, radii, spacing, layout |
| `text-accent-ink`, `bg-accent-wash`, `bg-accent-soft` | The TLB logo and wordmark |
| `bg-bg-header` (light: accent tint; dark: primary tint) | Status colours: `positive`, `negative`, `warning`, invoicing statuses |
| Dark-theme card and canvas (a 5 to 7% primary mix) | Categorical palettes: expense categories, People Ops slots |
| `--color-chart-1..4` and their inks | `--color-chart-5` |

Status and category colours stay fixed because the colour **is** the meaning. A warning painted in Echelon's acid yellow, or an expense category that changes colour when you switch firm, would mislead.

## Brand sheet colours

The brand guidelines sheet ("Brand Guidelines - Visual 1") is the source for every firm colour. **A firm token is a sheet colour, or a lightness-only derivation of one** made to clear a contrast gate (3:1 for a mark, 4.5:1 for text). Where a derivation stops looking like the brand, the token takes another sheet colour instead. Never invent a value, and never pick one by eye.

| Firm | Accent, dark canvas | Accent, light canvas | Dark base (`primary`) |
|---|---|---|---|
| TLB | Orange `#FF6400` | Orange `#FF6400` (ink `#E35C00`) | neutral canvas `#0d1117` |
| Echelon | Acid Yellow `#E0FF00` | Echelon Blue `#000066`, white label | Echelon Blue `#000066` |
| Improv | Pulse Raspberry `#CC3366` | Noir Plum `#590341` | Strategic Blue `#003B59` |
| Hyperscayle | Hyper Green `#01F34F` | Hyper Green `#01F34F` (ink derived) | Foundation Blue `#0B105B` |
| VEscape Labs | Ignition Magenta `#FF0066` | Ignition Magenta `#FF0066` (ink derived) | VEscape Blue `#330066` |
| DX Foundation | Odyssey Violet `#8585CB` | Odyssey Violet `#8585CB` (ink derived) | Horizon Blue `#163259` |
| Blue Trail Digital | Blaze Blue `#00DBFF` | Blaze Blue `#00DBFF` (ink derived) | Trail Blue `#074E75` |

Two firms use a second sheet colour rather than a derivation:

- **Echelon.** Echelon Blue and Acid Yellow are both primary identifiers. Acid Yellow only reads on a dark ground, and darkening it for a light page gave an olive that is not a brand colour. So dark takes the yellow and light takes Echelon Blue: fill, ink and the lead chart series, with a white label (`accent-foreground-light`).
- **Improv.** Dark takes Pulse Raspberry and light takes Noir Plum. The dark accent used to be `#C13C86`, a lightened plum that is on no sheet.

The chart series are sheet colours too, with their light tracks derived. The values are in the token file.

## Adding a firm

1. Get the brand colours from the brand guidelines sheet. Colours only.
2. Add the `--firm-<key>-*` set to the portal's `apps/web/src/index.css`. Every value is a sheet colour or a lightness derivation of one (see above). Derive the `-light` and `-ink-light` tracks with the portal's `scripts/derive-chart-light-tracks.mjs` rather than picking them by hand. A dark base that vanishes on the dark canvas is lightened with `color-mix(in srgb, <hex> N%, #FFFFFF)`, keeping the true hex as the input.
3. Add `{ key, name, displayName }` to `FIRM_THEMES` in the portal's `firm-themes.ts`.
4. Copy both files here and add the firm to the table above.

Do not add a typeface, component or page for the firm, and do not show its logo in an app. To publish its logo files on the Logos page, get written approval from TLB IT first, then add them to `public/brand/firms/<key>/` and `src/pages/firm-logos.ts`.
