import React from "react";
import {
  DESIGN_CONTRACTS,
  type DesignContractId,
  contractToCssVars,
} from "@registry/design-contracts";
import type { AdminStyleId } from "@registry/admin-styles";
import {
  type BlueprintState,
  TaskBlueprintRenderer,
  type TaskBlueprintId,
} from "@registry/blueprints/task-blueprints";
import {
  BlendySmoothiePage,
  CyberSphereSentinelPage,
  Field01HardwarePage,
  HaldorenDivePage,
  KargaFreightPage,
  KengoVillaPage,
  LumenRoofSolarPage,
  MeridianTreasuryPage,
  MosslinePlanetPage,
  OrvanteAgencyPage,
  ReelmarkCreatorPage,
  SoraiaSilkPage,
  VesperAgentWavePage,
  WildPillPage,
  type SiteRenderMode,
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
import scrollFlagshipsRaw from "@registry/sites/scroll-flagships.tsx?raw";
import editorialLightRaw from "@registry/sites/editorial-light-pages.tsx?raw";
import techProductRaw from "@registry/sites/tech-product-pages.tsx?raw";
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
  cliCommand: string;
  aiPrompt: string;
  sourceCode: string;
  renderThumbnail: () => React.ReactNode;
  renderLiveStage: (ctx: LiveStageContext) => React.ReactNode;
  renderFullPage: (ctx: LiveStageContext) => React.ReactNode;
}

function extractTaggedSource(raw: string, slug: string): string {
  const startMarker = `// @stagecraft-source-start: ${slug}`;
  const endMarker = `// @stagecraft-source-end: ${slug}`;
  const start = raw.indexOf(startMarker);
  const end = raw.indexOf(endMarker);
  if (start === -1 || end === -1 || end <= start) return raw;
  const headerEnd = raw.indexOf("// @stagecraft-source-start:");
  const header = headerEnd > 0 ? raw.slice(0, headerEnd).trimEnd() : "";
  const body = raw.slice(start + startMarker.length, end).trim();
  return header ? `${header}\n\n${body}\n` : `${body}\n`;
}

function mapContractToAdminStyle(contractId: DesignContractId): AdminStyleId {
  if (contractId === "attio" || contractId === "notion") return "attio-paper";
  if (contractId === "stripe" || contractId === "polar") return "stripe-elevated";
  if (contractId === "fey") return "fey-oled";
  if (contractId === "supabase") return "arc-frosted";
  return "linear-graphite";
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
  cliCommand,
  aiPrompt,
  rawFile,
  renderPage,
}: {
  slug: string;
  title: string;
  collection?: "sites" | "scroll";
  category: Exclude<GalleryCategory, "All">;
  tone: "light" | "dark";
  stageBg: string;
  summary: string;
  contractId: DesignContractId;
  cliCommand: string;
  aiPrompt: string;
  rawFile: string;
  renderPage: (mode: SiteRenderMode) => React.ReactNode;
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
    cliCommand,
    aiPrompt,
    sourceCode: extractTaggedSource(rawFile, slug),
    renderThumbnail: () => (
      <ScaledPreviewFrame bg={stageBg}>{renderPage("thumbnail")}</ScaledPreviewFrame>
    ),
    renderLiveStage: () => <div className="w-full">{renderPage("stage")}</div>,
    renderFullPage: () => <div className="min-h-screen w-full">{renderPage("full")}</div>,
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
    cliCommand:
      "npx stagecraft-ui add blueprint:task-blueprints contracts --dir src/components/stagecraft",
    aiPrompt: `Build "${title}" using Stagecraft's "${contract.name}" DESIGN.md contract (${contract.tokens.background} canvas, ${contract.tokens.accent} single accent). Put the primary user action above any summary metrics and implement all 5 states (default, loading, empty, error with retry, success). Verify with \`npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning\`.`,
    sourceCode: taskBlueprintsRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg={contract.tokens.background}>
        <div
          style={{
            ...(contractToCssVars(contract) as React.CSSProperties),
            background: contract.tokens.background,
          }}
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
          style={{
            ...(contractToCssVars(c) as React.CSSProperties),
            background: c.tokens.background,
          }}
          className="min-h-[580px] w-full p-4 sm:p-6"
        >
          <TaskBlueprintRenderer
            blueprintId={blueprintId}
            state={bpState}
            onStateChange={onBpStateChange}
          />
        </div>
      );
    },
    renderFullPage: ({ contractId: activeId, bpState, onBpStateChange }) => {
      const c = DESIGN_CONTRACTS[activeId] ?? contract;
      return (
        <div
          style={{
            ...(contractToCssVars(c) as React.CSSProperties),
            background: c.tokens.background,
          }}
          className="flex min-h-screen w-full items-center justify-center p-4 sm:p-8"
        >
          <div className="w-full max-w-6xl">
            <TaskBlueprintRenderer
              blueprintId={blueprintId}
              state={bpState}
              onStateChange={onBpStateChange}
            />
          </div>
        </div>
      );
    },
  };
}

