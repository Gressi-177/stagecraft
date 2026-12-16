import type { StreamScenario } from "@registry/agent-streamer";
import type { BentoCopy } from "@registry/bento-scenes";

export type Lang = "vi" | "en";

export interface ShowcaseCopy {
  nav: {
    stage: string;
    bento: string;
    proof: string;
    pricing: string;
    cta: string;
  };
  hero: {
    eyebrowChip: string;
    eyebrowText: string;
    h1Before: string;
    h1Italic: string;
    h1After: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  stage: {
    title: string;
    statusLabel: string;
    scenarios: StreamScenario[];
    labels: {
      pending: string;
      approved: string;
      approveBtn: string;
      editBtn: string;
      resetHint: string;
      autoLabel: string;
    };
  };
  bentoHeader: {
    eyebrow: string;
    titleBefore: string;
    titleItalic: string;
    sub: string;
  };
  bento: BentoCopy;
  proof: {
    eyebrow: string;
    titleBefore: string;
    titleItalic: string;
    stats: { num: string; label: string; note: string }[];
    disclaimer: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    monthly: string;
    yearly: string;
    tiers: {
      key: string;
      name: string;
      monthly: string;
      yearly: string;
      period: string;
      badge?: string;
      featured?: boolean;
      features: string[];
      cta: string;
    }[];
    freeNote: string;
  };
  dock: {
    useStyle: string;
    modalTitle: string;
    modalSub: string;
    copyPrompt: string;
    copied: string;
  };
}

export const SHOWCASE_COPY: Record<Lang, ShowcaseCopy> = {
  vi: {
    nav: {
      stage: "Sân khấu MCP",
      bento: "Kiến trúc",
      proof: "Số liệu thật",
      pricing: "Bảng giá",
      cta: "Dùng Style này",
    },
    hero: {
      eyebrowChip: "STAGECRAFT · 6 STYLE PACKS",
      eyebrowText: "WebGL Shader theo màu Brand + Sân khấu UI tự diễn hoạt",
      h1Before: "Bớt bận rộn. Thêm ",
      h1Italic: "kinh doanh thật",
      h1After: " từ 1 câu lệnh.",
      lede: "Nhập một đường link hoặc ảnh thực đơn. Điều phối Brand DNA, lịch 30 ngày và bài đăng đa kênh ngay trong ChatGPT & Claude — không một chữ nào tự đăng khi chưa có duyệt của bạn.",
      ctaPrimary: "Nhận Kế hoạch tăng trưởng",
      ctaSecondary: "Cài Stagecraft vào Agent",
    },
    stage: {
      title: "Busynezz Operator Workspace",
      statusLabel: "MCP CONNECTED",
      scenarios: [
        {
          id: "dna",
          step: "01",
          label: "Brand DNA & Catalog",
          prompt:
            "Đọc menu ảnh chụp của Roast & Co. Café, khóa giá thật vào Catalog v2 và xác định 3 khoảnh khắc khách nhớ tới quán.",
          traces: [
            { tool: "catalog_verify", detail: "3 offerings locked · 0 guesses", ms: "38ms" },
            { tool: "brand_dna_confirm", detail: "Tone: direct, zero fluff", ms: "54ms" },
            { tool: "buying_moments_map", detail: "10:00 office · 14:30 focus", ms: "61ms" },
          ],
          previewChannel: "CATALOG V2 · VERIFIED SOURCE OF TRUTH",
          previewPriceTag: "145.000đ · Verified",
          previewTitle: "Combo Nhóm Văn Phòng (4 ly) · Cà phê muối & Cold Brew",
          previewBody:
            "Mọi bài đăng AI sinh ra về sau đều tham chiếu trực tiếp Catalog v2 này — chặn đứng tình trạng AI tự bịa giá khuyến mãi.",
        },
        {
          id: "mcp",
          step: "02",
          label: "ChatGPT / Claude MCP",
          prompt:
            "Lên Plan 3 bài cho tuần sau nhắm khoảnh khắc đặt nhóm 10h sáng. Dùng Hook tự thú cho Threads và carousel cho Instagram.",
          traces: [
            { tool: "brand_context_read", detail: "Loaded Brand DNA v2", ms: "29ms" },
            { tool: "recipe_apply", detail: "Hook: confession · 3 channels", ms: "84ms" },
            { tool: "plan_stage", detail: "3 drafts → PENDING_APPROVAL", ms: "47ms" },
          ],
          previewChannel: "THREADS · THỨ 3 · 09:45",
          previewPriceTag: "Combo 145.000đ",
          previewTitle: "\"10h sáng cả team nhìn nhau không biết uống gì?\"",
          previewBody:
            "Thay vì gom đơn 30 phút rồi giao trễ, Combo Văn Phòng 4 ly (145.000đ) giao tách đá trong 20 phút quanh Quận 1 — giữ tỉnh tới 5h chiều.",
        },
        {
          id: "approval",
          step: "03",
          label: "Operator Approval",
          prompt:
            "Kiểm tra toàn bộ bài viết, hình ảnh và khung giờ trước khi ký duyệt ràng buộc lên hàng đợi OAuth.",
          traces: [
            { tool: "approval_diff_check", detail: "No unreviewed edits", ms: "19ms" },
            { tool: "oauth_slot_validate", detail: "Threads + IG + TikTok ready", ms: "41ms" },
            { tool: "audit_hash_seal", detail: "Binding Operator signature", ms: "16ms" },
          ],
          previewChannel: "PLAN #14 · SẴN SÀNG KÝ DUYỆT",
          previewPriceTag: "0% Auto-Post",
          previewTitle: "3 bài đăng đã gắn đúng Catalog & khung giờ vàng",
          previewBody:
            "Nếu bạn chỉnh sửa bất kỳ chữ nào sau khi duyệt, hệ thống tự động hủy trạng thái duyệt và yêu cầu xác nhận lại.",
        },
      ],
      labels: {
        pending: "Chờ Operator duyệt",
        approved: "Đã duyệt & xếp lịch",
        approveBtn: "Duyệt Plan (3 bài)",
        editBtn: "Sửa bài (Hủy duyệt)",
        resetHint: "Mọi chỉnh sửa sau khi duyệt sẽ tự động đặt lại trạng thái chờ duyệt.",
        autoLabel: "Auto-play",
      },
    },
    bentoHeader: {
      eyebrow: "01 · INTERACTIVE MICRO-SCENES (KHÔNG XẾP HỘP CHỮ RỖNG)",
      titleBefore: "Mỗi khối giao diện là một ",
      titleItalic: "hoạt cảnh sống",
      sub: "Thay vì 4 ô icon + 3 dòng chữ vô hồn, mỗi thẻ Bento trong Stagecraft đi kèm tương tác thật để khách hàng hiểu sản phẩm trong 5 giây.",
    },
    bento: {
      c1Tag: "01 · MCP ROUTER",
      c1Title: "Một khung chat, điều phối 6 nền tảng OAuth",
      c1Body: "Kết nối ChatGPT hoặc Claude vào busynezz.com/mcp để dựng bản nháp chuẩn format từng nền tảng.",
      c2Tag: "02 · CATALOG GUARD",
      c2Title: "Khóa giá thật, chặn AI bịa thông số",
      c2Body: "Mọi con số, combo và chính sách đều đối soát cứng từ phiên bản Catalog đã xác nhận.",
      c3Tag: "03 · KEYBOARD-FIRST",
      c3Title: "Thao tác tức thì bằng Command Palette",
      c3Body: "Gõ thử bên dưới để lọc nhanh tác vụ Plan, kiểm tra Hook ROI hoặc chuyển Brand DNA.",
      c4Tag: "04 · LIVE TELEMETRY",
      c4Title: "Đo lường hiệu quả từng Hook & chủ đề",
      c4Body: "Rê chuột dọc biểu đồ để xem tiến trình 448.065 lượt xem Threads thực tế trong 30 ngày.",
    },
    proof: {
      eyebrow: "02 · BẰNG CHỨNG ĐO LƯỜNG RÕ RÀNG",
      titleBefore: "Số liệu thật từ tài khoản vận hành, ",
      titleItalic: "không hứa hão.",
      stats: [
        { num: "448.065", label: "Lượt xem Threads (30 ngày)", note: "Tài khoản Founder · 29/10 – 27/11" },
        { num: "926K", label: "Tổng lượt xem 5 bài TikTok", note: "Áp dụng Category Recipe & Hook" },
        { num: "69K", label: "Lượt xem Pinterest / tháng", note: "Nhóm hồ sơ kinh doanh thực tế" },
        { num: "0%", label: "Tự động đăng không phép", note: "100% qua Operator Approval" },
      ],
      disclaimer:
        "Minh bạch: Số liệu ghi nhận từ ảnh chụp tài khoản thực tế được cung cấp. Lượt xem không bảo chứng doanh thu hay cam kết kết quả.",
    },
    pricing: {
      eyebrow: "03 · BẢNG GIÁ ARCHITECTURAL LEDGER",
      title: "Bắt đầu miễn phí, nâng cấp khi kênh tăng trưởng.",
      monthly: "Theo tháng",
      yearly: "Theo năm (-17%)",
      tiers: [
        {
          key: "weekly",
          name: "Trải Nghiệm Tuần",
          monthly: "$5",
          yearly: "$5",
          period: "/ 7 ngày",
          features: ["15 bài đăng / 7 ngày", "1 Kênh · 1 Brand", "ChatGPT & Claude MCP"],
          cta: "Thử 7 ngày",
        },
        {
          key: "personal",
          name: "Cá Nhân",
          monthly: "$17",
          yearly: "$14",
          period: "/ tháng",
          features: ["100 bài đăng / tháng", "4 Kênh · 1 Brand", "Brand DNA & Reports"],
          cta: "Chọn Cá Nhân",
        },
        {
          key: "growth",
          name: "Tăng Trưởng",
          monthly: "$35",
          yearly: "$29",
          period: "/ tháng",
          badge: "Phổ biến",
          featured: true,
          features: ["300 bài đăng / tháng", "10 Kênh · 3 Brand · 3 seats", "Chia sẻ duyệt Plan cho team"],
          cta: "Chọn Tăng Trưởng",
        },
        {
          key: "business",
          name: "Doanh Nghiệp",
          monthly: "$170",
          yearly: "$142",
          period: "/ tháng",
          features: ["3.000 bài đăng / tháng", "100 Kênh · 30 Brand", "20 thành viên & nhiều chuỗi"],
          cta: "Chọn Doanh Nghiệp",
        },
      ],
      freeNote: "Khởi tạo Kế hoạch tăng trưởng và 3 bản nháp Free demo miễn phí — không cần thẻ tín dụng.",
    },
    dock: {
      useStyle: "Lấy Code & Prompt",
      modalTitle: "Cài đặt Style Pack này cho dự án của bạn",
      modalSub: "100% MIT Open-Source · Tương thích Claude Code, Antigravity, Cursor, Codex & shadcn registry.",
      copyPrompt: "Copy Agent Prompt",
      copied: "Đã copy!",
    },
  },
  en: {
    nav: {
      stage: "Live Stage",
      bento: "Micro-Scenes",
      proof: "Evidence",
      pricing: "Pricing",
      cta: "Use This Style",
    },
    hero: {
      eyebrowChip: "STAGECRAFT · 6 STYLE PACKS",
      eyebrowText: "Brand-Synced WebGL Shaders + Choreographed UI Stages",
      h1Before: "Less busywork. More ",
      h1Italic: "real business",
      h1After: " from one prompt.",
      lede: "Start with one website link or menu photo. Direct Brand DNA, a 30-day Smart Calendar, and multi-Channel drafts inside ChatGPT & Claude — nothing ever publishes without your Approval.",
      ctaPrimary: "Get Your Growth Blueprint",
      ctaSecondary: "Install Stagecraft Skill",
    },
    stage: {
      title: "Busynezz Operator Workspace",
      statusLabel: "MCP CONNECTED",
      scenarios: [
        {
          id: "dna",
          step: "01",
          label: "Brand DNA & Catalog",
          prompt:
            "Parse Roast & Co. Café's menu photo, lock verified prices into Catalog v2, and map 3 high-intent Buying Moments.",
          traces: [
            { tool: "catalog_verify", detail: "3 offerings locked · 0 guesses", ms: "38ms" },
            { tool: "brand_dna_confirm", detail: "Voice: direct, zero fluff", ms: "54ms" },
            { tool: "buying_moments_map", detail: "10:00 office · 14:30 focus", ms: "61ms" },
          ],
          previewChannel: "CATALOG V2 · VERIFIED SOURCE OF TRUTH",
          previewPriceTag: "145,000đ · Verified",
          previewTitle: "Office 4-Cup Combo · Signature Salted Coffee & Cold Brew",
          previewBody:
            "Every AI draft references this locked Catalog version — eliminating invented prices or unapproved discounts.",
        },
        {
          id: "mcp",
          step: "02",
          label: "ChatGPT / Claude MCP",
          prompt:
            "Stage a 3-post Plan targeting the 10am office group order moment. Confession hook for Threads, carousel for Instagram.",
          traces: [
            { tool: "brand_context_read", detail: "Loaded Brand DNA v2", ms: "29ms" },
            { tool: "recipe_apply", detail: "Hook: confession · 3 channels", ms: "84ms" },
            { tool: "plan_stage", detail: "3 drafts → PENDING_APPROVAL", ms: "47ms" },
          ],
          previewChannel: "THREADS · TUE · 09:45",
          previewPriceTag: "Combo 145,000đ",
          previewTitle: "\"10am and the whole team still debating coffee?\"",
          previewBody:
            "Skip 30-minute group order chaos. Our 4-cup Office Combo (145,000đ) arrives ice-separated in 20 minutes across District 1.",
        },
        {
          id: "approval",
          step: "03",
          label: "Operator Approval",
          prompt:
            "Inspect every caption, media asset, and OAuth time slot before signing binding Operator Approval.",
          traces: [
            { tool: "approval_diff_check", detail: "No unreviewed edits", ms: "19ms" },
            { tool: "oauth_slot_validate", detail: "Threads + IG + TikTok ready", ms: "41ms" },
            { tool: "audit_hash_seal", detail: "Binding Operator signature", ms: "16ms" },
          ],
          previewChannel: "PLAN #14 · READY FOR SIGNATURE",
          previewPriceTag: "0% Auto-Post",
          previewTitle: "3 scheduled posts grounded in verified Catalog data",
          previewBody:
            "Editing any approved draft before publishing automatically invalidates the signature and requests fresh Approval.",
        },
      ],
      labels: {
        pending: "Pending Operator Approval",
        approved: "Approved & Queued",
        approveBtn: "Approve Plan (3 Posts)",
        editBtn: "Simulate Edit (Reset)",
        resetHint: "Any post-approval edit automatically resets the binding approval state.",
        autoLabel: "Auto-play",
      },
    },
    bentoHeader: {
      eyebrow: "01 · INTERACTIVE MICRO-SCENES (ZERO DEAD TEXT BOXES)",
      titleBefore: "Every feature block is a ",
      titleItalic: "living micro-scene",
      sub: "Instead of generic icon-plus-text cards, every Bento tile ships a real interactive primitive visitors can touch in 5 seconds.",
    },
    bento: {
      c1Tag: "01 · MCP ROUTER",
      c1Title: "One AI conversation, 6 OAuth Channels",
      c1Body: "Connect ChatGPT or Claude to busynezz.com/mcp to stage native drafts across every connected social platform.",
      c2Tag: "02 · CATALOG GUARD",
      c2Title: "Verified offerings, zero price hallucinations",
      c2Body: "Every price, item variant, and policy is pulled strictly from your Operator-confirmed Catalog.",
      c3Tag: "03 · KEYBOARD-FIRST",
      c3Title: "Instant workflow control via Command Palette",
      c3Body: "Type below to filter real actions — stage a 30-day Plan, inspect Hook ROI, or verify Brand DNA.",
      c4Tag: "04 · LIVE TELEMETRY",
      c4Title: "Track every Hook Type and Buying Moment",
      c4Body: "Scrub across the curve to inspect the 30-day progression to 448,065 organic Threads views.",
    },
    proof: {
      eyebrow: "02 · REAL ACCOUNT EVIDENCE",
      titleBefore: "Measured in real numbers, ",
      titleItalic: "never hype.",
      stats: [
        { num: "448,065", label: "Founder Threads views (30d)", note: "29 Oct – 27 Nov supplied screenshot" },
        { num: "926K", label: "5-post TikTok aggregate", note: "Grounded Category Recipes & Hooks" },
        { num: "69K", label: "Monthly Pinterest views", note: "Supplied Business profile cohort" },
        { num: "0%", label: "Unapproved auto-publishing", note: "100% bound to Operator Approval" },
      ],
      disclaimer:
        "Disclosure: Results shown come from supplied account screenshots. Views never prove sales or guarantee future outcomes.",
    },
    pricing: {
      eyebrow: "03 · ARCHITECTURAL PRICING LEDGER",
      title: "Start free, upgrade as your Channels grow.",
      monthly: "Monthly",
      yearly: "Yearly (-17%)",
      tiers: [
        {
          key: "weekly",
          name: "Weekly Experience",
          monthly: "$5",
          yearly: "$5",
          period: "/ 7 days",
          features: ["15 Posts / 7 days", "1 Channel · 1 Brand", "ChatGPT & Claude MCP"],
          cta: "Try 7 days",
        },
        {
          key: "personal",
          name: "Personal",
          monthly: "$17",
          yearly: "$14",
          period: "/ month",
          features: ["100 Posts / month", "4 Channels · 1 Brand", "Brand DNA & Reports"],
          cta: "Choose Personal",
        },
        {
          key: "growth",
          name: "Growth",
          monthly: "$35",
          yearly: "$29",
          period: "/ month",
          badge: "Popular",
          featured: true,
          features: ["300 Posts / month", "10 Channels · 3 Brands · 3 seats", "Shared Brand member review"],
          cta: "Choose Growth",
        },
        {
          key: "business",
          name: "Business",
          monthly: "$170",
          yearly: "$142",
          period: "/ month",
          features: ["3,000 Posts / month", "100 Channels · 30 Brands", "20 seats & agency scale"],
          cta: "Choose Business",
        },
      ],
      freeNote: "Start your Growth Blueprint and save 3 Free demo drafts with no card required.",
    },
    dock: {
      useStyle: "Install & Prompt",
      modalTitle: "Install this Style Pack in your project",
      modalSub: "100% MIT Open-Source · Ready for Claude Code, Antigravity, Cursor, Codex & shadcn registry.",
      copyPrompt: "Copy Agent Prompt",
      copied: "Copied!",
    },
  },
};
