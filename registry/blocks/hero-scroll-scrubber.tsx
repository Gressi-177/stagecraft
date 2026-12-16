import type { StylePack } from "@registry/style-packs";
import { ScrollVideoScrubber } from "@registry/scroll/scroll-video-scrubber";
import { ScrollDepthStage } from "@registry/scroll/scroll-depth-parallax";
import { ScrollWordReveal } from "@registry/scroll/scroll-word-reveal";
import type { Lang } from "@/showcase-data";

export interface HeroScrollScrubberProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
}

export function HeroScrollScrubber({ pack, lang }: HeroScrollScrubberProps) {
  const isVi = lang === "vi";

  return (
    <div id="top" className="relative pb-24">
      <ScrollVideoScrubber
        pack={pack}
        eyebrow="ARCHETYPE N · FRAME-BY-FRAME VIDEO SCRUBBER"
        title={
          isVi
            ? "Tua từng khung hình video 3D bằng con lăn chuột."
            : "Scrub every 3D video frame with your scroll wheel."
        }
        lede={
          isVi
            ? "Video không bao giờ tự chạy. Con lăn chuột điều khiển trực tiếp video.currentTime qua vòng lặp rAF + lerp mượt chuẩn MotionSites Freight Scroll & AutoAI — đổi ngay 3 cảnh 3D ở góc phải trên."
            : "The clip never auto-plays. Your scroll wheel directly drives video.currentTime through a damped rAF lerp loop — switch between 3 live CloudFront 3D clips in the top-right HUD."
        }
        midLeftTitle={isVi ? "Khóa khung hình từng 1/60 giây" : "Frame-accurate 1/60s seek lock"}
        midLeftBody={
          isVi
            ? "Thuật toán lerp 0.22 + kiểm tra video.seeking giúp tua tới và tua ngược đều mượt mà, không giật khung hình trên Chrome & Safari."
            : "Damped 0.22 lerp smoothing with video.seeking guards delivers buttery forward and reverse scrubbing across Chrome and Safari."
        }
        midRightTitle={isVi ? "Kịch bản đa tầng theo tọa độ cuộn" : "Windowed scroll-axis choreography"}
        midRightBody={
          isVi
            ? "Mỗi khối nội dung xuất hiện và rút lui theo đúng mốc phần trăm của đường ray 340vh mà không che khuất chủ thể giữa màn hình."
            : "Each telemetry block enters and exits along exact percentage windows of the 340vh runway without colliding with the central focal axis."
        }
        endTitle={
          isVi
            ? "Chuyển cảnh mượt sang tầng chiều sâu Moss Island."
            : "Seamless cloud handoff into multi-plane depth."
        }
        endBody={
          isVi
            ? "Tiếp tục cuộn xuống để trải nghiệm kỹ thuật tách màn trập 2 bên ±48vw và chữ serif đặt sau vật thể 3D alpha cutout."
            : "Keep scrolling into the 260vh multi-plane depth stage with parting curtains and a transparent 3D floating island cutout."
        }
        scrollHint={isVi ? "Cuộn xuống để tua 121 khung hình" : "Scroll to scrub 121 frames"}
      />

      <ScrollDepthStage
        pack={pack}
        eyebrow={isVi ? "02 · MOSS ISLAND MULTI-PLANE DEPTH STAGE" : "02 · MOSS ISLAND MULTI-PLANE DEPTH STAGE"}
        wordmark="MOSS DEPTH"
        panelTitle={
          isVi
            ? "4 lớp chiều sâu Z-axis tách rèm & xóa phông khi cuộn"
            : "Four Z-axis depth planes with curtain parting & focus rack"
        }
        panelBody={
          isVi
            ? "Nền tự xóa phông blur(10px), chữ serif khổng lồ trượt sau đảo 3D tách nền trong suốt 2688×1520, hai rèm kiến trúc tách rộng ±48vw."
            : "Background racks into 10px depth-of-field blur while monumental italic serif rises behind a real 2688×1520 transparent alpha 3D cutout as foreground curtains part ±48vw."
        }
      />

      <ScrollWordReveal
        pack={pack}
        eyebrow={isVi ? "03 · SCROLL-DRIVEN MANIFESTO" : "03 · SCROLL-DRIVEN MANIFESTO"}
        text={
          isVi
            ? "Không cần Three.js nặng hàng megabyte để tạo cảm giác điện ảnh 3D. Chỉ cần video keyframe chuẩn, lớp ảnh alpha tách nền và toán học cuộn chính xác từng pixel."
            : "You do not need a bloated 3D runtime to deliver cinema. Dense keyframe video, transparent alpha depth planes, and disciplined scroll mathematics turn any browser into a film stage."
        }
      />
    </div>
  );
}