export const GALLERY_CATALOG: GalleryDesignItem[] = [
  /* ── ROW 1: Iconic Full-Page Sites + Full-Frame Attio CRM ── */
  makeBespokeSite({
    slug: "wild-pill-portal",
    title: "Wild Pill",
    category: "3D & Interactive",
    tone: "light",
    stageBg: "#f2f2f1",
    summary:
      "Full multi-section overland expedition site: sweeping paper S-curves, scroll-expanding WI [island pill] LD portal, 4-route ledger, and day-rate estimator.",
    contractId: "a24",
    cliCommand: "npx stagecraft-ui add sites:scroll-flagships --dir src/components/stagecraft",
    aiPrompt:
      "Build Wild Pill full-page site: #f2f2f1 paper canvas with sweeping white S-curve SVG lines, scroll-expanding WI [stadium video pill] LD runway, 4-route expedition ledger, and interactive trip duration estimator.",
    rawFile: scrollFlagshipsRaw,
    renderPage: (mode) => <WildPillPage mode={mode} />,
  }),
  makeBespokeSite({
    slug: "lumen-roof-solar",
    title: "Lumen Roof Solar Fog",
    category: "3D & Interactive",
    tone: "dark",
    stageBg: "#0b1426",
    summary:
      "Full interactive Morning ↔ Night solar site: fog-sinking farmhouse hero synchronized with a live 24-hour battery & 7-year $0 bill calculator.",
    contractId: "motionsites",
    cliCommand: "npx stagecraft-ui add sites:tech-product-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Lumen Roof full-page site: Morning/Night fog-sinking farmhouse hero synchronized with a live roof-size solar array, battery backup, and 7-year $0 utility offset calculator.",
    rawFile: techProductRaw,
    renderPage: (mode) => <LumenRoofSolarPage mode={mode} />,
  }),
  makeBespokeSite({
    slug: "reelmark-creator-reels",
    title: "Reelmark Curved Reels",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#F5F8EF",
    summary:
      "Full mint-studio creator marketplace: arched 7-card vertical video reel hero, interactive category brief pipeline, and transparent 4/12-reel packs.",
    contractId: "attio",
    cliCommand: "npx stagecraft-ui add sites:editorial-light-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Reelmark full-page site: #F5F8EF mint studio, #08482D forest accents, arched 7-card vertical video reel hero, niche-filtered 72h creator workflow, and 2-tier reel packs.",
    rawFile: editorialLightRaw,
    renderPage: (mode) => <ReelmarkCreatorPage mode={mode} />,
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
      "Full monochrome agency site (#dadada): B&W portrait hero with frosted ORVANTE plate, interactive '24–'25 archive showcase, and stark black retainer manifesto.",
    contractId: "vercel",
    cliCommand: "npx stagecraft-ui add sites:editorial-light-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Orvante full-page agency site: #dadada monochrome portrait hero with ORVANTE plate, interactive selected archive showcase with monochrome photography, and #111111 retainer footer.",
    rawFile: editorialLightRaw,
    renderPage: (mode) => <OrvanteAgencyPage mode={mode} />,
  }),
  makeBespokeSite({
    slug: "vesper-agent-wave",
    title: "Vesper.ai Agent Wave",
    category: "AI Products",
    tone: "dark",
    stageBg: "#000000",
    summary:
      "Pure #000000 AI infrastructure site: wave video hero with Instrument Serif italic, interactive microVM policy & SDK tabs, and edge latency ledger.",
    contractId: "cursor",
    cliCommand: "npx stagecraft-ui add sites:tech-product-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Vesper.ai full-page site on pure #000000: glowing wave video hero, Instrument Serif italic emphasis, deterministic microVM execution trace with TypeScript/Policy/Audit tabs, and compute footer.",
    rawFile: techProductRaw,
    renderPage: (mode) => <VesperAgentWavePage mode={mode} />,
  }),
  makeBespokeSite({
    slug: "blendy-smoothie-slider",
    title: "Blendy Flavour Slider",
    category: "Luxury & Organic",
    tone: "light",
    stageBg: "#C2B0DC",
    summary:
      "Full dynamic 4-flavour pastel site: switching Berry/Kiwi/Banana/Strawberry re-colors the entire page, updates cold-press macros, and drives the 12-bottle box builder.",
    contractId: "a24",
    cliCommand: "npx stagecraft-ui add sites:editorial-light-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Blendy full-page interactive pastel smoothie site: 4-flavour bottle slider re-coloring the whole page, dynamic cold-pressed nutrition ledger, and interactive 12-bottle variety box builder.",
    rawFile: editorialLightRaw,
    renderPage: (mode) => <BlendySmoothiePage mode={mode} />,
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
    variantContracts: ["linear", "fey", "supabase", "attio", "stripe"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build a Linear-grade dark SaaS workspace using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"linear-graphite\"`) with collapsible sidebar, ⌘K quick jump, KPI sparklines, and interactive SVG hover chart.",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#090a0d">
        <AdminMasterWorkspace initialStyle="linear-graphite" initialModule="analytics" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: ({ contractId }) => (
      <div className="min-h-[580px] p-3">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="analytics"
        />
      </div>
    ),
    renderFullPage: ({ contractId }) => (
      <div className="min-h-screen w-full p-3 sm:p-5">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="analytics"
        />
      </div>
    ),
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
      "Full climate-telemetry site: floating moss island cutout + fly-in video toggle, interactive 3-strata biosphere sensor JSON explorer, and ISO-14064 forest ledger.",
    contractId: "a24",
    cliCommand: "npx stagecraft-ui add sites:scroll-flagships --dir src/components/stagecraft",
    aiPrompt:
      "Build Mossline full-page site: #e7ebe8 misty sky hero with floating moss island cutout, interactive 3-strata biosphere sensor telemetry JSON explorer, and #10291a audited carbon footer.",
    rawFile: scrollFlagshipsRaw,
    renderPage: (mode) => <MosslinePlanetPage mode={mode} />,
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
      "Full corporate treasury site: 50/50 pastel-cards hero, interactive $500K–$25M overnight T-bill 4.85% APY yield calculator, and instant global rails footer.",
    contractId: "stripe",
    cliCommand: "npx stagecraft-ui add sites:tech-product-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Meridian full-page fintech treasury site: white-studio 50/50 split hero with floating 3D cards, interactive 4.85% APY vs 0.15% checking calculator, and instant global settlement rails.",
    rawFile: techProductRaw,
    renderPage: (mode) => <MeridianTreasuryPage mode={mode} />,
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
    variantContracts: ["fey", "linear", "supabase", "stripe"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build a pure #000000 OLED financial telemetry dashboard using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"fey-oled\"`) with #d4ff33 volt highlights.",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#000000">
        <AdminMasterWorkspace initialStyle="fey-oled" initialModule="analytics" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: ({ contractId }) => (
      <div className="min-h-[580px] p-3">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="analytics"
        />
      </div>
    ),
    renderFullPage: ({ contractId }) => (
      <div className="min-h-screen w-full p-3 sm:p-5">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="analytics"
        />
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
      "Full Swiss architectural site: warm limestone Newsreader serif hero, interactive 3-residence spatial schedule (Kyoto/Oslo/Hakone), and private viewing colophon.",
    contractId: "a24",
    cliCommand: "npx stagecraft-ui add sites:editorial-light-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Kengo Atelier full-page architectural site: #f5f4ef warm limestone split hero, interactive Kyoto/Oslo/Hakone residence schedule, and material provenance footer.",
    rawFile: editorialLightRaw,
    renderPage: (mode) => <KengoVillaPage mode={mode} />,
  }),
  makeBespokeSite({
    slug: "retro-orange-hardware",
    title: "FIELD-01 Audio Computer",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#efede8",
    summary:
      "Full industrial hardware launch site: anodized aluminum hero with #ff4d00 CTA, interactive 4-engine DSP matrix, CNC specs, and Batch #04 parts manifest.",
    contractId: "teenage-eng",
    cliCommand: "npx stagecraft-ui add sites:tech-product-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build FIELD-01 full-page industrial hardware site: #efede8 anodized grid, #ff4d00 actuators, interactive 4-engine DSP signal matrix, CNC dimension ledger, and in-the-box manifest.",
    rawFile: techProductRaw,
    renderPage: (mode) => <Field01HardwarePage mode={mode} />,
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
      "Full scroll-dive studio site: 240vh sticky hardware bezel scaling smoothly on scroll with 3-film reel switcher, filterable client commissions, and studio colophon.",
    contractId: "motionsites",
    cliCommand: "npx stagecraft-ui add sites:scroll-flagships --dir src/components/stagecraft",
    aiPrompt:
      "Build Haldoren Studio full-page scroll-dive site: 240vh sticky hardware bezel zoom-dive with 3 selectable optical reels, filterable commissions archive, and Stockholm/Tokyo footer.",
    rawFile: scrollFlagshipsRaw,
    renderPage: (mode) => <HaldorenDivePage mode={mode} />,
  }),

  /* ── ROW 5: Soraia Silk · Stripe Spend · Karga Freight · Cyber Sentinel ── */
  makeBespokeSite({
    slug: "atelier-silk-light",
    title: "Soraia Silk Atelier",
    category: "Editorial & Light",
    tone: "light",
    stageBg: "#f6f7fb",
    summary:
      "Full Parisian skincare site: Newsreader italic Blue Silk split hero, 72-hour clinical corneometer assay, and interactive 3-step cellular ritual.",
    contractId: "a24",
    cliCommand: "npx stagecraft-ui add sites:editorial-light-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Soraia full-page luxury skincare site: #f6f7fb silk-lilac split hero, clinical bio-silk peptide hydration assay, and interactive 3-step ritual selector.",
    rawFile: editorialLightRaw,
    renderPage: (mode) => <SoraiaSilkPage mode={mode} />,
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
      "Full scroll-scrubbed rail logistics site: 250vh sticky video.currentTime frame scrubber with KM telemetry HUD, 4-corridor efficiency matrix, and 4.8 MW bogie specs.",
    contractId: "motionsites",
    cliCommand: "npx stagecraft-ui add sites:scroll-flagships --dir src/components/stagecraft",
    aiPrompt:
      "Build Karga Rail full-page scroll-scrubbed site: 250vh sticky video.currentTime aerial freight runway with live KM progress HUD, interactive continental corridor telemetry, and bogie hardware specs.",
    rawFile: scrollFlagshipsRaw,
    renderPage: (mode) => <KargaFreightPage mode={mode} />,
  }),
  makeBespokeSite({
    slug: "cyber-sphere-defense",
    title: "Sentinel Zero-Trust Runtime",
    category: "DevTools",
    tone: "dark",
    stageBg: "#070a10",
    summary:
      "Full enclave security site: split Cyber Sphere 3D hero, interactive 4-ring kernel isolation & attestation log inspector, and bare-metal deployment matrix.",
    contractId: "cursor",
    cliCommand: "npx stagecraft-ui add sites:tech-product-pages --dir src/components/stagecraft",
    aiPrompt:
      "Build Sentinel full-page zero-trust runtime site: split Cyber Sphere 3D hero, interactive 4-ring Seccomp/SEV-SNP/Merkle attestation terminal, and Nitro/bare-metal deployment footer.",
    rawFile: techProductRaw,
    renderPage: (mode) => <CyberSphereSentinelPage mode={mode} />,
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
    variantContracts: ["supabase", "linear", "fey", "attio"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Build an AI Copilot workspace using Stagecraft `AdminMasterWorkspace` (`initialStyle=\"arc-frosted\"`, `initialModule=\"ai-copilot\"`).",
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#0a1019">
        <AdminMasterWorkspace initialStyle="arc-frosted" initialModule="ai-copilot" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: ({ contractId }) => (
      <div className="min-h-[580px] p-3">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="ai-copilot"
        />
      </div>
    ),
    renderFullPage: ({ contractId }) => (
      <div className="min-h-screen w-full p-3 sm:p-5">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="ai-copilot"
        />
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
    variantContracts: ["linear", "cursor", "fey"],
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
    renderLiveStage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-[580px] p-4 sm:p-6"
        >
          <SplitCinemaAuth />
        </div>
      );
    },
    renderFullPage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="flex min-h-screen w-full items-center justify-center p-4 sm:p-10"
        >
          <div className="w-full max-w-5xl">
            <SplitCinemaAuth />
          </div>
        </div>
      );
    },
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
    variantContracts: ["linear", "cursor", "fey"],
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
    renderLiveStage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-[580px] p-4 sm:p-6"
        >
          <InteractiveOnboardingWizard />
        </div>
      );
    },
    renderFullPage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="flex min-h-screen w-full items-center justify-center p-4 sm:p-10"
        >
          <div className="w-full max-w-5xl">
            <InteractiveOnboardingWizard />
          </div>
        </div>
      );
    },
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
    renderLiveStage: ({ contractId }) => (
      <div className="min-h-[580px] p-3">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="accounts"
        />
      </div>
    ),
    renderFullPage: ({ contractId }) => (
      <div className="min-h-screen w-full p-3 sm:p-5">
        <AdminMasterWorkspace
          initialStyle={mapContractToAdminStyle(contractId)}
          initialModule="accounts"
        />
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
    contractId: "linear",
    variantContracts: ["linear", "cursor", "fey"],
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
    renderLiveStage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-[580px] p-4 sm:p-6"
        >
          <FloatingGlassAuth />
        </div>
      );
    },
    renderFullPage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="flex min-h-screen w-full items-center justify-center p-4 sm:p-10"
        >
          <div className="w-full max-w-xl">
            <FloatingGlassAuth />
          </div>
        </div>
      );
    },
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
    variantContracts: ["linear", "cursor", "fey"],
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
    renderLiveStage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-[580px] space-y-6 p-4 sm:p-6"
        >
          <RoiPricingBlock />
          <ViralWaitlistBlock />
          <ChangelogTimelineBlock />
          <TerminalDevAuth />
        </div>
      );
    },
    renderFullPage: ({ contractId }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.linear;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-screen w-full px-4 py-10 sm:px-8"
        >
          <div className="mx-auto max-w-6xl space-y-10">
            <RoiPricingBlock />
            <ViralWaitlistBlock />
            <ChangelogTimelineBlock />
            <TerminalDevAuth />
          </div>
        </div>
      );
    },
  },
];

export const GALLERY_BY_SLUG: Record<string, GalleryDesignItem> = Object.fromEntries(
  GALLERY_CATALOG.map((item) => [item.slug, item]),
);
