import React from "react";
import {
  DESIGN_CONTRACTS,
  type DesignContractId,
  contractToCssVars,
} from "@registry/design-contracts";
import type { LayoutArchetypeId } from "@registry/layout-archetypes";
import type { StylePackId } from "@registry/style-packs";
import {
  type BlueprintState,
  TaskBlueprintRenderer,
  type TaskBlueprintId,
} from "@registry/blueprints/task-blueprints";
import {
  BlendySmoothieSliderHero,
  CyberSphereSentinelHero,
  Field01HardwareHero,
  HaldorenBezelDiveHero,
  KargaFreightScrubberHero,
  KengoVillaMonolithHero,
  LumenRoofDayNightHero,
  MeridianFintechHero,
  MosslineIslandHero,
  OrvanteMonochromeHero,
  ReelmarkCarouselHero,
  SoraiaSilkAtelierHero,
  VesperAgentWaveHero,
  WildPillHero,
} from "@registry/sites/bespoke-heroes";
import { AdminMasterWorkspace } from "@registry/admin/full-admin-template";
import {
  FloatingGlassAuth,
  SplitCinemaAuth,
  TerminalDevAuth,
} from "@registry/funnel/auth-screens";
import { InteractiveOnboardingWizard } from "@registry/funnel/onboarding-flow";
import {
  ChangelogTimelineBlock,
  RoiPricingBlock,
  ViralWaitlistBlock,
} from "@registry/funnel/funnel-pages";
import bespokeHeroesRaw from "@registry/sites/bespoke-heroes.tsx?raw";
import taskBlueprintsRaw from "@registry/blueprints/task-blueprints.tsx?raw";
import fullAdminRaw from "@registry/admin/full-admin-template.tsx?raw";
import authScreensRaw from "@registry/funnel/auth-screens.tsx?raw";
import onboardingRaw from "@registry/funnel/onboarding-flow.tsx?raw";
import funnelPagesRaw from "@registry/funnel/funnel-pages.tsx?raw";
import { ScaledPreviewFrame } from "./ScaledPreviewFrame";

export type GalleryCollection = "all" | "sites" | "dashboards" | "flows" | "scroll";

export type GalleryCategory =
  | "All"
  | "3D & Interactive"
  | "AI Products"
  | "B2B SaaS"
  | "Fintech"
  | "Editorial & Light"
  | "DevTools"
  | "Luxury & Organic"
  | "Auth & Pricing";

export interface LiveStageContext {
  contractId: DesignContractId;
  bpState: BlueprintState;
  onBpStateChange: (s: BlueprintState) => void;
  onLaunchWorld: (layout: LayoutArchetypeId, style: StylePackId) => void;
}

export interface GalleryDesignItem {
  slug: string;
  title: string;
  collection: Exclude<GalleryCollection, "all">;
  category: Exclude<GalleryCategory, "All">;
  tone: "light" | "dark";
  stageBg: string;
  summary: string;
  contractId: DesignContractId;
  variantContracts?: DesignContractId[];
  supportsStates?: boolean;
  worldLaunch?: { layout: LayoutArchetypeId; style: StylePackId };
  cliCommand: string;
  aiPrompt: string;
  sourceCode: string;
  renderThumbnail: () => React.ReactNode;
  renderLiveStage: (ctx: LiveStageContext) => React.ReactNode;
}

function makeBespokeSite({
  slug,
  title,
  collection = "sites",
  category,
  tone,
  stageBg,
  summary,
  contractId,
  variantContracts,
  worldLaunch,
  cliCommand,
  aiPrompt,
  renderHero,
}: {
  slug: string;
  title: string;
  collection?: "sites" | "scroll";
  category: Exclude<GalleryCategory, "All">;
  tone: "light" | "dark";
  stageBg: string;
  summary: string;
  contractId: DesignContractId;
  variantContracts: DesignContractId[];
  worldLaunch?: { layout: LayoutArchetypeId; style: StylePackId };
  cliCommand: string;
  aiPrompt: string;
  renderHero: () => React.ReactNode;
}): GalleryDesignItem {
  return {
    slug,
    title,
    collection,
    category,
    tone,
    stageBg,
    summary,
    contractId,
    variantContracts,
    worldLaunch,
    cliCommand,
    aiPrompt,
    sourceCode: bespokeHeroesRaw,
    renderThumbnail: () => <ScaledPreviewFrame bg={stageBg}>{renderHero()}</ScaledPreviewFrame>,
    renderLiveStage: () => <div className="min-h-[560px] w-full">{renderHero()}</div>,
  };
}

