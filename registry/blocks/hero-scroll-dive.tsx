import type { StylePack } from "@registry/style-packs";
import { ScrollZoomDive } from "@registry/scroll/scroll-zoom-dive";
import { ScrollPerspectiveCrawl } from "@registry/scroll/scroll-word-reveal";
import { ScrollStackingCards, type StackingCardItem } from "@registry/scroll/scroll-stacking-cards";
import type { Lang } from "@/showcase-data";

const DIVE_DECK_VI: StackingCardItem[] = [
  {
    num: "01",
    tag: "LAPTOP ZOOM-DIVE",
    title: "Lao thẳng ống kính xuyên qua viền màn hình MacBook",
    body: "Bắt đầu với chữ khổng lồ nằm phía sau máy tính, cuộn chuột để phóng to 2.12× tiến thẳng vào không gian hiển thị bên trong.",
    bullets: ["Tâm zoom khóa chặt vào trung tâm màn hình", "Đổi trực tiếp 3 case video 3D ngay trong máy", "Tương thích cả nền sáng Botanical lẫn nền tối"],
    metric: "ZOOM 1× → 2.12×",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  },
  {
    num: "02",
    tag: "3D SPRING CRAWL",
    title: "Chữ tuyên ngôn nghiêng 3D trôi trên lò xo quán tính nặng",
    body: "Sử dụng đúng thông số lò xo overdamped (stiffness 18, damping 32, mass 1.6) của MotionSites trên nền vòng kính Prism 3D.",
    bullets: ["Góc nghiêng perspective 420px · rotateX(22deg)", "Trôi chậm có quán tính điện ảnh khi dừng chuột", "Giữ nguyên thẻ DOM chuẩn SEO & Screen Reader"],
    metric: "MASS 1.6 SPRING",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  },
];

const DIVE_DECK_EN: StackingCardItem[] = [
  {
    num: "01",
    tag: "LAPTOP ZOOM-DIVE",
    title: "Dive the camera straight through the hardware display bezel",
    body: "Opens with monumental typography behind a studio MacBook; scrolling scales 2.12× directly into the live multi-case 3D viewport.",
    bullets: ["Locked screen-center transform origin", "Live 3-case video switcher inside the bezel", "Works crisply across light and dark Style Packs"],
    metric: "ZOOM 1× → 2.12×",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  },
  {
    num: "02",
    tag: "3D SPRING CRAWL",
    title: "Heavy-spring 3D perspective manifesto crawl over Prism 3D",
    body: "Uses MotionSites' exact overdamped spring parameters (stiffness 18, damping 32, mass 1.6) floating above a refractive 3D glass loop.",
    bullets: ["420px perspective with rotateX(22deg) tilt", "Floaty cinema inertia when scrolling settles", "100% real semantic DOM text for accessibility"],
    metric: "MASS 1.6 SPRING",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  },
];

export interface HeroScrollDiveProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
}

export function HeroScrollDive({ pack, lang, onOpenInstall }: HeroScrollDiveProps) {
  const isVi = lang === "vi";

  return (
    <div id="top" className="relative">
      <ScrollZoomDive
        pack={pack}
        eyebrow="ARCHETYPE P · HALDOREN SCREEN ZOOM-DIVE"
        title={isVi ? "Lao thẳng vào bên trong sản phẩm." : "Dive straight into the screen."}
        scrollHint={isVi ? "Cuộn xuống để phóng to vào màn hình" : "Scroll to dive into the display"}
        ctaLabel={isVi ? "Cài Dive Archetype" : "Install Dive Archetype"}
        onCtaClick={onOpenInstall}
      />

      <ScrollPerspectiveCrawl
        pack={pack}
        eyebrow={isVi ? "02 · 3D PERSPECTIVE SPRING CRAWL" : "02 · 3D PERSPECTIVE SPRING CRAWL"}
        text={
          isVi
            ? "Mọi sản phẩm vĩ đại đều xứng đáng có một khoảnh khắc mở màn khiến người xem phải dừng lại. Cuộn chuột không chỉ để đọc — mà để bước vào thế giới bạn tạo ra."
            : "Every flagship product deserves an opening sequence that stops visitors cold. Scrolling is not merely reading — it is stepping physically inside the world you built."
        }
      />

      <ScrollStackingCards
        pack={pack}
        eyebrow={isVi ? "03 · CASE STUDY STACKING DECK" : "03 · CASE STUDY STACKING DECK"}
        title={
          isVi
            ? "Xếp chồng dự án có chiều sâu cho Portfolio & Launch"
            : "Layered depth stacking deck for Portfolios & Launches"
        }
        items={isVi ? DIVE_DECK_VI : DIVE_DECK_EN}
        onAction={onOpenInstall}
      />
    </div>
  );
}
