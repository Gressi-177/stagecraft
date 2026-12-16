import type { StylePack } from "@registry/style-packs";
import LightRays from "@/components/upstream/reactbits/light-rays";
import Silk from "@/components/upstream/reactbits/silk";
import Iridescence from "@/components/upstream/reactbits/iridescence";
import LiquidChrome from "@/components/upstream/reactbits/liquid-chrome";
import Aurora from "@/components/upstream/reactbits/aurora";
import Particles from "@/components/upstream/reactbits/particles";
import Dither from "@/components/upstream/reactbits/dither";
import Ferrofluid from "@/components/upstream/reactbits/ferrofluid";
import Prism from "@/components/upstream/reactbits/prism";
import FaultyTerminal from "@/components/upstream/reactbits/faulty-terminal";
import { Spotlight } from "@/components/upstream/aceternity/spotlight-new";

export function UpstreamHeroBackdrop({ pack }: { pack: StylePack }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ background: pack.tokens.bg }}
    >
      {/* Mount the exact verbatim React Bits WebGL shader for the active Style Pack */}
      <div key={pack.id} className="absolute inset-0">
        {pack.heroEngine === "reactbits/light-rays" && (
          <>
            <LightRays
              raysOrigin="top-center"
              raysColor={pack.tokens.accent}
              raysSpeed={1.1}
              lightSpread={1.1}
              rayLength={2.1}
              followMouse={true}
              mouseInfluence={0.14}
              noiseAmount={0.08}
              distortion={0.05}
              opacity={0.92}
              className="h-full w-full"
            />
            <Spotlight />
          </>
        )}

        {pack.heroEngine === "reactbits/silk" && (
          <Silk
            speed={3.6}
            scale={1.15}
            color="#a9e663"
            sheenColor="#1f5432"
            noiseIntensity={1.15}
            rotation={0.35}
            lightMode={true}
            mouseInteraction={true}
            clickRipple={true}
            className="h-full w-full opacity-55"
          />
        )}

        {pack.heroEngine === "reactbits/iridescence" && (
          <Iridescence
            color={[0.84, 0.91, 1.0]}
            mouseReact={true}
            clickSwirl={true}
            amplitude={0.14}
            speed={0.75}
            opacity={0.55}
            className="h-full w-full"
          />
        )}

        {pack.heroEngine === "reactbits/liquid-chrome" && (
          <LiquidChrome
            color={[0.24, 0.07, 0.09]}
            speed={0.32}
            amplitude={0.4}
            interactive={true}
            className="h-full w-full opacity-75"
          />
        )}

        {pack.heroEngine === "reactbits/aurora" && (
          <Aurora
            colorStops={["#00D2FF", "#7CFF67", "#0EA5E9"]}
            amplitude={1.15}
            blend={0.55}
            speed={0.85}
            mouseInteraction={true}
            opacity={0.92}
            className="h-full w-full"
          />
        )}

        {pack.heroEngine === "reactbits/particles" && (
          <Particles
            particleCount={240}
            particleSpread={9}
            speed={0.14}
            particleColors={["#34d399", "#a7f3d0", "#ffffff"]}
            moveParticlesOnHover={true}
            particleHoverFactor={1.4}
            alphaParticles={true}
            particleBaseSize={90}
            connections={true}
            connectionDistance={1.55}
            hoverEffect="attract"
            clickBurst={true}
            className="h-full w-full"
          />
        )}

        {pack.heroEngine === "reactbits/dither" && (
          <Dither
            waveSpeed={0.04}
            waveFrequency={2.8}
            waveAmplitude={0.34}
            waveColor={pack.tokens.accent}
            backgroundColor={pack.tokens.bg}
            pixelSize={3}
            colorNum={4}
            enableMouseInteraction={true}
            mouseRadius={0.28}
            className="h-full w-full opacity-65"
          />
        )}

        {pack.heroEngine === "reactbits/ferrofluid" && (
          <Ferrofluid
            colors={[pack.tokens.bg, pack.tokens.accentSecondary, pack.tokens.accent]}
            speed={0.85}
            scale={1.15}
            spikeHeight={0.9}
            mouseInteraction={true}
            clickPulse={true}
            className="h-full w-full opacity-70"
          />
        )}

        {pack.heroEngine === "reactbits/prism" && (
          <Prism
            animationType="3drotate"
            timeScale={0.45}
            height={3.6}
            baseWidth={5.2}
            scale={3.2}
            glow={0.95}
            noise={0.25}
            className="h-full w-full opacity-70"
          />
        )}

        {pack.heroEngine === "reactbits/faulty-terminal" && (
          <FaultyTerminal
            scale={1.4}
            timeScale={0.35}
            scanlineIntensity={0.35}
            glitchAmount={0.75}
            flickerAmount={0.2}
            curvature={0.1}
            tint={pack.tokens.accent}
            className="h-full w-full opacity-55"
          />
        )}
      </div>

      {/* Soft edge & bottom melt into --sc-bg so lower sections connect with zero hard seam */}
      <div
        className="absolute inset-0"
        style={{
          background:
            pack.mode === "light"
              ? `linear-gradient(180deg, ${pack.tokens.bg}33 0%, transparent 28%, ${pack.tokens.bg}cc 78%, ${pack.tokens.bg} 100%)`
              : `linear-gradient(180deg, ${pack.tokens.bg}40 0%, transparent 32%, ${pack.tokens.bg}d8 80%, ${pack.tokens.bg} 100%)`,
        }}
      />
    </div>
  );
}
