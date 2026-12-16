import type { StylePack } from "@registry/style-packs";
import { ScrollPortalMask } from "@registry/scroll/scroll-portal-mask";
import { ScrollWordReveal } from "@registry/scroll/scroll-word-reveal";
import { ScrollOpposingRows } from "@registry/scroll/scroll-depth-parallax";
import { ScrollHorizontalTrack } from "@registry/scroll/scroll-horizontal-track";
import { ScrollStackingCards, type StackingCardItem } from "@registry/scroll/scroll-stacking-cards";
import type { Lang } from "@/showcase-data";

const STACK_ITEMS_VI: StackingCardItem[] = [
  {
    num: "01",
    tag: "CLIP-PATH PORTAL",
    title: "Cổng video 3D mở rộng theo đúng từng nhịp cuộn chuột",
    body: "Thay vì hiện khung hình tĩnh, khung stadium pill tự nới rộng từ khe hẹp ra toàn màn hình 100vw, đẩy tách chữ tiêu đề khổng lồ sang hai bên.",
    bullets: ["CSS clip-path mượt 60fps trên GPU", "Tự động chuyển bố cục dọc trên mobile 390px", "Tích hợp sẵn đồng hồ tiến độ cuộn 0% → 100%"],
    metric: "280VH PINNED",
    videoUrl:
      "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4",
  },
  {
    num: "02",
    tag: "HORIZONTAL SHOWREEL",
    title: "Biến cuộn dọc thành đường ray điện ảnh chạy ngang",
    body: "Giữ khung hình cố định 100vh để người xem lướt qua 5 sản phẩm video 3D widescreen mượt mà như một thước phim quảng cáo.",
    bullets: ["Spring damping loại bỏ giật khựng bánh xe chuột", "Thanh tiến trình ngang đồng bộ thời gian thực", "Không bao giờ tràn ngang trang ở mobile"],
    metric: "300VH RAIL",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  },
  {
    num: "03",
    tag: "STICKY STACKING DECK",
    title: "Bộ bài thẻ xếp chồng thu nhỏ dần khi lướt qua",
    body: "Mỗi thẻ mới trượt lên sẽ ghim thẻ cũ xuống phía sau và thu nhỏ tỷ lệ 3.5% theo tiến độ cuộn — chuẩn kỹ thuật MotionSites Viraclip & Benjamen.",
    bullets: ["Transform-origin: top center tạo chiều sâu thật", "Gắn trực tiếp video 3D CloudFront độ nét cao", "1 lệnh CLI cài ngay vào mọi repo React"],
    metric: "SCALE 0.89 → 1.0",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4",
  },
];

const STACK_ITEMS_EN: StackingCardItem[] = [
  {
    num: "01",
    tag: "CLIP-PATH PORTAL",
    title: "3D video portal that expands smoothly on every scroll tick",
    body: "Instead of a static hero banner, a stadium pill window widens from a tight capsule to full 100vw cinema while pushing split display words off screen.",
    bullets: ["60fps GPU-accelerated CSS clip-path", "Automatic vertical split stack on 390px phones", "Live 0% → 100% portal expansion telemetry HUD"],
    metric: "280VH PINNED",
    videoUrl:
      "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4",
  },
  {
    num: "02",
    tag: "HORIZONTAL SHOWREEL",
    title: "Turn vertical wheel scrolling into a pinned horizontal rail",
    body: "Locks the viewport at 100vh while gliding across five widescreen 3D video reels with spring-damped inertia and a synchronized progress bar.",
    bullets: ["Spring-damped wheel translation", "Synchronized horizontal scrubber bar", "Zero horizontal page overflow on mobile"],
    metric: "300VH RAIL",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  },
  {
    num: "03",
    tag: "STICKY STACKING DECK",
    title: "Sticky scale-down card deck dealt as you scroll",
    body: "Each incoming chapter pins over the previous card while buried cards smoothly scale down by 3.5% increments — authentic MotionSites deck physics.",
    bullets: ["Top-center depth scaling per card slot", "Real 60fps 3D video media loops", "Single CLI command to drop into any React repo"],
    metric: "SCALE 0.89 → 1.0",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4",
  },
];

