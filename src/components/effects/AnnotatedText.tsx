import React, { useEffect, useMemo, useRef, useState } from "react";
import { RoughNotation } from "react-rough-notation";

type BracketSide = "left" | "right" | "top" | "bottom";

interface AnnotatedTextProps {
  children: React.ReactNode;
  type?:
    | "underline"
    | "box"
    | "circle"
    | "highlight"
    | "bracket"
    | "strike-through"
    | "crossed-off";
  color?: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  iterations?: number;
  multiline?: boolean;
  padding?: number | [number, number] | [number, number, number, number];
  brackets?: BracketSide | BracketSide[];
  triggerOnView?: boolean;
  show?: boolean;
  /** Ubah key ini (mis. `lang`) kalau teks berubah dinamis agar SVG re-sync */
  refreshKey?: string | number;
}

const DEFAULT_PADDING: Record<
  NonNullable<AnnotatedTextProps["type"]>,
  [number, number]
> = {
  underline: [1, 2],
  box: [3, 6],
  circle: [6, 10],
  highlight: [2, 6],
  bracket: [2, 8],
  "strike-through": [0, 2],
  "crossed-off": [2, 4],
};

function toSoftHighlight(hex: string, alpha = 0.3): string {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const AnnotatedText: React.FC<AnnotatedTextProps> = ({
  children,
  type = "underline",
  color = "#4ED5F0",
  delay = 280,
  duration = 750,
  strokeWidth = 2.5,
  iterations = 2,
  multiline = true,
  padding,
  brackets,
  triggerOnView = true,
  show: controlledShow,
  refreshKey,
}) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(!triggerOnView);
  const [visible, setVisible] = useState(false);
  const [layoutTick, setLayoutTick] = useState(0);
  const [instant, setInstant] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!triggerOnView || controlledShow !== undefined) return;
    const node = wrapperRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [triggerOnView, controlledShow]);

  useEffect(() => {
    if (controlledShow !== undefined || !inView) return;
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [inView, delay, reducedMotion, controlledShow]);

  // Re-sync SVG saat lebar viewport berubah atau webfont selesai load
  useEffect(() => {
    let lastWidth = window.innerWidth;
    let timeoutId: number;

    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setInstant(true);
        setLayoutTick((n) => n + 1);
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    document.fonts?.ready?.then(() => {
      setInstant(true);
      setLayoutTick((n) => n + 1);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(timeoutId);
    };
  }, []);

  // Re-sync cepat jika prop refreshKey (mis. bahasa EN/ID) berubah
  useEffect(() => {
    if (refreshKey === undefined) return;
    setInstant(true);
    setLayoutTick((n) => n + 1);
  }, [refreshKey]);

  const resolvedColor = useMemo(
    () => (type === "highlight" ? toSoftHighlight(color) : color),
    [type, color],
  );

  const shouldShow = controlledShow ?? visible;
  const resolvedPadding = padding ?? DEFAULT_PADDING[type];
  const resolvedDuration = reducedMotion || instant ? 0 : duration;

  return (
    <span ref={wrapperRef} className="inline">
      <RoughNotation
        key={`${type}-${layoutTick}-${refreshKey ?? ""}`}
        type={type}
        show={shouldShow}
        color={resolvedColor}
        strokeWidth={strokeWidth}
        animationDuration={resolvedDuration}
        iterations={iterations}
        padding={resolvedPadding}
        multiline={multiline}
        brackets={brackets}
      >
        {children}
      </RoughNotation>
    </span>
  );
};
