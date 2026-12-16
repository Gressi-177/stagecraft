import type { StreamScenario } from "@registry/agent-streamer";
import type { BentoCopy } from "@registry/bento-scenes";

export type Lang = "vi" | "en";

export interface PlaygroundPreset {
  id: string;
  label: string;
  brand: string;
  catalogItem: string;
  verifiedPrice: string;
  prompt: string;
  drafts: Record<
    "threads" | "instagram" | "linkedin",
    {
      hookScore: number;
      headline: string;
      body: string;
      cta: string;
    }
  >;
}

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
  split: {
    eyebrow: string;
    title: string;
    lede: string;
    cliHint: string;
    terminalCmd: string;
    terminalLines: string[];
    feedItems: { channel: string; status: string; title: string; time: string }[];
    walkthroughEyebrow: string;
    walkthroughTitle: string;
    chapters: {
      step: string;
      title: string;
      body: string;
      metric: string;
    }[];
    compareEyebrow: string;
    compareTitle: string;
    legacyTitle: string;
    legacyRows: string[];
    modernTitle: string;
    modernRows: string[];
    splitPricingLeft: {
      tag: string;
      title: string;
      price: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
    splitPricingRight: {
      tag: string;
      title: string;
      price: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
  };
  swiss: {
    coordBar: string;
    title: string;
    cipherSub: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    radarLabel: string;
    cells: {
      code: string;
      title: string;
      desc: string;
    }[];
    tableTitle: string;
    tableRows: {
      tier: string;
      throughput: string;
      channels: string;
      approval: string;
      price: string;
    }[];
  };
  playground: {
    eyebrow: string;
    title: string;
    lede: string;
    synthesizeBtn: string;
    approveBtn: string;
    approvedBadge: string;
    presets: PlaygroundPreset[];
    galleryEyebrow: string;
    galleryTitle: string;
    galleryCards: { tag: string; title: string; body: string; stat: string }[];
    ctaBannerTitle: string;
    ctaBannerBtn: string;
  };
  cinema: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    manifestoEyebrow: string;
    manifestoQuote: string;
    manifestoSub: string;
    chapters: { num: string; title: string; desc: string }[];
    portalTitle: string;
    portalSub: string;
    portalBtn: string;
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
      cta: "Dùng Thiết kế này",
    },
    hero: {
      eyebrowChip: "STAGECRAFT · 36 UPSTREAM",
      eyebrowText: "5 Layout Archetypes × 6 WebGL Style Packs",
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
    split: {
      eyebrow: "ARCHETYPE S · ASYMMETRIC SPLIT & TERMINAL",
      title: "Kết nối MCP trong 1 dòng lệnh. Điều phối 6 kênh không sai 1 đồng.",
      lede: "Bố cục bất đối xứng chuẩn DevTools & AI Copilot: cột trái chốt giá trị + CLI cài nhanh, cột phải chạy trực tiếp Magic UI Terminal & hàng đợi duyệt bài thời gian thực.",
      cliHint: "Cài ngay kiến trúc Split vào dự án",
      terminalCmd: "$ npx @busynezz/mcp connect --brand roast-co",
      terminalLines: [
        "✔ Đã tải Brand DNA v2 · Giọng điệu: trực diện, không sáo rỗng",
        "✔ Đã khóa Catalog v2 · 3 combo xác thực (145.000đ · 0% bịa giá)",
        "✔ Dựng xong 3 bản nháp → Threads · Instagram · TikTok",
        "→ Trạng thái: PENDING_OPERATOR_APPROVAL (chờ ký duyệt)",
      ],
      feedItems: [
        { channel: "THREADS", status: "Catalog Locked", title: "Hook tự thú 10h sáng · Combo 145.000đ", time: "vừa xong" },
        { channel: "INSTAGRAM", status: "Ready for Seal", title: "Carousel 5 slide tách đá Quận 1", time: "12s trước" },
        { channel: "TIKTOK", status: "Hook 94/100", title: "Kịch bản POV pha chế 28 giây", time: "41s trước" },
      ],
      walkthroughEyebrow: "STICKY SCROLL STORYTELLING",
      walkthroughTitle: "Ba lớp kiểm soát giúp AI tạo nội dung chuẩn thương hiệu",
      chapters: [
        {
          step: "01",
          title: "Khóa nguồn sự thật từ Catalog v2",
          body: "AI không bao giờ được đoán giá hay tự tạo mã giảm giá. Mọi con số đều đối chiếu trực tiếp với bảng giá đã xác nhận.",
          metric: "0% hallucinated prices",
        },
        {
          step: "02",
          title: "Định tuyến tự động tới 6 kênh OAuth",
          body: "Từ một câu lệnh trong ChatGPT hoặc Claude, hệ thống tách định dạng riêng cho Threads, Instagram, TikTok và LinkedIn.",
          metric: "6 native OAuth channels",
        },
        {
          step: "03",
          title: "Chữ ký duyệt ràng buộc của Operator",
          body: "Mọi chỉnh sửa sau khi duyệt đều tự hủy chữ ký cũ để yêu cầu xác nhận lại — loại bỏ hoàn toàn rủi ro đăng nhầm.",
          metric: "100% human-in-the-loop",
        },
      ],
      compareEyebrow: "SO SÁNH KIẾN TRÚC",
      compareTitle: "Khác biệt giữa tool auto-post thông thường và MCP có kiểm soát",
      legacyTitle: "AI Auto-Poster thông thường",
      legacyRows: [
        "Tự bịa khuyến mãi 50% không có trong menu",
        "Copy-paste cùng 1 đoạn chữ nhàm chán lên 5 kênh",
        "Tự động đăng lúc nửa đêm khi bạn chưa kịp đọc",
        "Không có lịch sử đối soát chỉnh sửa trước khi đăng",
      ],
      modernTitle: "Busynezz MCP + Operator Gate",
      modernRows: [
        "Khóa cứng giá & combo theo Catalog v2 đã ký xác nhận",
        "Áp dụng Category Recipe & Hook riêng cho từng nền tảng",
        "Chặn 100% auto-post — chỉ xuất bản sau chữ ký duyệt",
        "Lưu đầy đủ audit hash & tự hủy duyệt nếu nội dung đổi",
      ],
      splitPricingLeft: {
        tag: "SANDBOX MIỄN PHÍ",
        title: "Khởi tạo Brand DNA & 3 bản nháp thật",
        price: "$0",
        desc: "Thử trực tiếp quy trình MCP với thực đơn hoặc link website thật của bạn — không cần thẻ tín dụng.",
        bullets: ["Trích xuất Brand DNA tự động", "Khóa Catalog v2 chống bịa giá", "3 bản nháp thử nghiệm đa kênh"],
        cta: "Mở Sandbox miễn phí",
      },
      splitPricingRight: {
        tag: "PRODUCTION CLUSTER · PHỔ BIẾN",
        title: "Tăng Trưởng & Đội Nhóm Đa Kênh",
        price: "$35/tháng",
        desc: "Vận hành 10 kênh OAuth, 3 thương hiệu song song và quy trình chia sẻ duyệt Plan cho cả team.",
        bullets: ["300 bài đăng chuẩn format / tháng", "ChatGPT & Claude MCP tốc độ cao", "Audit log & phân quyền duyệt 3 seats"],
        cta: "Kích hoạt Growth Cluster",
      },
    },
    swiss: {
      coordBar: "SYS.MCP.V2 // PROTOCOL: DETERMINISTIC // LATENCY: 38MS P95 // AUTO-POST: 0%",
      title: "Kiến trúc lưới kỹ thuật cho hệ thống AI không chấp nhận sai số.",
      cipherSub: "DETERMINISTIC CATALOG LOCK · CRYPTOGRAPHIC OPERATOR SEAL",
      lede: "Không bo tròn bóng bẩy kiểu mẫu SaaS đại trà. Bố cục Swiss Hairline 1px giữ mọi thông số kỹ thuật, sơ đồ luồng dữ liệu và bảng công suất trên cùng một trục tọa độ sắc lạnh.",
      ctaPrimary: "Triển khai Giao thức",
      ctaSecondary: "Cài Blueprint này",
      radarLabel: "LIVE GLOBAL OAUTH NODES · COBE 3D",
      cells: [
        {
          code: "[01] TOPOLOGY",
          title: "Định tuyến MCP Đa Kênh",
          desc: "Truyền tải ngữ cảnh Brand DNA đồng bộ qua 6 kết nối OAuth độc lập.",
        },
        {
          code: "[02] SCHEMA LOCK",
          title: "Kiểm định Catalog JSON",
          desc: "Chặn tức thì mọi bản nháp chứa mức giá không khớp mã băm Catalog.",
        },
        {
          code: "[03] TELEMETRY",
          title: "Lưu lượng Xác thực Thực tế",
          desc: "Đo lường minh bạch trên tài khoản vận hành — không cam kết ảo.",
        },
      ],
      tableTitle: "SPECIFICATION & THROUGHPUT MATRIX",
      tableRows: [
        { tier: "01 · WEEKLY TRIAL", throughput: "15 posts / 7d", channels: "1 OAuth", approval: "Operator Seal", price: "$5" },
        { tier: "02 · PERSONAL", throughput: "100 posts / mo", channels: "4 OAuth", approval: "Operator Seal", price: "$17/mo" },
        { tier: "03 · GROWTH CLUSTER", throughput: "300 posts / mo", channels: "10 OAuth · 3 Brands", approval: "Team Multi-Sign", price: "$35/mo" },
        { tier: "04 · ENTERPRISE", throughput: "3,000 posts / mo", channels: "100 OAuth · 30 Brands", approval: "SSO + Audit Hash", price: "$170/mo" },
      ],
    },
    playground: {
      eyebrow: "ARCHETYPE F · INTERACTIVE PLAYGROUND-FIRST",
      title: "Thử ngay bộ máy MCP trên thương hiệu của bạn — ngay màn hình đầu tiên.",
      lede: "Chọn ngành hàng, đổi kênh đăng hoặc sửa câu lệnh bên dưới để xem bản nháp khóa Catalog chạy trực tiếp.",
      synthesizeBtn: "Tổng hợp bản nháp",
      approveBtn: "Ký duyệt Operator",
      approvedBadge: "ĐÃ KÝ DUYỆT · SẴN SÀNG OAUTH",
      presets: [
        {
          id: "cafe",
          label: "Roast & Co. Café",
          brand: "Roast & Co. Café",
          catalogItem: "Combo Nhóm Văn Phòng 4 ly",
          verifiedPrice: "145.000đ",
          prompt: "Viết bài nhắm khoảnh khắc 10h sáng dân văn phòng Quận 1 đặt cà phê nhóm, nhấn mạnh giao tách đá 20 phút.",
          drafts: {
            threads: {
              hookScore: 94,
              headline: "\"10h sáng cả phòng nhìn nhau: nay uống gì?\"",
              body: "Đừng mất 30 phút gom link nữa. Combo Nhóm 4 ly Cà phê muối & Cold Brew (145.000đ — đúng giá Catalog v2) giao tách đá trong 20 phút quanh Quận 1.",
              cta: "Nhắn \"COMBO4\" để giữ khung giao 10:15",
            },
            instagram: {
              hookScore: 91,
              headline: "Slide 1: Lý do team 4 người nên gọi tách đá trước 10h15",
              body: "Carousel 5 ảnh thực tế từ quầy pha chế Roast & Co. · Khóa cứng giá Combo 145.000đ, không phụ phí giờ cao điểm.",
              cta: "Lưu lại cho kèo sáng thứ 2 tuần sau",
            },
            linkedin: {
              hookScore: 88,
              headline: "15 phút nghỉ sáng quyết định năng suất cả buổi chiều của team.",
              body: "Roast & Co. thiết kế gói Combo Văn Phòng 4 ly (145.000đ) giao tách đá chuẩn vị cho các văn phòng Quận 1 trong 20 phút.",
              cta: "Đặt lịch giao cố định theo tuần cho văn phòng",
            },
          },
        },
        {
          id: "saas",
          label: "DevFlow AI",
          brand: "DevFlow AI",
          catalogItem: "Pro Workspace Seat",
          verifiedPrice: "$29/tháng",
          prompt: "Công bố bản cập nhật MCP PR Reviewer giúp team kỹ thuật cắt 60% thời gian review lặp lại.",
          drafts: {
            threads: {
              hookScore: 96,
              headline: "Senior dev tốn 9 tiếng/tuần chỉ để comment mấy lỗi lint lặp lại.",
              body: "DevFlow MCP v2 tự đọc quy chuẩn repo trước khi mở PR. Gói Pro Workspace ($29/tháng) chạy trực tiếp trong IDE mà không lưu source code.",
              cta: "Thử ngay với `npx devflow init`",
            },
            instagram: {
              hookScore: 89,
              headline: "Trước và sau khi gắn MCP Reviewer vào luồng Git",
              body: "4 slide so sánh thời gian merge PR thật của team 8 kỹ sư · Không cần đổi CI/CD hiện tại.",
              cta: "Link sandbox ở bio",
            },
            linkedin: {
              hookScore: 95,
              headline: "Tốc độ ship tăng gấp đôi khi Senior không phải làm máy soi syntax.",
              body: "Với DevFlow Pro ($29/tháng), mọi pull request đều qua lớp kiểm định kiến trúc tự động trước khi chạm tới tech lead.",
              cta: "Xem benchmark 30 ngày của chúng tôi",
            },
          },
        },
        {
          id: "skincare",
          label: "Lá & Sương Atelier",
          brand: "Lá & Sương Atelier",
          catalogItem: "Serum Rau Má B5 30ml",
          verifiedPrice: "420.000đ",
          prompt: "Viết bài giáo dục nhẹ nhàng về phục hồi da sau nắng cho dân đi làm văn phòng máy lạnh.",
          drafts: {
            threads: {
              hookScore: 92,
              headline: "Ngồi điều hòa 8 tiếng rồi bước ra nắng 38 độ — da bạn đang kêu cứu.",
              body: "Serum Rau Má B5 30ml (420.000đ) thấm trong 15 giây, không bết dính dưới lớp kem chống nắng và không hương liệu tổng hợp.",
              cta: "Nhận bộ mẫu thử 5ml miễn phí ship",
            },
            instagram: {
              hookScore: 95,
              headline: "Routine 3 bước phục hồi hàng rào ẩm trong 90 giây",
              body: "Ảnh chụp cận kết cấu lỏng nhẹ · Công bố đầy đủ bảng thành phần & giá niêm yết 420.000đ từ Catalog xác thực.",
              cta: "Ghé xưởng Lá & Sương thử trực tiếp",
            },
            linkedin: {
              hookScore: 86,
              headline: "Tại sao mỹ phẩm sạch cần minh bạch từng milligram hoạt chất?",
              body: "Lá & Sương Atelier công khai kiểm nghiệm độc lập cho dòng Serum Rau Má B5 (420.000đ) tại mọi điểm bán.",
              cta: "Đọc báo cáo kiểm nghiệm lô 2026",
            },
          },
        },
      ],
      galleryEyebrow: "KẾT QUẢ ĐA KÊNH TỪ CÙNG 1 SANDBOX",
      galleryTitle: "Từ ý tưởng thô thành chuỗi nội dung sẵn sàng ký duyệt",
      galleryCards: [
        { tag: "WOBBLE · THREADS", title: "448.065 lượt xem tự nhiên / 30 ngày", body: "Tối ưu nhịp câu mở đầu (Confession Hook) giữ tỷ lệ đọc trọn bài cao.", stat: "448K+" },
        { tag: "TILT · TIKTOK", title: "926K lượt xem tổng 5 video ngắn", body: "Kịch bản bám sát khoảnh khắc mua hàng thật, không dùng câu kéo rẻ tiền.", stat: "926K" },
        { tag: "WOBBLE · APPROVAL", title: "0% rủi ro đăng bài sai giá", body: "Mọi bản nháp tự động đối chiếu Catalog trước khi hiển thị nút duyệt.", stat: "0% ERR" },
      ],
      ctaBannerTitle: "Sẵn sàng gắn Playground này vào sản phẩm AI của bạn?",
      ctaBannerBtn: "Lấy mã nguồn Archetype này",
    },
    cinema: {
      eyebrow: "ARCHETYPE G · SCROLL-SCRUBBED CINEMA",
      titleTop: "Trình diễn sản phẩm như một",
      titleBottom: "buổi công chiếu điện ảnh.",
      manifestoEyebrow: "TUYÊN NGÔN THIẾT KẾ",
      manifestoQuote: "Trang đích đẳng cấp không nhồi 12 thẻ tính năng. Nó cho người xem cảm nhận linh hồn sản phẩm ngay khi tay vừa chạm con lăn chuột.",
      manifestoSub: "Kết hợp Aceternity ContainerScroll mở góc nhìn 3D theo cuộn trang, khoảng thở rộng và 3 chương hình ảnh có chiều sâu.",
      chapters: [
        { num: "CHƯƠNG 01", title: "Phủ sóng đa kênh từ một trục tọa độ", desc: "Bản đồ 3D WebGL vận hành mượt mà trên nền token thương hiệu." },
        { num: "CHƯƠNG 02", title: "Dòng chảy ngữ cảnh thời gian thực", desc: "Kết nối trực tiếp ChatGPT & Claude qua AnimatedBeam có đối soát." },
        { num: "CHƯƠNG 03", title: "Chiều sâu 3D cho bằng chứng sản phẩm", desc: "Thẻ kiểm định Catalog phản hồi theo góc rê chuột của người dùng." },
      ],
      portalTitle: "Đưa phong cách điện ảnh vào bản ra mắt tiếp theo.",
      portalSub: "100% mã nguồn mở MIT · Kéo trực tiếp 36 component nguyên bản từ React Bits, Magic UI, Motion Primitives & Aceternity UI.",
      portalBtn: "Cài đặt Cinema Archetype",
    },
    dock: {
      useStyle: "Lấy Code & Prompt",
      modalTitle: "Cài tổ hợp Layout × Style này cho dự án của bạn",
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
      cta: "Use This Design",
    },
    hero: {
      eyebrowChip: "STAGECRAFT · 36 UPSTREAM",
      eyebrowText: "5 Layout Archetypes × 6 WebGL Style Packs",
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
    split: {
      eyebrow: "ARCHETYPE S · ASYMMETRIC SPLIT & TERMINAL",
      title: "Connect MCP in one command. Orchestrate 6 channels with zero drift.",
      lede: "Purpose-built for AI Copilots & DevTools: left-aligned crisp hierarchy + one-line CLI installer paired with a live Magic UI Terminal and real-time approval stream.",
      cliHint: "Install the Split Archetype into your repo",
      terminalCmd: "$ npx @busynezz/mcp connect --brand roast-co",
      terminalLines: [
        "✔ Loaded Brand DNA v2 · Voice: direct, zero fluff",
        "✔ Locked Catalog v2 · 3 verified offerings (145,000đ · 0 guesses)",
        "✔ Staged 3 native drafts → Threads · Instagram · TikTok",
        "→ State: PENDING_OPERATOR_APPROVAL (awaiting signature)",
      ],
      feedItems: [
        { channel: "THREADS", status: "Catalog Locked", title: "10am confession hook · Office Combo 145k", time: "just now" },
        { channel: "INSTAGRAM", status: "Ready for Seal", title: "5-slide District 1 ice-separated carousel", time: "12s ago" },
        { channel: "TIKTOK", status: "Hook 94/100", title: "28s barista POV script grounded in menu", time: "41s ago" },
      ],
      walkthroughEyebrow: "STICKY SCROLL STORYTELLING",
      walkthroughTitle: "Three deterministic gates between prompt and publish",
      chapters: [
        {
          step: "01",
          title: "Lock Source-of-Truth in Catalog v2",
          body: "AI never invents discounts or guesses SKU prices. Every draft validates strictly against your confirmed catalog schema.",
          metric: "0% hallucinated prices",
        },
        {
          step: "02",
          title: "Route Natively Across 6 OAuth Channels",
          body: "From one ChatGPT or Claude prompt, synthesize platform-native formats for Threads, Instagram, TikTok, and LinkedIn.",
          metric: "6 native OAuth channels",
        },
        {
          step: "03",
          title: "Binding Cryptographic Operator Seal",
          body: "Any post-approval edit automatically invalidates the signature and requires fresh human confirmation.",
          metric: "100% human-in-the-loop",
        },
      ],
      compareEyebrow: "ARCHITECTURAL COMPARISON",
      compareTitle: "Generic auto-posters vs. Operator-grounded MCP pipelines",
      legacyTitle: "Generic AI Auto-Poster",
      legacyRows: [
        "Hallucinates 50% flash sales absent from your catalog",
        "Blasts identical copy-paste text across 5 networks",
        "Auto-publishes overnight without human sign-off",
        "Zero audit trail or edit-invalidation safeguards",
      ],
      modernTitle: "Busynezz MCP + Operator Gate",
      modernRows: [
        "Hard-locks prices and SKUs to your signed Catalog v2",
        "Applies native Category Recipes & Hooks per channel",
        "Zero auto-post — publishes only after Operator Seal",
        "Full audit hash with automatic reset on any edit",
      ],
      splitPricingLeft: {
        tag: "FREE DEVELOPER SANDBOX",
        title: "Build Brand DNA & 3 Real Drafts",
        price: "$0",
        desc: "Test the live MCP workflow against your real website or menu photo — no credit card required.",
        bullets: ["Automated Brand DNA extraction", "Verified Catalog v2 price lock", "3 multi-channel demo drafts"],
        cta: "Launch Free Sandbox",
      },
      splitPricingRight: {
        tag: "PRODUCTION CLUSTER · POPULAR",
        title: "Growth & Multi-Brand Operator",
        price: "$35/mo",
        desc: "Run 10 OAuth channels, 3 brands in parallel, and shared Plan approval workflows for your team.",
        bullets: ["300 native posts / month", "Priority ChatGPT & Claude MCP", "Audit logs & 3 team approval seats"],
        cta: "Activate Growth Cluster",
      },
    },
    swiss: {
      coordBar: "SYS.MCP.V2 // PROTOCOL: DETERMINISTIC // LATENCY: 38MS P95 // AUTO-POST: 0%",
      title: "Precision architectural grid for AI systems with zero margin for error.",
      cipherSub: "DETERMINISTIC CATALOG LOCK · CRYPTOGRAPHIC OPERATOR SEAL",
      lede: "No soft bubbly SaaS templates. A continuous 1px Swiss hairline drafting grid aligns protocol telemetry, interactive routing diagrams, and engineering spec tables on one disciplined axis.",
      ctaPrimary: "Deploy Protocol",
      ctaSecondary: "Install Blueprint",
      radarLabel: "LIVE GLOBAL OAUTH NODES · COBE 3D",
      cells: [
        {
          code: "[01] TOPOLOGY",
          title: "Multi-Channel MCP Router",
          desc: "Synchronize Brand DNA state across 6 isolated OAuth endpoints.",
        },
        {
          code: "[02] SCHEMA LOCK",
          title: "Deterministic Catalog JSON",
          desc: "Rejects any generated claim that diverges from the signed catalog hash.",
        },
        {
          code: "[03] TELEMETRY",
          title: "Verified Organic Throughput",
          desc: "Transparent operating metrics measured on real accounts — zero hype.",
        },
      ],
      tableTitle: "SPECIFICATION & THROUGHPUT MATRIX",
      tableRows: [
        { tier: "01 · WEEKLY TRIAL", throughput: "15 posts / 7d", channels: "1 OAuth", approval: "Operator Seal", price: "$5" },
        { tier: "02 · PERSONAL", throughput: "100 posts / mo", channels: "4 OAuth", approval: "Operator Seal", price: "$17/mo" },
        { tier: "03 · GROWTH CLUSTER", throughput: "300 posts / mo", channels: "10 OAuth · 3 Brands", approval: "Team Multi-Sign", price: "$35/mo" },
        { tier: "04 · ENTERPRISE", throughput: "3,000 posts / mo", channels: "100 OAuth · 30 Brands", approval: "SSO + Audit Hash", price: "$170/mo" },
      ],
    },
    playground: {
      eyebrow: "ARCHETYPE F · INTERACTIVE PLAYGROUND-FIRST",
      title: "Test the live MCP engine on your brand — right above the fold.",
      lede: "Switch industries, toggle channels, or edit the prompt below to watch catalog-grounded drafts synthesize live.",
      synthesizeBtn: "Synthesize Draft",
      approveBtn: "Sign Operator Seal",
      approvedBadge: "SIGNED · QUEUED FOR OAUTH",
      presets: [
        {
          id: "cafe",
          label: "Roast & Co. Café",
          brand: "Roast & Co. Café",
          catalogItem: "Office 4-Cup Combo",
          verifiedPrice: "145,000đ",
          prompt: "Draft a 10am District 1 office group coffee hook highlighting 20-minute ice-separated delivery.",
          drafts: {
            threads: {
              hookScore: 94,
              headline: "\"10am and the whole team still debating coffee?\"",
              body: "Skip the 30-minute group order chaos. Our 4-Cup Office Combo (145,000đ — Catalog v2 verified) arrives ice-separated in 20 minutes across District 1.",
              cta: "Reply \"COMBO4\" for the 10:15 drop",
            },
            instagram: {
              hookScore: 91,
              headline: "Slide 1: Why 4-person teams pre-order ice-separated before 10:15",
              body: "5 real bar shots from Roast & Co. · Hard-locked 145,000đ combo price with zero surge fees.",
              cta: "Save for Monday standup",
            },
            linkedin: {
              hookScore: 88,
              headline: "A 15-minute morning ritual sets the pace for the whole afternoon.",
              body: "Roast & Co. built the 4-Cup Office Combo (145,000đ) for fast-moving District 1 teams — delivered ice-separated in 20 minutes.",
              cta: "Schedule recurring weekly office drops",
            },
          },
        },
        {
          id: "saas",
          label: "DevFlow AI",
          brand: "DevFlow AI",
          catalogItem: "Pro Workspace Seat",
          verifiedPrice: "$29/mo",
          prompt: "Announce MCP PR Reviewer v2 that cuts repetitive code-review comments by 60%.",
          drafts: {
            threads: {
              hookScore: 96,
              headline: "Senior engineers lose 9 hours a week repeating the same lint notes.",
              body: "DevFlow MCP v2 reads your repo standards before a PR opens. Pro Workspace ($29/mo) runs inside your IDE without storing source code.",
              cta: "Run `npx devflow init`",
            },
            instagram: {
              hookScore: 89,
              headline: "Before & after wiring MCP Reviewer into Git",
              body: "4 real merge-time comparison slides from an 8-engineer team · Zero CI/CD rewrite required.",
              cta: "Try the live sandbox in bio",
            },
            linkedin: {
              hookScore: 95,
              headline: "Shipping velocity doubles when Staff Engineers stop acting as linters.",
              body: "With DevFlow Pro ($29/mo), every pull request passes architectural checks before touching a human reviewer.",
              cta: "Read our 30-day benchmark",
            },
          },
        },
        {
          id: "skincare",
          label: "Leaf & Dew Atelier",
          brand: "Leaf & Dew Atelier",
          catalogItem: "Centella B5 Serum 30ml",
          verifiedPrice: "$24",
          prompt: "Write a calm educational post on post-sun barrier recovery for air-conditioned office days.",
          drafts: {
            threads: {
              hookScore: 92,
              headline: "8 hours of AC followed by 38°C afternoon sun — your barrier feels it.",
              body: "Centella B5 Serum 30ml ($24 verified) absorbs in 15 seconds with zero pilling under SPF and zero synthetic fragrance.",
              cta: "Claim a 5ml travel vial with free shipping",
            },
            instagram: {
              hookScore: 95,
              headline: "90-second barrier recovery ritual in 3 steps",
              body: "Macro texture stills · Full ingredient breakdown and verified $24 catalog pricing.",
              cta: "Visit the atelier studio",
            },
            linkedin: {
              hookScore: 86,
              headline: "Why clean skincare belongs to transparent lab ledgers, not buzzwords.",
              body: "Leaf & Dew Atelier publishes independent stability batches for Centella B5 Serum ($24) across every stockist.",
              cta: "Inspect the 2026 batch report",
            },
          },
        },
      ],
      galleryEyebrow: "MULTI-CHANNEL OUTPUTS FROM ONE SANDBOX",
      galleryTitle: "From rough prompt to approval-ready campaign in seconds",
      galleryCards: [
        { tag: "WOBBLE · THREADS", title: "448,065 organic views in 30 days", body: "Structured confession hooks built for high read-through velocity.", stat: "448K+" },
        { tag: "TILT · TIKTOK", title: "926K aggregate across 5 short posts", body: "Scripts anchored to real buying moments instead of clickbait.", stat: "926K" },
        { tag: "WOBBLE · APPROVAL", title: "0% hallucinated pricing risk", body: "Every draft validates against Catalog v2 before surfacing Approve.", stat: "0% ERR" },
      ],
      ctaBannerTitle: "Ready to ship this Playground-First layout for your AI tool?",
      ctaBannerBtn: "Install Playground Archetype",
    },
    cinema: {
      eyebrow: "ARCHETYPE G · SCROLL-SCRUBBED CINEMA",
      titleTop: "Present your product like a",
      titleBottom: "theatrical keynote premiere.",
      manifestoEyebrow: "DESIGN MANIFESTO",
      manifestoQuote: "Unforgettable launches never cram twelve feature boxes above the fold. They unfold the product in 3D space the moment your visitor scrolls.",
      manifestoSub: "Powered by verbatim Aceternity ContainerScroll, generous editorial negative space, and a 3-chapter visual filmstrip.",
      chapters: [
        { num: "CHAPTER 01", title: "Global channel reach on one axis", desc: "Interactive 3D cobe WebGL globe synced to your Style Pack palette." },
        { num: "CHAPTER 02", title: "Live deterministic context routing", desc: "ChatGPT & Claude wired via verbatim Magic UI AnimatedBeam." },
        { num: "CHAPTER 03", title: "Tactile 3D depth for proof artifacts", desc: "Aceternity 3D Card tilts smoothly as operators inspect catalog locks." },
      ],
      portalTitle: "Bring theatrical craft to your next flagship launch.",
      portalSub: "100% MIT Open-Source · Backed by 36 verbatim upstream components from React Bits, Magic UI, Motion Primitives & Aceternity UI.",
      portalBtn: "Install Cinema Archetype",
    },
    dock: {
      useStyle: "Install & Prompt",
      modalTitle: "Install this Layout × Style combination",
      modalSub: "100% MIT Open-Source · Ready for Claude Code, Antigravity, Cursor, Codex & shadcn registry.",
      copyPrompt: "Copy Agent Prompt",
      copied: "Copied!",
    },
  },
};