export interface HeroScrollPortalProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
  onOpenVault: () => void;
}

export function HeroScrollPortal({
  pack,
  lang,
  onOpenInstall,
  onOpenVault,
}: HeroScrollPortalProps) {
  const isVi = lang === "vi";

  return (
    <div id="top" className="relative">
      <ScrollPortalMask
        pack={pack}
        leftWord="STAGE"
        rightWord="CRAFT"
        eyebrow="ARCHETYPE M · MOTIONSITES SCROLL PORTAL"
        innerTitle={
          isVi
            ? "Cuộn chuột trở thành máy quay điện ảnh 3D."
            : "Your scroll wheel becomes a 3D cinema camera."
        }
        innerSub={
          isVi
            ? "Kết hợp 4 kỹ thuật cuộn nâng cao chuẩn MotionSites: Cổng video clip-path, chữ sáng theo nhịp cuộn, đường ray ngang ghim màn hình và bộ thẻ xếp chồng thu nhỏ."
            : "Four signature MotionSites scroll engines chained in one world: expanding clip-path video portal, word-by-word opacity scrub, pinned horizontal showreel, and sticky scale-down deck."
        }
        scrollHint={isVi ? "Cuộn chuột để mở cổng 3D" : "Scroll down to open 3D portal"}
        ctaLabel={isVi ? "Mở Kho 134 + 7 Scroll Engines" : "Explore Vault + 7 Scroll Engines"}
        onCtaClick={onOpenVault}
      />

      <ScrollWordReveal
        pack={pack}
        eyebrow={isVi ? "01 · SCROLL-LINKED WORD OPACITY (ORVANTE)" : "01 · SCROLL-LINKED WORD OPACITY (ORVANTE)"}
        text={
          isVi
            ? "Một trang web thực sự đẳng cấp không đứng yên chờ người dùng đọc. Từng chữ sáng lên theo đúng tốc độ cuộn chuột, khung video mở ra toàn màn hình, rồi chuyển mượt sang đường ray ngang và bộ bài xếp chồng."
            : "An unforgettable website never sits still waiting to be read. Every word illuminates at the exact pace of your scroll, the 3D portal opens edge to edge, and vertical motion transforms seamlessly into horizontal cinema."
        }
      />

      <ScrollOpposingRows
        pack={pack}
        rowA={[
          "SCROLL PORTAL MASK · 280VH",
          "VIDEO CURRENTTIME SCRUBBER",
          "PINNED HORIZONTAL SHOWREEL",
          "STICKY SCALE-DOWN DECK",
          "MOSS ISLAND DEPTH PLANES",
        ]}
        rowB={[
          "134 VERBATIM UPSTREAM",
          "12 LAYOUT ARCHETYPES",
          "10 WEBGL STYLE PACKS",
          "LAPTOP SCREEN ZOOM-DIVE",
          "3D PERSPECTIVE SPRING CRAWL",
        ]}
      />

      <ScrollHorizontalTrack
        pack={pack}
        eyebrow={isVi ? "02 · PINNED HORIZONTAL SHOWREEL (CAPITALA)" : "02 · PINNED HORIZONTAL SHOWREEL (CAPITALA)"}
        title={
          isVi
            ? "Cuộn dọc để lướt ngang 5 cảnh phim 3D thực tế"
            : "Scroll vertically to glide horizontally across 5 live 3D reels"
        }
        onCardClick={onOpenInstall}
      />

      <ScrollStackingCards
        pack={pack}
        eyebrow={isVi ? "03 · STICKY STACKING CARD DECK (VIRACLIP)" : "03 · STICKY STACKING CARD DECK (VIRACLIP)"}
        title={
          isVi
            ? "Ba kỹ thuật cuộn nâng cao đóng gói sẵn thành Block cài 1 lệnh"
            : "Three advanced scroll engines packaged as 1-command blocks"
        }
        items={isVi ? STACK_ITEMS_VI : STACK_ITEMS_EN}
        onAction={onOpenInstall}
      />
    </div>
  );
}
