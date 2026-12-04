# 2026-12-04: Portfolio company logos on the Logos page

## Context
The 2026-11-09 decision (`2026-11-09-fintools-is-the-source-of-truth.md`) made firms colours only and removed the Echelon and Improv logos from this repo. Two reasons: no TLB app shows a firm's logo, and a portco's brand assets need written approval from TLB IT (Alam) before TLB uses them, with Echelon's restricted.

People at TLB still need the firms' logos for documents, decks and sites they make for a firm. The brand team's export of 2026-12-04 ("Client Logos and Templates") holds each firm's official logo folder. On 2026-12-04 Nikola confirmed that IT/Alam approval exists to publish the logos of the six firms the portal themes, Echelon included, and asked for them here.

## Decision
- Publish the official logo files of Echelon, Hyperscayle, Improv, VEscape Labs, DX Foundation and Blue Trail Digital in `public/brand/firms/<key>/` (keys as in `src/lib/firm-themes.ts`), as downloads on the Logos page: one tab per firm, each with a link to the firm's brand guidelines site.
- Files are used as supplied (SVG, PNG and the brand team's small PNG exports), renamed `<key>-<logo>[-<colour>].<ext>`. Nothing is recoloured or redrawn. `src/pages/firm-logos.ts` lists them.
- **An app still never shows a firm's logo.** Firms are themed by colour only; that rule is unchanged, and AGENTS.md now says so in those words instead of banning firm logos from the repo.
- Left out: Beecher Reagan (a client, not a portfolio company); the Catalyte folder (Catalyte and Verity logos, no Kinavic logo); Proscalar and Delicious Digital (portfolio companies the portal does not theme); each firm's graphics, patterns, icon sets and photography; EPS and PDF files; the "Claude compatible" renders on coloured backgrounds; Improv's favicon SVG, which embeds a 17 MB image (its PNG is included).

## Consequences
- This repo and its Pages site are public, so these files are public from the merge onward. Deleting them later removes them from the site but not from forks, caches or downloads.
- Publishing another firm's logos needs the same written approval first, then its files in `public/brand/firms/<key>/` and an entry in `src/pages/firm-logos.ts`.
- The repo grows by about 4.2 MB (144 files).
