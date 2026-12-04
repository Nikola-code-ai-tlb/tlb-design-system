import { cva } from "class-variance-authority";
import { Download, ExternalLink } from "lucide-react";
import { useSearchParams } from "react-router";

import { AppShell } from "@/components/composites/app-shell";
import { Notice } from "@/components/composites/notice";
import { ThemeToggle } from "@/components/composites/theme-toggle";
import { ToolPage } from "@/components/composites/tool-page";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { FIRM_LOGO_SETS } from "@/pages/firm-logos";
import {
  TLB_LOGO_GROUPS,
  type FirmLogoSet,
  type Logo,
  type LogoFile,
  type LogoGroup,
} from "@/pages/logo-data";

/** Every file lives under `public/brand/`, served from the app base URL. */
const brandUrl = (file: string) => `${import.meta.env.BASE_URL}brand/${file}`;

const fileName = (file: string) => file.slice(file.lastIndexOf("/") + 1);

const logoField = cva(
  "flex items-center justify-center overflow-hidden rounded-md border border-border p-6",
  {
    variants: {
      field: {
        light: "bg-tlb-white",
        dark: "bg-tlb-black",
      },
      // Half-width tiles are wide, so they get a taller preview for square marks.
      size: {
        regular: "h-36",
        tall: "h-48",
      },
    },
    defaultVariants: { field: "light", size: "regular" },
  }
);

const logoGrid = cva("grid grid-cols-1 gap-6 sm:grid-cols-2", {
  variants: {
    columns: {
      four: "lg:grid-cols-4",
      two: "lg:grid-cols-2",
    },
  },
  defaultVariants: { columns: "four" },
});

const TLB_TAB = "tlb";

const TABS: { value: string; label: string }[] = [
  { value: TLB_TAB, label: "The Launch Box" },
  ...FIRM_LOGO_SETS.map((firm) => ({ value: firm.key, label: firm.name })),
];

function DownloadButtons({ files, subject }: { files: LogoFile[]; subject: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((f) => (
        <Button key={f.file} asChild variant="outline" size="xs">
          <a
            href={brandUrl(f.file)}
            download={fileName(f.file)}
            aria-label={`Download ${subject} as ${f.label}`}
          >
            <Download aria-hidden="true" />
            {f.label}
          </a>
        </Button>
      ))}
    </div>
  );
}

function LogoTile({ logo, owner, tall }: { logo: Logo; owner: string; tall: boolean }) {
  const subject = `${owner} ${logo.name}`;
  const single = logo.colourways.length === 1 ? logo.colourways[0] : undefined;
  return (
    <li className="flex min-w-0 flex-col gap-3">
      <div className={logoField({ field: logo.field, size: tall ? "tall" : "regular" })}>
        <img
          src={brandUrl(logo.preview)}
          alt={`${owner} logo: ${logo.name}`}
          loading="lazy"
          className={cn(
            "object-contain",
            // SVGs scale cleanly; PNGs stay at most their own size, never blurred.
            logo.preview.endsWith(".svg") ? "h-full w-full" : "max-h-full max-w-full"
          )}
        />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">{logo.name}</p>
        <p className="text-xs text-muted-foreground">{logo.note}</p>
      </div>
      {single ? (
        <DownloadButtons files={single.files} subject={subject} />
      ) : (
        <dl className="flex flex-col gap-2">
          {logo.colourways.map((c) => (
            <div key={c.name} className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <dt className="w-24 flex-none text-xs text-muted-foreground">{c.name}</dt>
              <dd>
                <DownloadButtons files={c.files} subject={`${subject}, ${c.name}`} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  );
}

function GroupCard({ group, owner }: { group: LogoGroup; owner: string }) {
  // Logos with several colourways list a row per colour, so they need half-width tiles.
  const hasColourways = group.logos.some((logo) => logo.colourways.length > 1);
  const columns = hasColourways ? "two" : (group.columns ?? "four");
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{group.title}</h2>
        </CardTitle>
        <CardDescription>{group.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className={logoGrid({ columns })}>
          {group.logos.map((logo) => (
            <LogoTile key={logo.name} logo={logo} owner={owner} tall={columns === "two"} />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function FirmLogos({ firm }: { firm: FirmLogoSet }) {
  return (
    <>
      <Notice tone="info">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            For documents, decks and sites made for {firm.displayName}. TLB apps never show a
            firm&apos;s logo: firms are themed by colour only.
          </p>
          <Button asChild variant="outline" size="sm" className="flex-none">
            <a
              href={firm.guidelines}
              target="_blank"
              rel="noreferrer"
              aria-label={`${firm.name} brand guidelines (opens in a new tab)`}
            >
              Brand guidelines
              <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        </div>
      </Notice>
      {firm.groups.map((group) => (
        <GroupCard key={group.title} group={group} owner={firm.name} />
      ))}
    </>
  );
}

export function LogosPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("firm");
  const firm = FIRM_LOGO_SETS.find((f) => f.key === requested);
  const active = firm ? firm.key : TLB_TAB;

  return (
    <AppShell
      sectionLabel="Logos"
      actions={<ThemeToggle />}
      footer="The files live in public/brand/ in the tlb-design-system repo: tlb/logos/ for The Launch Box, firms/ for the portfolio companies."
    >
      <ToolPage
        title="Logos"
        description="The Launch Box's logos and the portfolio companies', ready to download. Use the files as they are: no recolouring, stretching or redrawing."
      >
        {/* The Tabs primitive rather than ToolTabs: seven tabs wrap on a phone, and
            ToolTabs keeps the strip at one row's height, so a second row would
            spill onto the content. */}
        <Tabs
          value={active}
          onValueChange={(next) =>
            setParams(next === TLB_TAB ? {} : { firm: next }, { replace: true })
          }
          className="border-b border-border pb-1"
        >
          <TabsList
            variant="line"
            aria-label="Whose logos"
            className="flex-wrap justify-start group-data-[orientation=horizontal]/tabs:h-auto"
          >
            {TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="flex-none">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        {firm ? (
          <FirmLogos firm={firm} />
        ) : (
          TLB_LOGO_GROUPS.map((group) => (
            <GroupCard key={group.title} group={group} owner="The Launch Box" />
          ))
        )}
      </ToolPage>
    </AppShell>
  );
}