function makeDashboardBlueprint({
  slug,
  title,
  category,
  tone,
  summary,
  contractId,
  variantContracts,
  blueprintId,
}: {
  slug: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  tone: "light" | "dark";
  summary: string;
  contractId: DesignContractId;
  variantContracts: DesignContractId[];
  blueprintId: TaskBlueprintId;
}): GalleryDesignItem {
  const contract = DESIGN_CONTRACTS[contractId];
  return {
    slug,
    title,
    collection: "dashboards",
    category,
    tone,
    stageBg: contract.tokens.background,
    summary,
    contractId,
    variantContracts,
    supportsStates: true,
    cliCommand: "npx stagecraft-ui add blueprint:task-blueprints contracts --dir src/components/stagecraft",
    aiPrompt: `Build "${title}" using Stagecraft's "${contract.name}" DESIGN.md contract (${contract.tokens.background} canvas, ${contract.tokens.accent} single accent). Put the primary user action above any summary metrics and implement all 5 states (default, loading, empty, error with retry, success). Verify with \`npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning\`.`,
    sourceCode: taskBlueprintsRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg={contract.tokens.background}>
        <div
          style={{ ...(contractToCssVars(contract) as React.CSSProperties), background: contract.tokens.background }}
          className="h-full w-full p-4"
        >
          <TaskBlueprintRenderer blueprintId={blueprintId} state="default" />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: ({ contractId: activeId, bpState, onBpStateChange }) => {
      const c = DESIGN_CONTRACTS[activeId] ?? contract;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-[560px] w-full p-4 sm:p-6"
        >
          <TaskBlueprintRenderer
            blueprintId={blueprintId}
            state={bpState}
            onStateChange={onBpStateChange}
          />
        </div>
      );
    },
  };
}

