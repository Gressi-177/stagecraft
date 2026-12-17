import React from "react";
import { ArrowUpRight } from "lucide-react";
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
import taskBlueprintsRaw from "@registry/blueprints/task-blueprints.tsx?raw";
import fullAdminRaw from "@registry/admin/full-admin-template.tsx?raw";
import authScreensRaw from "@registry/funnel/auth-screens.tsx?raw";
import onboardingRaw from "@registry/funnel/onboarding-flow.tsx?raw";
import funnelPagesRaw from "@registry/funnel/funnel-pages.tsx?raw";
import scrollPortalRaw from "@registry/scroll/scroll-portal-mask.tsx?raw";
import scrollScrubberRaw from "@registry/scroll/scroll-video-scrubber.tsx?raw";
import scrollHorizontalRaw from "@registry/scroll/scroll-horizontal-track.tsx?raw";
import scrollZoomDiveRaw from "@registry/scroll/scroll-zoom-dive.tsx?raw";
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

/* ── Verified HTTP 200 CloudFront MP4 & Cutout Media ─────────────────────────── */
const MEDIA = {
  wildPill:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4",
  freight:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4",
  reelmark:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4",
  prismRing:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  eclipseRing:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4",
  cyberSphere:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  blackVilla:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_144509_89e2d612-8af2-45c3-90f4-4831bc60715d.mp4",
  blueSilk:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_034306_165449ef-7d2e-4e81-850f-1939c5cb442d.mp4",
  chromeMannequin:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4",
  floatingBlossom:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261029_084141_6ac02cf2-9847-4e03-9a9c-81a4ec81dd93.mp4",
  pastelCards:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_154629_a31a2372-bd54-4f7e-ac9b-21246141a664.mp4",
  retroOrange:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_192508_4eecde4c-f835-4f4b-b255-eafd1156da99.mp4",
  mossStones:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_030633_ddbe5946-3728-4dc9-ad0a-2e81e5682c69.mp4",
  orbitBall:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260723_145606_ab143199-b593-4941-bb1b-9afca215416b.mp4",
  mossCutout:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png",
};

