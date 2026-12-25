import React, { useEffect, useRef, useState } from "react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import pulseOrbit from "@/assets/lottie/pulse-orbit.json";
import successCheck from "@/assets/lottie/success-check.json";

interface LottieBadgeProps {
  variant?: "pulse" | "success";
  size?: number;
  loop?: boolean;
  speed?: number;
  autoplay?: boolean;
  /** Ubah nilainya (mis. submit count) untuk replay animasi dari awal */
  playKey?: string | number;
  onComplete?: () => void;
  ariaLabel?: string;
  className?: string;
}

export const LottieBadge: React.FC<LottieBadgeProps> = ({
  variant = "pulse",
  size = 28,
  loop,
  speed = 1,
  autoplay = true,
  playKey,
  onComplete,
  ariaLabel,
  className = "",
}) => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const data = variant === "success" ? successCheck : pulseOrbit;
  const resolvedLoop = loop ?? variant !== "success";

  useEffect(() => {
    const instance = lottieRef.current;
    if (!instance) return;

    instance.setSpeed(speed);

    if (reducedMotion) {
      const targetFrame =
        variant === "success"
          ? Math.max(0, Math.floor(((data as { op?: number }).op ?? 1) - 1))
          : 0;
      instance.goToAndStop(targetFrame, true);
    }
  }, [speed, reducedMotion, variant, data, playKey]);

  return (
    <div
      style={{ width: size, height: size }}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
    >
      <Lottie
        key={`${variant}-${playKey ?? "default"}`}
        lottieRef={lottieRef}
        animationData={data}
        loop={reducedMotion ? false : resolvedLoop}
        autoplay={reducedMotion ? false : autoplay}
        onComplete={onComplete}
        className="h-full w-full"
      />
    </div>
  );
};
