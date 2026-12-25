import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type VantaIntensity = "subtle" | "normal" | "bold";

interface VantaBackdropProps {
  className?: string;
  children?: React.ReactNode;
  intensity?: VantaIntensity;
  accentColor?: number;
  backgroundColor?: number;
  interactive?: boolean;
}

interface VantaEffect {
  destroy: () => void;
  resize?: () => void;
}

const INTENSITY_PRESETS: Record<
  VantaIntensity,
  {
    desktopPoints: number;
    mobilePoints: number;
    maxDistance: number;
    spacing: number;
  }
> = {
  subtle: { desktopPoints: 7, mobilePoints: 5, maxDistance: 19, spacing: 21 },
  normal: { desktopPoints: 9, mobilePoints: 6, maxDistance: 21, spacing: 18 },
  bold: { desktopPoints: 12, mobilePoints: 7, maxDistance: 23, spacing: 15 },
};

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext)
      .getExtension("WEBGL_lose_context")
      ?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export const VantaBackdrop: React.FC<VantaBackdropProps> = ({
  className = "",
  children,
  intensity = "normal",
  accentColor = 0x4ed5f0,
  backgroundColor = 0x14181f,
  interactive = true,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [shouldInit, setShouldInit] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);

  // Lazy-trigger saat section mulai dekat viewport
  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced || !canUseWebGL()) {
      setFallbackActive(true);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setShouldInit(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldInit(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldInit || !hostRef.current) return;

    let effect: VantaEffect | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let rafId: number | null = null;
    let mounted = true;

    async function initVanta() {
      if (!hostRef.current) return;
      try {
        const mod = await import("vanta/dist/vanta.net.min");
        const VANTA_NET = mod.default;
        if (!mounted || !hostRef.current || typeof VANTA_NET !== "function") {
          return;
        }

        const preset = INTENSITY_PRESETS[intensity];
        const isMobile = window.innerWidth < 768;
        const canHover = window.matchMedia("(pointer: fine)").matches;

        effect = VANTA_NET({
          el: hostRef.current,
          THREE,
          mouseControls: interactive && canHover,
          touchControls: interactive && !canHover,
          gyroControls: false,
          minHeight: 220,
          minWidth: 220,
          scale: 1.0,
          scaleMobile: 1.0,
          color: accentColor,
          backgroundColor,
          points: isMobile ? preset.mobilePoints : preset.desktopPoints,
          maxDistance: preset.maxDistance,
          spacing: isMobile ? preset.spacing + 3 : preset.spacing,
          showDots: true,
        }) as VantaEffect;

        if (!mounted) {
          effect?.destroy();
          return;
        }

        setReady(true);

        // Sinkronisasi canvas saat ukuran section berubah (mis. toggle bahasa / accordion)
        if (typeof ResizeObserver !== "undefined" && hostRef.current) {
          resizeObserver = new ResizeObserver(() => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
              effect?.resize?.();
            });
          });
          resizeObserver.observe(hostRef.current);
        }
      } catch {
        if (mounted) setFallbackActive(true);
      }
    }

    initVanta();

    return () => {
      mounted = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      if (effect && typeof effect.destroy === "function") {
        try {
          effect.destroy();
        } catch {
          // Abaikan error cleanup saat canvas sudah unmounted
        }
      }
    };
  }, [shouldInit, intensity, accentColor, backgroundColor, interactive]);

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden bg-[#14181F] ${className}`}
    >
      {/* Placeholder / fallback mesh (fade out mulus saat WebGL siap) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          ready && !fallbackActive ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(78,213,240,0.16),transparent_55%),radial-gradient(circle_at_82%_76%,rgba(239,130,99,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(241,243,245,0.08)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
      </div>

      {/* Vignette halus: tepi lebih dalam agar teks CTA tetap kontras tajam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(20,24,31,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14181F]/65 via-[#14181F]/25 to-[#14181F]/88"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};