function VideoSitePreview({
  videoUrl,
  brand,
  headline,
  subline,
  tone,
  align = "left",
  serif = false,
  interactive = false,
  onLaunch,
}: {
  videoUrl: string;
  brand: string;
  headline: string;
  subline: string;
  tone: "light" | "dark";
  align?: "left" | "center";
  serif?: boolean;
  interactive?: boolean;
  onLaunch?: () => void;
}) {
  const isLight = tone === "light";
  const textCol = isLight ? "#141413" : "#ffffff";
  const mutedCol = isLight ? "rgba(20,20,19,0.72)" : "rgba(255,255,255,0.78)";
  const scrim = isLight
    ? "rgba(250,249,246,0.22)"
    : "rgba(9,10,13,0.34)";

  return (
    <div
      className={`relative w-full overflow-hidden ${
        interactive ? "h-[520px] rounded-xl" : "aspect-[16/10] rounded-xl"
      }`}
      style={{ background: isLight ? "#f4f3ef" : "#0b0c10" }}
    >
      <video
        src={videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: scrim }} />

      {/* Top Miniature Website Chrome */}
      <div
        className={`relative z-10 flex items-center justify-between ${
          interactive ? "px-8 pt-6 text-xs" : "px-4 pt-3 text-[9px]"
        }`}
        style={{ color: textCol }}
      >
        <span className="font-mono font-bold uppercase tracking-widest">{brand}</span>
        <div className="flex items-center gap-3 font-medium opacity-80">
          <span>Work</span>
          <span>Specs</span>
          <span>Launch</span>
        </div>
      </div>

      {/* Hero Typography Composition */}
      <div
        className={`relative z-10 flex h-[calc(100%-36px)] flex-col justify-end ${
          align === "center" ? "items-center text-center" : "items-start text-left"
        } ${interactive ? "p-8 sm:p-12" : "p-4"}`}
        style={{ color: textCol }}
      >
        <p
          className={`font-extrabold tracking-[-0.03em] ${
            interactive ? "max-w-xl text-4xl sm:text-5xl leading-[1.04]" : "max-w-[85%] text-[17px] leading-[1.06]"
          }`}
          style={{
            fontFamily: serif
              ? '"Newsreader", Georgia, serif'
              : '"Figtree", "Space Grotesk", system-ui, sans-serif',
          }}
        >
          {headline}
        </p>
        <p
          className={interactive ? "mt-3 max-w-md text-sm" : "mt-1 max-w-[80%] truncate text-[10px]"}
          style={{ color: mutedCol }}
        >
          {subline}
        </p>

        {interactive && onLaunch && (
          <button
            type="button"
            onClick={onLaunch}
            className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition hover:opacity-90"
            style={{
              background: isLight ? "#141413" : "#ffffff",
              color: isLight ? "#ffffff" : "#090a0d",
            }}
          >
            Launch full 280vh interactive world
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

function BlueprintSiteItem({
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
    summary,
    contractId,
    variantContracts,
    supportsStates: true,
    cliCommand: `npx stagecraft-ui add blueprint:task-blueprints contracts --dir src/components/stagecraft`,
    aiPrompt: `Build "${title}" using Stagecraft's "${contract.name}" DESIGN.md contract (${contract.tokens.background} canvas, ${contract.tokens.accent} single accent). Put the primary user action above any summary numbers and implement all 5 states (default, loading, empty, error with retry, success). Verify with \`npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning\`.`,
    sourceCode: taskBlueprintsRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg={contract.tokens.background}>
        <div style={contractToCssVars(contract) as React.CSSProperties} className="h-full w-full p-8">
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
          className="min-h-[480px] p-5 sm:p-8"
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
  /* ── ROW 1: Instant Visual Variety (Light Editorial · 3D Portal · Light Fintech · Dark AI) ── */
  {
    slug: "atelier-silk-light",
    title: "Atelier Silk & Linen",
    collection: "sites",
    category: "Editorial & Light",
    tone: "light",
    summary:
      "Airy pale-silk motion hero paired with serif editorial typography for luxury skincare, studio, and botanical brands.",
    contractId: "a24",
    variantContracts: ["a24", "claude", "attio"],
    worldLaunch: { layout: "cinema", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add archetype:cinema --dir src/components/stagecraft",
    aiPrompt: `Build a light editorial launch site inspired by "Atelier Silk & Linen". Use Newsreader serif headlines over the looping silk fabric video (${MEDIA.blueSilk}), warm alabaster #f4f1ea canvas, pure #111111 primary CTA, and scroll-scrubbed editorial storytelling. Run \`npx stagecraft-ui audit\` to verify 100/100.`,
    sourceCode: scrollPortalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.blueSilk}
        brand="ATELIER"
        headline="Light, clean, lifted."
        subline="Tactile botanical skincare engineered for calm daily rituals."
        tone="light"
        serif
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.blueSilk}
        brand="ATELIER"
        headline="Light, clean, lifted."
        subline="Tactile botanical skincare engineered for calm daily rituals."
        tone="light"
        serif
        interactive
        onLaunch={() => onLaunchWorld("cinema", "botanical-atelier")}
      />
    ),
  },
  {
    slug: "wild-pill-portal",
    title: "Wild Pill 3D Portal",
    collection: "sites",
    category: "3D & Interactive",
    tone: "dark",
    summary:
      "280vh sticky scroll runway expanding a 3D capsule portal into full-screen video, followed by word scrub and horizontal showreel.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "linear", "fey"],
    worldLaunch: { layout: "portal", style: "lusion-prism" },
    cliCommand: "npx stagecraft-ui add archetype:portal --dir src/components/stagecraft",
    aiPrompt: `Build a MotionSites-grade 280vh sticky portal-mask launch site using \`ScrollPortalMask\` + \`ScrollHorizontalTrack\` and looping 3D video (${MEDIA.wildPill}). Never set overflow-hidden on sticky ancestors; clip strictly on the inner h-screen sticky viewport.`,
    sourceCode: scrollPortalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.wildPill}
        brand="PORTAL"
        headline="ENTER THE PORTAL."
        subline="280vh expanding 3D clip-path runway + horizontal showreel."
        tone="dark"
        align="center"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.wildPill}
        brand="PORTAL"
        headline="ENTER THE PORTAL."
        subline="280vh expanding 3D clip-path runway + horizontal showreel."
        tone="dark"
        align="center"
        interactive
        onLaunch={() => onLaunchWorld("portal", "lusion-prism")}
      />
    ),
  },
  {
    slug: "pastel-treasury-fintech",
    title: "Pastel Card Treasury",
    collection: "sites",
    category: "Fintech",
    tone: "light",
    summary:
      "Floating 3D pastel debit cards on pure white studio lighting paired with deep navy Stripe-caliber typography.",
    contractId: "stripe",
    variantContracts: ["stripe", "polar", "vercel"],
    worldLaunch: { layout: "stage", style: "stripe-editorial" },
    cliCommand: "npx stagecraft-ui add archetype:stage --dir src/components/stagecraft",
    aiPrompt: `Build a bright fintech treasury landing page using the Stripe DESIGN.md contract (#f6f9fc canvas, #0a2540 navy ink, #635bff accent) over the floating pastel cards video (${MEDIA.pastelCards}). Keep tabular numerals and a single unambiguous primary CTA.`,
    sourceCode: funnelPagesRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.pastelCards}
        brand="MERIDIAN"
        headline="Borderless treasury."
        subline="Multi-currency cards and real-time spend controls for modern teams."
        tone="light"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.pastelCards}
        brand="MERIDIAN"
        headline="Borderless treasury."
        subline="Multi-currency cards and real-time spend controls for modern teams."
        tone="light"
        interactive
        onLaunch={() => onLaunchWorld("stage", "stripe-editorial")}
      />
    ),
  },
  {
    slug: "attio-crm-workspace",
    title: "Attio Relational CRM",
    collection: "dashboards",
    category: "B2B SaaS",
    tone: "light",
    summary:
      "Warm alabaster CRM renewal table with 1px hairline dividers, tabular ARR sorting, inline follow-up logging, and 5 real states.",
    contractId: "attio",
    variantContracts: ["attio", "notion", "stripe", "linear"],
    supportsStates: true,
    cliCommand: "npx stagecraft-ui add blueprint:task-blueprints contracts --dir src/components/stagecraft",
    aiPrompt: `Build an Attio-caliber relational CRM screen using Stagecraft's Attio DESIGN.md contract (#faf9f6 canvas, 1px #e5e3dc hairlines, #2563eb single accent). Include search, ARR at risk, inline follow-up action, and all 5 states (default, loading, empty, error, success).`,
    sourceCode: taskBlueprintsRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#faf9f6">
        <div
          style={contractToCssVars(DESIGN_CONTRACTS.attio) as React.CSSProperties}
          className="h-full w-full p-8"
        >
          <TaskBlueprintRenderer blueprintId="crm-renewal-table" state="default" />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: ({ contractId, bpState, onBpStateChange }) => {
      const c = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.attio;
      return (
        <div
          style={{ ...(contractToCssVars(c) as React.CSSProperties), background: c.tokens.background }}
          className="min-h-[480px] p-5 sm:p-8"
        >
          <TaskBlueprintRenderer
            blueprintId="crm-renewal-table"
            state={bpState}
            onStateChange={onBpStateChange}
          />
        </div>
      );
    },
  },

  /* ── ROW 2: Architecture · Linear Admin · Retro Orange · Eclipse AI ── */
  {
    slug: "black-villa-architecture",
    title: "Black Villa Monolith",
    collection: "sites",
    category: "Luxury & Organic",
    tone: "light",
    summary:
      "Minimalist modern black architecture framed by pines against a crisp white sky with Swiss hairline grid precision.",
    contractId: "vercel",
    variantContracts: ["vercel", "a24", "attio"],
    worldLaunch: { layout: "swiss", style: "stripe-editorial" },
    cliCommand: "npx stagecraft-ui add archetype:swiss --dir src/components/stagecraft",
    aiPrompt: `Build a Swiss architectural showcase using the Black Villa video (${MEDIA.blackVilla}), pure white sky negative space, 1px hairline spec grid, and tight Figtree display typography.`,
    sourceCode: scrollPortalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.blackVilla}
        brand="MONOLITH"
        headline="Quiet architecture."
        subline="Nordic timber & blackened steel residences built for permanence."
        tone="light"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.blackVilla}
        brand="MONOLITH"
        headline="Quiet architecture."
        subline="Nordic timber & blackened steel residences built for permanence."
        tone="light"
        interactive
        onLaunch={() => onLaunchWorld("swiss", "stripe-editorial")}
      />
    ),
  },
  {
    slug: "linear-graphite-admin",
    title: "Linear Graphite Workspace",
    collection: "dashboards",
    category: "B2B SaaS",
    tone: "dark",
    summary:
      "Full collapsible sidebar SaaS workspace with ⌘K command palette, specular top-bevel cards, hover-crosshair chart, and live audit stream.",
    contractId: "linear",
    variantContracts: ["linear", "fey", "attio", "stripe"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt: `Build a Linear-grade dark SaaS workspace using Stagecraft \`AdminMasterWorkspace\` (\`initialStyle="linear-graphite"\`). Include collapsible sidebar, ⌘K quick jump, tabular KPI sparklines, interactive SVG crosshair chart, and live audit stream.`,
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
        <div className="p-3">
          <AdminMasterWorkspace initialStyle={mapStyle} initialModule="analytics" />
        </div>
      );
    },
  },
  {
    slug: "retro-orange-hardware",
    title: "Retro Orange Studio",
    collection: "sites",
    category: "Editorial & Light",
    tone: "light",
    summary:
      "Playful industrial hardware hero on pure studio white inspired by Teenage Engineering with safety-orange actuators.",
    contractId: "teenage-eng",
    variantContracts: ["teenage-eng", "vercel", "a24"],
    worldLaunch: { layout: "brutal", style: "nothing-dither" },
    cliCommand: "npx stagecraft-ui add archetype:brutal --dir src/components/stagecraft",
    aiPrompt: `Build an industrial hardware launch page using the Teenage Engineering DESIGN.md contract (#e8e6e1 canvas, #ff4d00 safety-orange single CTA) and looping orange hardware video (${MEDIA.retroOrange}).`,
    sourceCode: scrollZoomDiveRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.retroOrange}
        brand="FIELD-01"
        headline="PLAYFUL HARDWARE."
        subline="Tactile pocket synthesizer and audio computer for studio desks."
        tone="light"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.retroOrange}
        brand="FIELD-01"
        headline="PLAYFUL HARDWARE."
        subline="Tactile pocket synthesizer and audio computer for studio desks."
        tone="light"
        interactive
        onLaunch={() => onLaunchWorld("brutal", "nothing-dither")}
      />
    ),
  },
  {
    slug: "eclipse-ai-kernel",
    title: "Eclipse AI Kernel",
    collection: "sites",
    category: "AI Products",
    tone: "dark",
    summary:
      "High-drama burning solar arc on pure black obsidian for flagship AI model launches and autonomous developer platforms.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "linear", "cursor"],
    worldLaunch: { layout: "spatial", style: "lusion-prism" },
    cliCommand: "npx stagecraft-ui add archetype:spatial --dir src/components/stagecraft",
    aiPrompt: `Build a dark flagship AI launch hero over the Eclipse Ring video (${MEDIA.eclipseRing}) with centered Figtree display typography, high-contrast white pill CTA, and zero decorative clutter.`,
    sourceCode: scrollPortalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.eclipseRing}
        brand="ECLIPSE"
        headline="AUTONOMOUS KERNEL."
        subline="Sub-30ms inference routing across 14 sovereign edge clusters."
        tone="dark"
        align="center"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.eclipseRing}
        brand="ECLIPSE"
        headline="AUTONOMOUS KERNEL."
        subline="Sub-30ms inference routing across 14 sovereign edge clusters."
        tone="dark"
        align="center"
        interactive
        onLaunch={() => onLaunchWorld("spatial", "lusion-prism")}
      />
    ),
  },

  /* ── ROW 3: Claude AI Gate · Freight Scrubber · Fey OLED · Split Cinema OTP ── */
  BlueprintSiteItem({
    slug: "claude-ai-approval-gate",
    title: "Claude Parchment AI Gate",
    category: "AI Products",
    tone: "light",
    summary:
      "Warm parchment human-in-the-loop MCP approval inbox showing exact SQL/Stripe diff, blast radius, and Approve / Reject actions.",
    contractId: "claude",
    variantContracts: ["claude", "attio", "linear", "cursor"],
    blueprintId: "ai-approval-inbox",
  }),
  {
    slug: "freight-video-scrubber",
    title: "Freight Frame Scrubber",
    collection: "scroll",
    category: "3D & Interactive",
    tone: "dark",
    summary:
      "300vh true video.currentTime scroll-scrubbed aerial clip that seeks frame-by-frame as the user scrolls.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "flighty"],
    worldLaunch: { layout: "scrub", style: "nothing-dither" },
    cliCommand: "npx stagecraft-ui add archetype:scrub --dir src/components/stagecraft",
    aiPrompt: `Install \`ScrollVideoScrubber\` via \`npx stagecraft-ui add scroll:video-scrubber\` and scrub the 24fps keyframe-dense aerial clip (${MEDIA.freight}) linearly with scroll progress inside a 300vh sticky runway.`,
    sourceCode: scrollScrubberRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.freight}
        brand="FREIGHT"
        headline="GLOBAL AUTONOMY."
        subline="Frame-by-frame scroll-scrubbed logistics cinema."
        tone="dark"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.freight}
        brand="FREIGHT"
        headline="GLOBAL AUTONOMY."
        subline="Frame-by-frame scroll-scrubbed logistics cinema."
        tone="dark"
        interactive
        onLaunch={() => onLaunchWorld("scrub", "nothing-dither")}
      />
    ),
  },
  {
    slug: "fey-oled-telemetry",
    title: "Fey OLED Financial Desk",
    collection: "dashboards",
    category: "Fintech",
    tone: "dark",
    summary:
      "Pure #000000 OLED telemetry dashboard with acid-volt #d4ff33 signals, tabular numerals, and zero visual noise.",
    contractId: "fey",
    variantContracts: ["fey", "linear", "stripe"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt: `Build a pure #000000 OLED financial telemetry dashboard using Stagecraft \`AdminMasterWorkspace\` (\`initialStyle="fey-oled"\`) with #d4ff33 volt highlights and tabular-nums alignment.`,
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#000000">
        <AdminMasterWorkspace initialStyle="fey-oled" initialModule="analytics" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-3">
        <AdminMasterWorkspace initialStyle="fey-oled" initialModule="analytics" />
      </div>
    ),
  },
  {
    slug: "split-cinema-otp-auth",
    title: "Split Cinema 6-Digit OTP",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    summary:
      "Ambient video left panel with social proof paired with Google/GitHub SSO and interactive 6-digit OTP verification on the right.",
    contractId: "linear",
    variantContracts: ["linear", "clerk"],
    cliCommand: "npx stagecraft-ui add funnel:auth-screens --dir src/components/stagecraft",
    aiPrompt: `Install \`SplitCinemaAuth\` via \`npx stagecraft-ui add funnel:auth-screens\` for a split-screen OAuth + 6-digit OTP sign-in flow.`,
    sourceCode: authScreensRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-8">
          <SplitCinemaAuth />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-4 sm:p-6">
        <SplitCinemaAuth />
      </div>
    ),
  },

  /* ── ROW 4: Chrome Couture · Stripe Billing · Haldoren Dive · Flighty Ops ── */
  {
    slug: "chrome-prism-couture",
    title: "Chrome Prism Couture",
    collection: "sites",
    category: "AI Products",
    tone: "light",
    summary:
      "Glossy black sculptural figure with prism face on pure white studio cyclorama for fashion-tech and creative AI launches.",
    contractId: "vercel",
    variantContracts: ["vercel", "a24"],
    worldLaunch: { layout: "playground", style: "stripe-editorial" },
    cliCommand: "npx stagecraft-ui add archetype:playground --dir src/components/stagecraft",
    aiPrompt: `Build a bright white-studio fashion-AI launch page using the Chrome Mannequin video (${MEDIA.chromeMannequin}), asymmetric left editorial typography, and monochrome Vercel tokens.`,
    sourceCode: scrollPortalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.chromeMannequin}
        brand="PRISM LAB"
        headline="Generative couture."
        subline="Real-time material synthesis for physical fashion ateliers."
        tone="light"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.chromeMannequin}
        brand="PRISM LAB"
        headline="Generative couture."
        subline="Real-time material synthesis for physical fashion ateliers."
        tone="light"
        interactive
        onLaunch={() => onLaunchWorld("playground", "stripe-editorial")}
      />
    ),
  },
  BlueprintSiteItem({
    slug: "stripe-billing-recovery",
    title: "Stripe Spend & Recovery",
    category: "Fintech",
    tone: "light",
    summary:
      "Tactile pearl billing guardrail with hard monthly spend cap validation recovery and inline declined-card retry.",
    contractId: "stripe",
    variantContracts: ["stripe", "polar", "attio", "linear"],
    blueprintId: "billing-spend-control",
  }),
  {
    slug: "haldoren-screen-dive",
    title: "Haldoren Screen Dive",
    collection: "scroll",
    category: "3D & Interactive",
    tone: "dark",
    summary:
      "280vh camera dive scaling 1x -> 2.12x straight into a studio display bezel followed by heavy-spring 3D film crawl.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "raycast"],
    worldLaunch: { layout: "dive", style: "raycast-glass" },
    cliCommand: "npx stagecraft-ui add archetype:dive --dir src/components/stagecraft",
    aiPrompt: `Install \`ScrollZoomDive\` via \`npx stagecraft-ui add archetype:dive\` to zoom straight into a live display bezel on scroll with optical Prism Ring motion (${MEDIA.prismRing}).`,
    sourceCode: scrollZoomDiveRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.prismRing}
        brand="HALDOREN"
        headline="SCROLL INTO THE WORK."
        subline="280vh hardware bezel zoom-dive + stacking case deck."
        tone="dark"
        align="center"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.prismRing}
        brand="HALDOREN"
        headline="SCROLL INTO THE WORK."
        subline="280vh hardware bezel zoom-dive + stacking case deck."
        tone="dark"
        align="center"
        interactive
        onLaunch={() => onLaunchWorld("dive", "raycast-glass")}
      />
    ),
  },
  BlueprintSiteItem({
    slug: "flighty-ops-exception-queue",
    title: "Flighty Delayed Ops Queue",
    category: "B2B SaaS",
    tone: "dark",
    summary:
      "Task-first operations triage surfacing urgent delayed shipments above summary counts with 1-click owner assignment and 5 states.",
    contractId: "flighty",
    variantContracts: ["flighty", "attio", "linear", "teenage-eng"],
    blueprintId: "ops-exception-queue",
  }),

  /* ── ROW 5: Moss Organic · Live 4-Step Onboarding · Cyber Sphere · Arc AI Copilot ── */
  {
    slug: "moss-organic-parallax",
    title: "Moss Stones Depth Planes",
    collection: "scroll",
    category: "Luxury & Organic",
    tone: "light",
    summary:
      "Organic mossy boulders under crisp white sky with transparent 3D alpha cutout parallax and parting scroll curtains.",
    contractId: "a24",
    variantContracts: ["a24", "claude", "attio"],
    worldLaunch: { layout: "scrub", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add scroll:depth-parallax --dir src/components/stagecraft",
    aiPrompt: `Install \`ScrollDepthParallax\` via \`npx stagecraft-ui add scroll:depth-parallax\` pairing the Moss Stones backdrop (${MEDIA.mossStones}) with the transparent alpha cutout (${MEDIA.mossCutout}).`,
    sourceCode: scrollScrubberRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.mossStones}
        brand="VERDANT"
        headline="Grounded in nature."
        subline="Multi-plane alpha depth parallax and parting editorial curtains."
        tone="light"
        serif
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.mossStones}
        brand="VERDANT"
        headline="Grounded in nature."
        subline="Multi-plane alpha depth parallax and parting editorial curtains."
        tone="light"
        serif
        interactive
        onLaunch={() => onLaunchWorld("scrub", "botanical-atelier")}
      />
    ),
  },
  {
    slug: "live-onboarding-wizard",
    title: "4-Step Live Onboarding",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    summary:
      "Guided SaaS workspace setup on the left with a real-time workspace preview on the right that updates on every keystroke.",
    contractId: "linear",
    variantContracts: ["linear", "attio"],
    cliCommand: "npx stagecraft-ui add funnel:onboarding-flow --dir src/components/stagecraft",
    aiPrompt: `Install \`InteractiveOnboardingWizard\` via \`npx stagecraft-ui add funnel:onboarding-flow\` for a 4-step guided setup with live workspace preview.`,
    sourceCode: onboardingRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-8">
          <InteractiveOnboardingWizard />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-4 sm:p-6">
        <InteractiveOnboardingWizard />
      </div>
    ),
  },
  {
    slug: "cyber-sphere-defense",
    title: "Cyber Sphere Defense",
    collection: "sites",
    category: "DevTools",
    tone: "dark",
    summary:
      "Metallic robotic sphere with optical telemetry over deep navy for red-team cybersecurity, zero-knowledge, and defense AI.",
    contractId: "cursor",
    variantContracts: ["cursor", "linear", "fey"],
    worldLaunch: { layout: "cyberdeck", style: "crt-cyberdeck" },
    cliCommand: "npx stagecraft-ui add archetype:cyberdeck --dir src/components/stagecraft",
    aiPrompt: `Build a cybersecurity runtime landing page using the Cyber Sphere video (${MEDIA.cyberSphere}) and dense monospace telemetry controls.`,
    sourceCode: scrollHorizontalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.cyberSphere}
        brand="SENTINEL"
        headline="ZERO-TRUST RUNTIME."
        subline="Hardware-isolated sandboxes for autonomous code execution."
        tone="dark"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.cyberSphere}
        brand="SENTINEL"
        headline="ZERO-TRUST RUNTIME."
        subline="Hardware-isolated sandboxes for autonomous code execution."
        tone="dark"
        interactive
        onLaunch={() => onLaunchWorld("cyberdeck", "crt-cyberdeck")}
      />
    ),
  },
  {
    slug: "arc-frosted-ai-copilot",
    title: "Arc Frosted AI Copilot",
    collection: "dashboards",
    category: "AI Products",
    tone: "dark",
    summary:
      "Spatial translucent dark workspace featuring Incident Copilot, collapsible MCP tool-call traces, and live approval gate.",
    contractId: "supabase",
    variantContracts: ["supabase", "linear", "attio"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt: `Build an AI Copilot workspace using Stagecraft \`AdminMasterWorkspace\` (\`initialStyle="arc-frosted"\`, \`initialModule="ai-copilot"\`) with model selector and MCP tool traces.`,
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#0a1019">
        <AdminMasterWorkspace initialStyle="arc-frosted" initialModule="ai-copilot" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-3">
        <AdminMasterWorkspace initialStyle="arc-frosted" initialModule="ai-copilot" />
      </div>
    ),
  },

  /* ── ROW 6: Floating Blossom · ROI Pricing · Orbit Network · Teenage Eng Ops ── */
  {
    slug: "floating-blossom-spa",
    title: "Emerald Blossom Ritual",
    collection: "sites",
    category: "Luxury & Organic",
    tone: "dark",
    summary:
      "White blossom drifting over dark emerald water with restrained Newsreader italic headlines for luxury hospitality & beauty.",
    contractId: "a24",
    variantContracts: ["a24", "claude"],
    worldLaunch: { layout: "cinema", style: "botanical-atelier" },
    cliCommand: "npx stagecraft-ui add archetype:cinema --dir src/components/stagecraft",
    aiPrompt: `Build a luxury botanical sanctuary hero over the Floating Blossom video (${MEDIA.floatingBlossom}) with Newsreader italic display type and minimal monochrome navigation.`,
    sourceCode: scrollPortalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.floatingBlossom}
        brand="KYOTO HOUSE"
        headline="Stillness in motion."
        subline="Private thermal baths and botanical architecture."
        tone="dark"
        serif
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.floatingBlossom}
        brand="KYOTO HOUSE"
        headline="Stillness in motion."
        subline="Private thermal baths and botanical architecture."
        tone="dark"
        serif
        interactive
        onLaunch={() => onLaunchWorld("cinema", "botanical-atelier")}
      />
    ),
  },
  {
    slug: "interactive-roi-pricing",
    title: "Seat & ROI Pricing Ledger",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    summary:
      "Annual/monthly toggle, live seat & agent-run ROI sliders, 3 tier cards, and interactive FAQ accordion.",
    contractId: "polar",
    variantContracts: ["polar", "stripe", "linear"],
    cliCommand: "npx stagecraft-ui add funnel:funnel-pages --dir src/components/stagecraft",
    aiPrompt: `Install \`RoiPricingBlock\` via \`npx stagecraft-ui add funnel:funnel-pages\` with interactive seat/usage sliders and live monthly savings math.`,
    sourceCode: funnelPagesRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-6">
          <RoiPricingBlock />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-4 sm:p-6">
        <RoiPricingBlock />
      </div>
    ),
  },
  {
    slug: "orbit-protocol-network",
    title: "Orbit Compute Protocol",
    collection: "sites",
    category: "DevTools",
    tone: "dark",
    summary:
      "Silver spiky 3D sphere with orbital geometry over matte charcoal for developer infrastructure, science, and protocol launches.",
    contractId: "vercel",
    variantContracts: ["vercel", "cursor", "linear"],
    worldLaunch: { layout: "split", style: "linear-obsidian" },
    cliCommand: "npx stagecraft-ui add archetype:split --dir src/components/stagecraft",
    aiPrompt: `Build a developer protocol launch site using the Orbit Ball video (${MEDIA.orbitBall}), asymmetric split terminal hero, and high-contrast monochrome spec tables.`,
    sourceCode: scrollHorizontalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.orbitBall}
        brand="ORBIT"
        headline="VERIFIABLE COMPUTE."
        subline="Deterministic distributed execution for AI infrastructure."
        tone="dark"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.orbitBall}
        brand="ORBIT"
        headline="VERIFIABLE COMPUTE."
        subline="Deterministic distributed execution for AI infrastructure."
        tone="dark"
        interactive
        onLaunch={() => onLaunchWorld("split", "linear-obsidian")}
      />
    ),
  },
  BlueprintSiteItem({
    slug: "teenage-eng-console",
    title: "Teenage Eng Spec Console",
    category: "DevTools",
    tone: "light",
    summary:
      "Anodized aluminum light canvas with Space Grotesk specs, safety-orange primary action, and live webhook onboarding states.",
    contractId: "teenage-eng",
    variantContracts: ["teenage-eng", "vercel", "attio", "cursor"],
    blueprintId: "onboarding-first-event",
  }),

  /* ── ROW 7: Horizontal Rail · SAML Passkey · CLI Device Auth · Viral Waitlist ── */
  {
    slug: "horizontal-showreel-rail",
    title: "Horizontal Showreel Rail",
    collection: "scroll",
    category: "3D & Interactive",
    tone: "dark",
    summary:
      "280vh sticky scroll runway mapping vertical scroll smoothly into a 5-card horizontal 3D video gallery.",
    contractId: "motionsites",
    variantContracts: ["motionsites", "linear"],
    worldLaunch: { layout: "portal", style: "lusion-prism" },
    cliCommand: "npx stagecraft-ui add scroll:horizontal-track --dir src/components/stagecraft",
    aiPrompt: `Install \`ScrollHorizontalTrack\` via \`npx stagecraft-ui add scroll:horizontal-track\` to drive a smooth horizontal showreel from vertical scroll (${MEDIA.reelmark}).`,
    sourceCode: scrollHorizontalRaw,
    renderThumbnail: () => (
      <VideoSitePreview
        videoUrl={MEDIA.reelmark}
        brand="REELMARK"
        headline="HORIZONTAL SHOWREEL."
        subline="Vertical scroll mapped to a pinned 5-card motion filmstrip."
        tone="dark"
        align="center"
      />
    ),
    renderLiveStage: ({ onLaunchWorld }) => (
      <VideoSitePreview
        videoUrl={MEDIA.reelmark}
        brand="REELMARK"
        headline="HORIZONTAL SHOWREEL."
        subline="Vertical scroll mapped to a pinned 5-card motion filmstrip."
        tone="dark"
        align="center"
        interactive
        onLaunch={() => onLaunchWorld("portal", "lusion-prism")}
      />
    ),
  },
  {
    slug: "saml-passkey-auth",
    title: "SAML & Passkey Auth",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    summary:
      "Centered glass sign-in card with automatic enterprise SAML domain detection (@acme.com) and Touch ID / WebAuthn Passkey.",
    contractId: "clerk",
    variantContracts: ["clerk", "linear"],
    cliCommand: "npx stagecraft-ui add funnel:auth-screens --dir src/components/stagecraft",
    aiPrompt: `Install \`FloatingGlassAuth\` via \`npx stagecraft-ui add funnel:auth-screens\` for auto-detected SAML SSO + Passkey login.`,
    sourceCode: authScreensRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="p-8">
          <FloatingGlassAuth />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-4 sm:p-6">
        <FloatingGlassAuth />
      </div>
    ),
  },
  {
    slug: "cli-device-code-auth",
    title: "Developer CLI Device Auth",
    collection: "flows",
    category: "DevTools",
    tone: "dark",
    summary:
      "Monospace OAuth2 PKCE device-code verification screen for CLI tools and local developer agents.",
    contractId: "cursor",
    variantContracts: ["cursor", "linear"],
    cliCommand: "npx stagecraft-ui add funnel:auth-screens --dir src/components/stagecraft",
    aiPrompt: `Install \`TerminalDevAuth\` via \`npx stagecraft-ui add funnel:auth-screens\` for CLI OAuth2 device-code approval.`,
    sourceCode: authScreensRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#06080d">
        <div className="p-10">
          <TerminalDevAuth />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-4 sm:p-8">
        <TerminalDevAuth />
      </div>
    ),
  },
  {
    slug: "stripe-pearl-workspace",
    title: "Stripe Pearl SaaS Admin",
    collection: "dashboards",
    category: "Fintech",
    tone: "light",
    summary:
      "Full light-mode Stripe/Polar workspace with pearl-gray canvas, tactile card elevation, accounts table, and slide-over inspector.",
    contractId: "stripe",
    variantContracts: ["stripe", "attio", "linear", "fey"],
    cliCommand: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
    aiPrompt: `Build a light-mode Stripe/Polar workspace using Stagecraft \`AdminMasterWorkspace\` (\`initialStyle="stripe-elevated"\`, \`initialModule="accounts"\`).`,
    sourceCode: fullAdminRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#f6f8fa">
        <AdminMasterWorkspace initialStyle="stripe-elevated" initialModule="accounts" />
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="p-3">
        <AdminMasterWorkspace initialStyle="stripe-elevated" initialModule="accounts" />
      </div>
    ),
  },
  {
    slug: "viral-waitlist-changelog",
    title: "Viral Referral Waitlist",
    collection: "flows",
    category: "Auth & Pricing",
    tone: "dark",
    summary:
      "Live queue counter with instant referral link generator paired with filterable product changelog timeline.",
    contractId: "linear",
    variantContracts: ["linear", "attio"],
    cliCommand: "npx stagecraft-ui add funnel:funnel-pages --dir src/components/stagecraft",
    aiPrompt: `Install \`ViralWaitlistBlock\` and \`ChangelogTimelineBlock\` via \`npx stagecraft-ui add funnel:funnel-pages\`.`,
    sourceCode: funnelPagesRaw,
    renderThumbnail: () => (
      <ScaledPreviewFrame bg="#05070b">
        <div className="space-y-6 p-8">
          <ViralWaitlistBlock />
          <ChangelogTimelineBlock />
        </div>
      </ScaledPreviewFrame>
    ),
    renderLiveStage: () => (
      <div className="space-y-6 p-4 sm:p-6">
        <ViralWaitlistBlock />
        <ChangelogTimelineBlock />
      </div>
    ),
  },
];

export const GALLERY_BY_SLUG: Record<string, GalleryDesignItem> = Object.fromEntries(
  GALLERY_CATALOG.map((item) => [item.slug, item]),
);
