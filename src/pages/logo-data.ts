/**
 * What the Logos page shows. Every `file` is a path under `public/brand/`,
 * served from the app base URL. The Launch Box's own logos are listed here;
 * the portfolio companies' are in `firm-logos.ts`.
 */

/** The background a logo is drawn for. Dark lettering sits on white, light on black. */
export type Field = "light" | "dark";

export interface LogoFile {
  /** Button text, e.g. "SVG" or "PNG, 2400px". */
  label: string;
  file: string;
}

/** One colour of a logo. A logo with a single colourway leaves `name` empty. */
export interface Colourway {
  name: string;
  files: LogoFile[];
}

export interface Logo {
  name: string;
  note: string;
  field: Field;
  /** The file drawn in the preview. */
  preview: string;
  colourways: Colourway[];
}

export interface LogoGroup {
  title: string;
  description: string;
  /** Wide lockups get half-width tiles so they are not shrunk to a sliver. */
  columns?: "four" | "two";
  logos: Logo[];
}

export interface FirmLogoSet {
  /** The firm's key in `src/lib/firm-themes.ts`. */
  key: string;
  name: string;
  displayName: string;
  /** The firm's brand guidelines site. */
  guidelines: string;
  groups: LogoGroup[];
}

const TLB = "tlb/logos/";

/** The SVG master plus the 2400px and 600px PNG exports of one TLB mark. */
function fullSet(slug: string): Colourway[] {
  return [
    {
      name: "",
      files: [
        { label: "SVG", file: `${TLB}${slug}.svg` },
        { label: "PNG, 2400px", file: `${TLB}${slug}.png` },
        { label: "PNG, 600px", file: `${TLB}${slug}-small.png` },
      ],
    },
  ];
}

/** A logo supplied as a single PNG. */
function pngOnly(file: string, label: string): Colourway[] {
  return [{ name: "", files: [{ label, file: `${TLB}${file}` }] }];
}

export const TLB_LOGO_GROUPS: LogoGroup[] = [
  {
    title: "Primary",
    description:
      "The full logo. Use it wherever The Launch Box is named. Pick the version whose lettering contrasts with the background.",
    logos: [
      {
        name: "Horizontal",
        note: "Black lettering, for light backgrounds.",
        field: "light",
        preview: `${TLB}tlb-logo.svg`,
        colourways: fullSet("tlb-logo"),
      },
      {
        name: "Horizontal, white",
        note: "White lettering, for dark backgrounds.",
        field: "dark",
        preview: `${TLB}tlb-logo-white.svg`,
        colourways: fullSet("tlb-logo-white"),
      },
      {
        name: "Stacked",
        note: "Black lettering, for light backgrounds and square spaces.",
        field: "light",
        preview: `${TLB}tlb-logo-stacked.svg`,
        colourways: fullSet("tlb-logo-stacked"),
      },
      {
        name: "Stacked, white",
        note: "White lettering, for dark backgrounds and square spaces.",
        field: "dark",
        preview: `${TLB}tlb-logo-stacked-white.svg`,
        colourways: fullSet("tlb-logo-stacked-white"),
      },
    ],
  },
  {
    title: "Secondary",
    description:
      "The arrow on its own and the three block marks, for small spaces such as avatars and icons.",
    logos: [
      {
        name: "Arrow",
        note: "The mark alone, on a transparent background.",
        field: "dark",
        preview: `${TLB}tlb-arrow.svg`,
        colourways: fullSet("tlb-arrow"),
      },
      {
        name: "Block, with arrow",
        note: "Black lettering and the arrow on a cyan square.",
        field: "light",
        preview: `${TLB}tlb-block-arrow.svg`,
        colourways: fullSet("tlb-block-arrow"),
      },
      {
        name: "Block, dark",
        note: "Cyan lettering on a black square.",
        field: "light",
        preview: `${TLB}tlb-block-dark.svg`,
        colourways: fullSet("tlb-block-dark"),
      },
      {
        name: "Block, light",
        note: "Black lettering on a cyan square.",
        field: "light",
        preview: `${TLB}tlb-block-light.svg`,
        colourways: fullSet("tlb-block-light"),
      },
    ],
  },
  {
    title: "Accelerated by The Launch Box",
    description:
      "The badges carry their own background. The transparent versions are the same lockup without the badge, to sit straight on a page.",
    columns: "two",
    logos: [
      {
        name: "Badge, dark",
        note: "White lettering on a black badge.",
        field: "light",
        preview: `${TLB}accelerated-by-tlb-badge-dark.png`,
        colourways: pngOnly("accelerated-by-tlb-badge-dark.png", "PNG, 500px"),
      },
      {
        name: "Badge, light",
        note: "Black lettering on a cyan badge.",
        field: "light",
        preview: `${TLB}accelerated-by-tlb-badge-light.png`,
        colourways: pngOnly("accelerated-by-tlb-badge-light.png", "PNG, 500px"),
      },
      {
        name: "Transparent, white",
        note: "White lettering, no badge, for dark backgrounds.",
        field: "dark",
        preview: `${TLB}accelerated-by-tlb-white.png`,
        colourways: pngOnly("accelerated-by-tlb-white.png", "PNG, 466px"),
      },
      {
        name: "Transparent, black",
        note: "Black lettering, no badge, for light backgrounds.",
        field: "light",
        preview: `${TLB}accelerated-by-tlb-black.png`,
        colourways: pngOnly("accelerated-by-tlb-black.png", "PNG, 466px"),
      },
    ],
  },
  {
    title: "TLB Mexico",
    description: "The Mexico logo in two layouts. Both files have a white background.",
    columns: "two",
    logos: [
      {
        name: "Mexico, horizontal",
        note: "For wide spaces such as headers and email signatures.",
        field: "light",
        preview: `${TLB}tlb-mexico-horizontal.png`,
        colourways: pngOnly("tlb-mexico-horizontal.png", "PNG, 1200px"),
      },
      {
        name: "Mexico, stacked",
        note: "For square spaces such as avatars.",
        field: "light",
        preview: `${TLB}tlb-mexico-stacked.png`,
        colourways: pngOnly("tlb-mexico-stacked.png", "PNG, 500px"),
      },
    ],
  },
];
