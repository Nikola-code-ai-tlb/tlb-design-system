import { cva } from "class-variance-authority";
import { Download } from "lucide-react";

import { AppShell } from "@/components/composites/app-shell";
import { ThemeToggle } from "@/components/composites/theme-toggle";
import { ToolPage } from "@/components/composites/tool-page";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/** The files live in `public/brand/tlb/logos/`, served under the app base URL. */
const logoUrl = (file: string) => `${import.meta.env.BASE_URL}brand/tlb/logos/${file}`;

/** The background each logo is drawn for. Black lettering sits on white, white on black. */
type Field = "light" | "dark";

const logoField = cva(
  "flex h-36 items-center justify-center overflow-hidden rounded-md border border-border p-6",
  {
    variants: {
      field: {
        light: "bg-tlb-white",
        dark: "bg-tlb-black",
      },
    },
    defaultVariants: { field: "light" },
  }
);

/** Wide lockups get half-width tiles so they are not shrunk to a sliver. */
const logoGrid = cva("grid grid-cols-1 gap-6 sm:grid-cols-2", {
  variants: {
    columns: {
      four: "lg:grid-cols-4",
      two: "lg:grid-cols-2",
    },
  },
  defaultVariants: { columns: "four" },
});

interface LogoFile {
  /** Button text, e.g. "SVG" or "PNG, 2400px". */
  label: string;
  file: string;
}

interface Logo {
  name: string;
  note: string;
  field: Field;
  /** The file drawn in the preview. */
  preview: string;
  files: LogoFile[];
}

interface LogoGroup {
  title: string;
  description: string;
  columns?: "four" | "two";
  logos: Logo[];
}

/** The SVG master plus the large and small PNG exports of one mark. */
function fullSet(slug: string, large: string, small: string): LogoFile[] {
  return [
    { label: "SVG", file: `${slug}.svg` },
    { label: `PNG, ${large}`, file: `${slug}.png` },
    { label: `PNG, ${small}`, file: `${slug}-small.png` },
  ];
}

const GROUPS: LogoGroup[] = [
  {
    title: "Primary",
    description:
      "The full logo. Use it wherever The Launch Box is named. Pick the version whose lettering contrasts with the background.",
    logos: [
      {
        name: "Horizontal",
        note: "Black lettering, for light backgrounds.",
        field: "light",
        preview: "tlb-logo.svg",
        files: fullSet("tlb-logo", "2400px", "600px"),
      },
      {
        name: "Horizontal, white",
        note: "White lettering, for dark backgrounds.",
        field: "dark",
        preview: "tlb-logo-white.svg",
        files: fullSet("tlb-logo-white", "2400px", "600px"),
      },
      {
        name: "Stacked",
        note: "Black lettering, for light backgrounds and square spaces.",
        field: "light",
        preview: "tlb-logo-stacked.svg",
        files: fullSet("tlb-logo-stacked", "2400px", "600px"),
      },
      {
        name: "Stacked, white",
        note: "White lettering, for dark backgrounds and square spaces.",
        field: "dark",
        preview: "tlb-logo-stacked-white.svg",
        files: fullSet("tlb-logo-stacked-white", "2400px", "600px"),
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
        preview: "tlb-arrow.svg",
        files: fullSet("tlb-arrow", "2400px", "600px"),
      },
      {
        name: "Block, with arrow",
        note: "Black lettering and the arrow on a cyan square.",
        field: "light",
        preview: "tlb-block-arrow.svg",
        files: fullSet("tlb-block-arrow", "2400px", "600px"),
      },
      {
        name: "Block, dark",
        note: "Cyan lettering on a black square.",
        field: "light",
        preview: "tlb-block-dark.svg",
        files: fullSet("tlb-block-dark", "2400px", "600px"),
      },
      {
        name: "Block, light",
        note: "Black lettering on a cyan square.",
        field: "light",
        preview: "tlb-block-light.svg",
        files: fullSet("tlb-block-light", "2400px", "600px"),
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
        preview: "accelerated-by-tlb-badge-dark.png",
        files: [{ label: "PNG, 500px", file: "accelerated-by-tlb-badge-dark.png" }],
      },
      {
        name: "Badge, light",
        note: "Black lettering on a cyan badge.",
        field: "light",
        preview: "accelerated-by-tlb-badge-light.png",
        files: [{ label: "PNG, 500px", file: "accelerated-by-tlb-badge-light.png" }],
      },
      {
        name: "Transparent, white",
        note: "White lettering, no badge, for dark backgrounds.",
        field: "dark",
        preview: "accelerated-by-tlb-white.png",
        files: [{ label: "PNG, 466px", file: "accelerated-by-tlb-white.png" }],
      },
      {
        name: "Transparent, black",
        note: "Black lettering, no badge, for light backgrounds.",
        field: "light",
        preview: "accelerated-by-tlb-black.png",
        files: [{ label: "PNG, 466px", file: "accelerated-by-tlb-black.png" }],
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
        preview: "tlb-mexico-horizontal.png",
        files: [{ label: "PNG, 1200px", file: "tlb-mexico-horizontal.png" }],
      },
      {
        name: "Mexico, stacked",
        note: "For square spaces such as avatars.",
        field: "light",
        preview: "tlb-mexico-stacked.png",
        files: [{ label: "PNG, 500px", file: "tlb-mexico-stacked.png" }],
      },
    ],
  },
];

function LogoTile({ logo }: { logo: Logo }) {
  return (
    <li className="flex min-w-0 flex-col gap-3">
      <div className={logoField({ field: logo.field })}>
        <img
          src={logoUrl(logo.preview)}
          alt={`The Launch Box logo: ${logo.name}`}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">{logo.name}</p>
        <p className="text-xs text-muted-foreground">{logo.note}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {logo.files.map((f) => (
          <Button key={f.file} asChild variant="outline" size="xs">
            <a
              href={logoUrl(f.file)}
              download={f.file}
              aria-label={`Download ${logo.name} as ${f.label}`}
            >
              <Download aria-hidden="true" />
              {f.label}
            </a>
          </Button>
        ))}
      </div>
    </li>
  );
}

export function LogosPage() {
  return (
    <AppShell
      sectionLabel="Logos"
      actions={<ThemeToggle />}
      footer="The files live in public/brand/tlb/logos/ in the tlb-design-system repo."
    >
      <ToolPage
        title="Logos"
        description="Every Launch Box logo, ready to download. Use the files as they are: no recolouring, stretching or redrawing."
      >
        {GROUPS.map((group) => (
          <Card key={group.title}>
            <CardHeader>
              <CardTitle>
                <h2>{group.title}</h2>
              </CardTitle>
              <CardDescription>{group.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className={logoGrid({ columns: group.columns })}>
                {group.logos.map((logo) => (
                  <LogoTile key={logo.name} logo={logo} />
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </ToolPage>
    </AppShell>
  );
}