export const GALLERY_CATALOG: GalleryDesignItem[] = [
  /* ── ROW 1: Iconic MotionSites Masterpieces + Full-Frame Attio CRM ── */
  makeBespokeSite({
    slug: "wild-pill-portal",
    title: "Wild Pill",
    category: "3D & Interactive",
    tone: "light",
    stageBg: "#f2f2f1",
    summary:
      "Warm paper canvas with sweeping SVG strokes where a hairline between WI and LD opens into a stadium-shaped floating-island video pill.",
    contractId: "a24",
    variantContracts: ["a24", "attio", "motionsites"],
    worldLaunch: { layout: "portal", style: "lusion-prism" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes archetype:portal --dir src/components/stagecraft",
    aiPrompt:
      "Recreate Wild Pill: #f2f2f1 paper canvas with sweeping white S-curve SVG lines, monumental Inter 800 'WI [stadium pill video] LD', drop-cap editorial footer, and interactive 'Let's Get Wild' collapse/reopen timeline.",
    renderHero: () => <WildPillHero />,
  }),
  makeBespokeSite({
    slug: "lumen-roof-solar",
    title: "Lumen Roof Solar Fog",
    category: "3D & Interactive",
    tone: "dark",
    stageBg: "#0b1426",
    summary:
      "Interactive Morning ↔ Night solar farmhouse hero: clicking the glass dock sinks the house into fog and swaps daylight to night.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "linear"],
    worldLaunch: { layout: "scrub", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Lumen Roof: layered blurred morning/night sky + transparent farmhouse cutout + interactive Morning/Night dock that sinks the house into fog during the light swap.",
    renderHero: () => <LumenRoofDayNightHero />,
  }),
  makeBespokeSite({
    slug: "reelmark-creator-reels",
    title: "Reelmark Curved Reels",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#F5F8EF",
    summary:
      "Soft mint studio (#F5F8EF), Inter Tight bold display, Caveat hand-drawn annotation, and 7 arched cylinder vertical video reel cards.",
    contractId: "attio",
    variantContracts: ["attio", "notion"],
    worldLaunch: { layout: "portal", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes scroll:horizontal-track --dir src/components/stagecraft",
    aiPrompt:
      "Build Reelmark creator marketplace hero: #F5F8EF mint studio, #08482D forest-green accents, Inter Tight headline, Caveat hand-drawn notes, and an arched 7-card vertical video reel.",
    renderHero: () => <ReelmarkCarouselHero />,
  }),
  makeDashboardBlueprint({
    slug: "attio-crm-workspace",
    title: "Attio Relational CRM",
    category: "B2B SaaS",
    tone: "light",
    summary:
      "Complete warm-alabaster CRM workspace with views rail, 6-row 1px hairline renewal table, tabular ARR commit, and all 5 real states.",
    contractId: "attio",
    variantContracts: ["attio", "notion", "stripe", "linear"],
    blueprintId: "crm-renewal-table",
  }),

  /* ── ROW 2: Orvante Monochrome · Vesper Agent Wave · Blendy Pastel Slider · Linear Admin ── */
  makeBespokeSite({
    slug: "orvante-monochrome-agency",
    title: "Orvante Branding Agency",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#dadada",
    summary:
      "Strict monochrome editorial hero (#dadada) with centered B&W studio portrait, frosted ORVANTE plate, Archivo display, and 400+/230+ stat cards.",
    contractId: "vercel",
    variantContracts: ["vercel", "a24"],
    worldLaunch: { layout: "swiss", style: "stripe-editorial" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Orvante monochrome editorial agency hero: #dadada stone canvas, centered B&W portrait with dark ORVANTE plate, segmented pill nav, Archivo 'PURE DESIGN ('25)', and Q Industrial feature card.",
    renderHero: () => <OrvanteMonochromeHero />,
  }),
  makeBespokeSite({
    slug: "vesper-agent-wave",
    title: "Vesper.ai Agent Wave",
    category: "AI Products",
    tone: "dark",
    stageBg: "#000000",
    summary:
      "Pure #000000 AI infrastructure viewport pairing a full-bleed glowing wave video with Instrument Serif italic accents and 3 hairline stats.",
    contractId: "cursor",
    variantContracts: ["cursor", "linear", "fey"],
    worldLaunch: { layout: "spatial", style: "lusion-prism" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Vesper.ai pure black #000000 hero with full-opacity wave video, Inter + Instrument Serif italic strictly on 'AI agents', and a 3-column 1px-bordered stats footer.",
    renderHero: () => <VesperAgentWaveHero />,
  }),
  makeBespokeSite({
    slug: "blendy-smoothie-slider",
    title: "Blendy Flavour Slider",
    category: "Luxury & Organic",
    tone: "light",
    stageBg: "#C2B0DC",
    summary:
      "Interactive 4-flavour pastel hero (Berry, Kiwi, Banana, Strawberry) with giant white Poppins display behind a cropped transparent bottle & fruit.",
    contractId: "a24",
    variantContracts: ["a24", "claude"],
    worldLaunch: { layout: "cinema", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Blendy interactive 4-flavour smoothie slider flooding the viewport in flat pastel (#C2B0DC, #B4D58A, #F3DA8A, #F2AFC0) with giant white Poppins word behind cropped transparent bottle and fruit cutouts.",
    renderHero: () => <BlendySmoothieSliderHero />,
  }),
  {
    slug: "linear-graphite-admin",
    title: "Linear Graphite Workspace",
    collection: "dashboards",
    category: "B2B SaaS",
    tone: "dark",
    stageBg: "#090a0d",
    summary:
      "Full collapsible sidebar SaaS workspace with ⌘K command palette, specular top-bevel cards, hover-crosshair chart, and live audit stream.",
    contractId: "linear",
    variantContracts: ["linear", "fey", "attio", "stripe"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build a Linear-grade dark SaaS workspace using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"linear-graphite\"`) with collapsible sidebar, ⌘K quick jump, KPI sparklines, and interactive SVG hover chart.",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#090a0d">
        <AdminMasterWorkspace initialStyle="linear-graphite" initialModule="analytics" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: ({ contractId }) => {
      const mapStyle =
        contractId === "attio"
          ? "attio-paper"
          : contractId === "stripe"
            ? "stripe-elevated"
            : contractId === "fey"
              ? "fey-oled"
              : "linear-graphite";
      return (
        <div className="min-h-[560px] p-3">
          <AdminMasterWorkspace initialStyle={mapStyle} initialModule="analytics" />
        </div>
      );
    },
  },

  /* ── ROW 3: Mossline Island · Claude Parchment AI · Meridian Treasury · Fey OLED ── */
  makeBespokeSite({
    slug: "moss-organic-parallax",
    title: "Mossline Living Planet",
    collection: "scroll",
    category: "Luxury & Organic",
    tone: "light",
    stageBg: "#e7ebe8",
    summary:
      "Misty #e7ebe8 sky with floating moss island transparent cutout overlapping Inter Tight display type, lime sensor chips, and fly-in video toggle.",
    contractId: "a24",
    variantContracts: ["a24", "attio"],
    worldLaunch: { layout: "scrub", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes scroll:depth-parallax --dir src/components/stagecraft",
    aiPrompt:
      "Build Mossline climate-tech hero: #e7ebe8 misty sky, #10291a forest ink, #c6f35c lime telemetry chips, Inter Tight headline tucked behind the transparent floating moss island cutout.",
    renderHero: () => <MosslineIslandHero />,
  }),
  makeDashboardBlueprint({
    slug: "claude-ai-approval-gate",
    title: "Claude Parchment AI Gate",
    category: "AI Products",
    tone: "light",
    summary:
      "Full warm-parchment human-in-the-loop MCP governance workspace: left agent-run queue, right exact SQL/Cloudflare diff, blast radius & Approve/Reject.",
    contractId: "claude",
    variantContracts: ["claude", "attio", "linear", "cursor"],
    blueprintId: "ai-approval-inbox",
  }),
  makeBespokeSite({
    slug: "pastel-treasury-fintech",
    title: "Meridian Corporate Treasury",
    category: "Fintech",
    tone: "light",
    stageBg: "#ffffff",
    summary:
      "Crisp 50/50 white-studio split pairing deep navy Stripe-caliber typography & 4.85% APY yield metrics with floating 3D pastel cards.",
    contractId: "stripe",
    variantContracts: ["stripe", "polar", "vercel"],
    worldLaunch: { layout: "stage", style: "stripe-editorial" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Meridian fintech treasury hero: clean 50/50 split on pure white, #0a2540 navy display type on left, floating 3D pastel cards video cleanly framed on right.",
    renderHero: () => <MeridianFintechHero />,
  }),
  {
    slug: "fey-oled-telemetry",
    title: "Fey OLED Financial Desk",
    collection: "dashboards",
    category: "Fintech",
    tone: "dark",
    stageBg: "#000000",
    summary:
      "Pure #000000 OLED telemetry dashboard with acid-volt #d4ff33 signals, tabular numerals, and zero visual noise.",
    contractId: "fey",
    variantContracts: ["fey", "linear", "stripe"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build a pure #000000 OLED financial telemetry dashboard using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"fey-oled\"`) with #d4ff33 volt highlights.",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#000000">
        <AdminMasterWorkspace initialStyle="fey-oled" initialModule="analytics" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] p-3">
        <AdminMasterWorkspace initialStyle="fey-oled" initialModule="analytics" />
      </div>
    ),
  },

  /* ── ROW 4: Kengo Villa · FIELD-01 Hardware · Flighty Ops · Haldoren Dive ── */
  makeBespokeSite({
    slug: "black-villa-architecture",
    title: "Kengo Villa Monolith",
    category: "Luxury & Organic",
    tone: "light",
    stageBg: "#f5f4ef",
    summary:
      "Warm limestone Swiss architectural split pairing Newsreader serif & footprint specs on the left with a framed Nordic villa video on the right.",
    contractId: "a24",
    variantContracts: ["a24", "vercel", "attio"],
    worldLaunch: { layout: "swiss", style: "stripe-editorial" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Kengo architectural showcase: #f5f4ef warm limestone split grid, Newsreader serif headline and spec ledger on left, framed Black Villa video on right with zero text collision.",
    renderHero: () => <KengoVillaMonolithHero />,
  }),
  makeBespokeSite({
    slug: "retro-orange-hardware",
    title: "FIELD-01 Audio Computer",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#efede8",
    summary:
      "Anodized aluminum industrial spec poster with Space Grotesk display, hardware specs, #ff4d00 safety-orange actuator, and framed 3D hardware.",
    contractId: "teenage-eng",
    variantContracts: ["teenage-eng", "vercel", "a24"],
    worldLaunch: { layout: "brutal", style: "nothing-dither" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes archetype:brutal --dir src/components/stagecraft",
    aiPrompt:
      "Build FIELD-01 industrial hardware launch page: #efede8 anodized grid, Space Grotesk specs and #ff4d00 CTA on left, framed Retro Orange Computer video on right.",
    renderHero: () => <Field01HardwareHero />,
  }),
  makeDashboardBlueprint({
    slug: "flighty-ops-exception-queue",
    title: "Flighty Delayed Ops Queue",
    category: "B2B SaaS",
    tone: "dark",
    summary:
      "Full dark operations dispatch center: 5-row delayed shipment queue on left with 1-click owner assignment, corridor utilization inspector on right.",
    contractId: "flighty",
    variantContracts: ["flighty", "attio", "linear", "teenage-eng"],
    blueprintId: "ops-exception-queue",
  }),
  makeBespokeSite({
    slug: "haldoren-screen-dive",
    title: "Haldoren Bezel Zoom-Dive",
    collection: "scroll",
    category: "3D & Interactive",
    tone: "dark",
    stageBg: "#0c0d12",
    summary:
      "Studio hardware bezel framing optical 3D Prism Ring motion, expanding 1.0x -> 2.12x on scroll into a live multi-case stage.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "raycast", "linear"],
    worldLaunch: { layout: "dive", style: "raycast-glass" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes archetype:dive --dir src/components/stagecraft",
    aiPrompt:
      "Install `ScrollZoomDive` via `npx stagecraft-ui add archetype:dive` to scale 1x -> 2.12x straight into a studio hardware display bezel on scroll.",
    renderHero: () => <HaldorenBezelDiveHero />,
  }),

  /* ── ROW 5: Soraia Silk · Stripe Spend · Karga Freight · Cyber Sentinel ── */
  makeBespokeSite({
    slug: "atelier-silk-light",
    title: "Soraia Silk Atelier",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#f6f7fb",
    summary:
      "Pale lilac-cream luxury skincare split pairing Newsreader italic editorial copy with a cleanly framed flowing Blue Silk video.",
    contractId: "a24",
    variantContracts: ["a24", "claude", "attio"],
    worldLaunch: { layout: "cinema", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes --dir src/components/stagecraft",
    aiPrompt:
      "Build Soraia luxury skincare hero: #f6f7fb silk-lilac split, Newsreader italic 'Light, clean, lifted.' on left, cleanly framed Blue Silk video on right.",
    renderHero: () => <SoraiaSilkAtelierHero />,
  }),
  makeDashboardBlueprint({
    slug: "stripe-billing-recovery",
    title: "Stripe Spend & Invoices",
    category: "Fintech",
    tone: "light",
    summary:
      "Full tactile pearl billing workspace with usage burn bar, hard monthly spend-cap validator, declined-card retry, and 4-row invoice ledger.",
    contractId: "stripe",
    variantContracts: ["stripe", "polar", "attio", "linear"],
    blueprintId: "billing-spend-control",
  }),
  makeBespokeSite({
    slug: "freight-video-scrubber",
    title: "Karga Freight Scrubber",
    collection: "scroll",
    category: "3D & Interactive",
    tone: "dark",
    stageBg: "#0a0c10",
    summary:
      "300vh frame-by-frame video.currentTime scroll-scrubbed aerial freight corridor with dark floor scrim and Archivo display typography.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "flighty"],
    worldLaunch: { layout: "scrub", style: "nothing-dither" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes archetype:scrub --dir src/components/stagecraft",
    aiPrompt:
      "Install `ScrollVideoScrubber` via `npx stagecraft-ui add archetype:scrub` to scrub the 24fps keyframe-dense aerial train clip across a 300vh sticky runway.",
    renderHero: () => <KargaFreightScrubberHero />,
  }),
  makeBespokeSite({
    slug: "cyber-sphere-defense",
    title: "Sentinel Zero-Trust Runtime",
    category: "DevTools",
    tone: "dark",
    stageBg: "#070a10",
    summary:
      "Split dark security hero pairing a live enclave attestation terminal on the left with the metallic Cyber Sphere 3D loop on the right.",
    contractId: "cursor",
    variantContracts: ["cursor", "linear", "fey"],
    worldLaunch: { layout: "cyberdeck", style: "crt-cyberdeck" },
    cliCommand: "npx stagecraft-ui add sites:bespoke-heroes archetype:cyberdeck --dir src/components/stagecraft",
    aiPrompt:
      "Build Sentinel cybersecurity split hero: Space Grotesk display + monospace enclave attestation terminal on left, Cyber Sphere 3D video cleanly framed on right.",
    renderHero: () => <CyberSphereSentinelHero />,
  }),

  /* ── ROW 6: Arc Copilot · Teenage Eng Console · Split Cinema OTP · Live Onboarding ── */
  {
    slug: "arc-frosted-ai-copilot",
    title: "Arc Frosted AI Copilot",
    collection: "dashboards",
    category: "AI Products",
    tone: "dark",
    stageBg: "#0a1019",
    summary:
      "Spatial translucent dark workspace featuring Incident Copilot, collapsible MCP tool-call traces, and live approval gate.",
    contractId: "supabase",
    variantContracts: ["supabase", "linear", "attio"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build an AI Copilot workspace using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"arc-frosted\"`, `initialModule=\"ai-copilot\"`).",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#0a1019">
        <AdminMasterWorkspace initialStyle="arc-frosted" initialModule="ai-copilot" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] p-3">
        <AdminMasterWorkspace initialStyle="arc-frosted" initialModule="ai-copilot" />
      </div>
    ),
  },
  makeDashboardBlueprint({
    slug: "teenage-eng-console",
    title: "Teenage Eng Spec Console",
    category: "DevTools",
    tone: "light",
    summary:
      "Full anodized-aluminum developer activation workspace pairing a 3-milestone curl trigger on the left with a live JSON event stream inspector on the right.",
    contractId: "teenage-eng",
    variantContracts: ["teenage-eng", "vercel", "attio", "cursor"],
    blueprintId: "onboarding-first-event",
  }),
  {
    slug: "split-cinema-otp-auth",
    title: "Split Cinema 6-Digit OTP",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    stageBg: "#05070b",
    summary:
      "Ambient video left panel with social proof paired with Google/GitHub SSO and interactive 6-digit OTP verification on the right.",
    contractId: "linear",
    variantContracts: ["linear", "clerk"],
    cliCommand: "npx stagecraft-ui add funnel:auth-screens --dir src/components/stagecraft",
    aiPrompt:
      "Install `SplitCinemaAuth` via `npx stagecraft-ui add funnel:auth-screens` for a split-screen OAuth + 6-digit OTP sign-in flow.",
    sourceCode: authScreensRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-6">
          <SplitCinemaAuth />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] p-4 sm:p-6">
        <SplitCinemaAuth />
      </div>
    ),
  },
  {
    slug: "live-onboarding-wizard",
    title: "4-Step Live Onboarding",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    stageBg: "#05070b",
    summary:
      "Guided SaaS workspace setup on the left with a real-time workspace preview on the right that updates on every keystroke.",
    contractId: "linear",
    variantContracts: ["linear", "attio"],
    cliCommand: "npx stagecraft-ui add funnel:onboarding-flow --dir src/components/stagecraft",
    aiPrompt:
      "Install `InteractiveOnboardingWizard` via `npx stagecraft-ui add funnel:onboarding-flow` for a 4-step guided setup with live workspace preview.",
    sourceCode: onboardingRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-6">
          <InteractiveOnboardingWizard />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] p-4 sm:p-6">
        <InteractiveOnboardingWizard />
      </div>
    ),
  },

  /* ── ROW 7: Stripe Pearl Admin · Polar Seat Pricing · SAML Glass Auth · CLI Device Auth ── */
  {
    slug: "stripe-pearl-workspace",
    title: "Stripe Pearl SaaS Admin",
    collection: "dashboards",
    category: "Fintech",
    tone: "light",
    stageBg: "#f6f8fa",
    summary:
      "Full light-mode Stripe/Polar workspace with pearl-gray canvas, tactile card elevation, accounts table, and slide-over inspector.",
    contractId: "stripe",
    variantContracts: ["stripe", "attio", "linear", "fey"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build a light-mode Stripe/Polar workspace using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"stripe-elevated\"`, `initialModule=\"accounts\"`).",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#f6f8fa">
        <AdminMasterWorkspace initialStyle="stripe-elevated" initialModule="accounts" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] p-3">
        <AdminMasterWorkspace initialStyle="stripe-elevated" initialModule="accounts" />
      </div>
    ),
  },
  makeDashboardBlueprint({
    slug: "polar-pricing-decision",
    title: "Polar Seat & Plan Picker",
    category: "Auth & Pricing",
    tone: "light",
    summary:
      "Full-frame 3-tier SaaS pricing with interactive seat estimator, transparent monthly math, and consistent single-CTA wording.",
    contractId: "polar",
    variantContracts: ["polar", "stripe", "attio", "linear"],
    blueprintId: "pricing-decision",
  }),
  {
    slug: "saml-passkey-auth",
    title: "SAML & Passkey Auth",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    stageBg: "#05070b",
    summary:
      "Centered glass sign-in card with automatic enterprise SAML domain detection (@acme.com) and Touch ID / WebAuthn Passkey.",
    contractId: "clerk",
    variantContracts: ["clerk", "linear"],
    cliCommand: "npx stagecraft-ui add funnel:auth-screens --dir src/components/stagecraft",
    aiPrompt:
      "Install `FloatingGlassAuth` via `npx stagecraft-ui add funnel:auth-screens` for auto-detected SAML SSO + Passkey login.",
    sourceCode: authScreensRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-6">
          <FloatingGlassAuth />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] p-4 sm:p-6">
        <FloatingGlassAuth />
      </div>
    ),
  },
  {
    slug: "interactive-roi-pricing",
    title: "ROI Pricing & Waitlist Kit",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    stageBg: "#05070b",
    summary:
      "Annual/monthly toggle, live seat & agent-run ROI sliders, 3 tier cards, viral referral waitlist, and changelog timeline.",
    contractId: "linear",
    variantContracts: ["linear", "polar"],
    cliCommand: "npx stagecraft-ui add funnel:funnel-pages --dir src/components/stagecraft",
    aiPrompt:
      "Install `RoiPricingBlock`, `ViralWaitlistBlock`, and `ChangelogTimelineBlock` via `npx stagecraft-ui add funnel:funnel-pages`.",
    sourceCode: funnelPagesRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-6">
          <RoiPricingBlock />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="min-h-[560px] space-y-6 p-4 sm:p-6">
        <RoiPricingBlock />
        <ViralWaitlistBlock />
        <ChangelogTimelineBlock />
        <TerminalDevAuth />
      </div>
    ),
  },
];

export const GALLERY_BY_SLUG: Record<string, GalleryDesignItem> = Object.fromEntries(
  GALLERY_CATALOG.map((item) => [item.slug, item]),
);
