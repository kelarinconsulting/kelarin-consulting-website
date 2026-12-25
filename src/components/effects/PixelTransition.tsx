import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PixelTransitionProps {
  inverted?: boolean;
  sealingColor?: string;
  className?: string;
}

interface FloatingPixel {
  c: number;
  r: number;
  depth: 1 | 2 | 3;
  tone?: "cyan" | "coral";
}

const GRID_W = 36;
const GRID_H = 14;
const CELL = 40;

const HEIGHT_PROFILE = [
  1, 2, 2, 2, 2, 1, 2, 2, 2, 1, 1, 2, 3, 2, 2, 2, 3, 4, 4, 4, 4, 4, 5, 4, 5, 5,
  5, 6, 5, 6, 6, 7, 7, 7, 7, 7,
];

const FLOOR_PIXELS: [number, number][] = [];
for (let c = 0; c < GRID_W; c++) {
  const h = HEIGHT_PROFILE[c] ?? 3;
  for (let r = GRID_H - h; r < GRID_H; r++) {
    FLOOR_PIXELS.push([c, r]);
  }
}

const CUTOUTS = new Set([
  "4,12",
  "8,12",
  "12,12",
  "14,12",
  "17,10",
  "19,10",
  "21,10",
  "23,10",
  "25,9",
  "27,9",
  "28,10",
  "30,8",
  "32,7",
  "34,7",
  "26,11",
  "33,9",
  "1,13",
  "6,13",
  "16,12",
  "20,11",
  "29,8",
  "31,7",
]);

const FLOATING_PIXELS: FloatingPixel[] = [
  // Depth 1 (jauh - bergerak pelan)
  { c: 20, r: 0, depth: 1 },
  { c: 23, r: 1, depth: 1 },
  { c: 24, r: 1, depth: 1 },
  { c: 25, r: 1, depth: 1 },
  { c: 26, r: 1, depth: 1, tone: "coral" },
  { c: 30, r: 3, depth: 1 },
  { c: 32, r: 3, depth: 1 },
  { c: 33, r: 3, depth: 1 },
  { c: 21, r: 5, depth: 1 },
  { c: 28, r: 6, depth: 1 },

  // Depth 2 (tengah)
  { c: 24, r: 2, depth: 2 },
  { c: 26, r: 2, depth: 2 },
  { c: 24, r: 3, depth: 2 },
  { c: 26, r: 4, depth: 2 },
  { c: 27, r: 4, depth: 2 },
  { c: 31, r: 4, depth: 2 },
  { c: 32, r: 4, depth: 2 },
  { c: 33, r: 4, depth: 2 },
  { c: 24, r: 6, depth: 2 },
  { c: 27, r: 5, depth: 2 },
  { c: 34, r: 6, depth: 2, tone: "cyan" },

  // Depth 3 (dekat - parallax lebih terasa)
  { c: 17, r: 7, depth: 3 },
  { c: 15, r: 8, depth: 3 },
  { c: 16, r: 9, depth: 3 },
  { c: 13, r: 10, depth: 3 },
  { c: 10, r: 10, depth: 3 },
  { c: 4, r: 10, depth: 3 },
  { c: 2, r: 10, depth: 3 },
  { c: 0, r: 11, depth: 3 },
];

const DEPTH_SHIFT: Record<1 | 2 | 3, number> = {
  1: -14,
  2: -28,
  3: -44,
};

const VISIBLE_FLOOR = FLOOR_PIXELS.filter(
  ([c, r]) => !CUTOUTS.has(`${c},${r}`),
);

export const PixelTransition: React.FC<PixelTransitionProps> = ({
  inverted = false,
  sealingColor,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = containerRef.current;
      if (!root) return;

      // 1. Entrance lembut pada floating pixels (sekali saat masuk viewport)
      const floats = Array.from(
        root.querySelectorAll<SVGRectElement>(".pixel-float"),
      );
      if (floats.length > 0) {
        gsap.fromTo(
          floats,
          { opacity: 0, scale: 0.35 },
          {
            opacity: (_i, el) => Number(el.dataset.opacity ?? 1),
            scale: 1,
            duration: 0.65,
            stagger: { amount: 0.5, from: "random" },
            ease: "power3.out",
            transformBox: "fill-box",
            transformOrigin: "center",
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      // 2. Baris atas tangga naik halus (2 baris terbawah tetap solid agar seam terkunci)
      const crest = root.querySelectorAll<SVGRectElement>(".pixel-floor-crest");
      if (crest.length > 0) {
        gsap.fromTo(
          crest,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.5,
            stagger: { amount: 0.4, from: "start" },
            ease: "power2.out",
            scrollTrigger: {
              trigger: root,
              start: "top 92%",
              once: true,
            },
          },
        );
      }

      // 3. Multi-depth parallax pada <g> terpisah (bebas konflik tween)
      const layers = root.querySelectorAll<SVGGElement>(
        ".pixel-parallax-layer",
      );
      layers.forEach((layer) => {
        const shift = Number(layer.dataset.shift ?? -20);
        gsap.fromTo(
          layer,
          { y: -shift * 0.4 },
          {
            y: shift,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // 4. Shimmer pelan khusus pixel aksen cyan & coral
      const accents = root.querySelectorAll<SVGRectElement>(".pixel-accent");
      accents.forEach((el, i) => {
        gsap.to(el, {
          opacity: 0.45,
          duration: 1.9 + i * 0.45,
          delay: 0.8 + i * 0.35,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });
    });

    return () => mm.revert();
  }, []);

  const blockFill = inverted ? "#232B38" : "#14181F";
  const resolvedSeal = sealingColor ?? blockFill;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none w-full select-none overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox={`0 0 ${GRID_W * CELL} ${GRID_H * CELL}`}
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
        className="pixel-crisp block h-[220px] w-full sm:h-[300px] lg:h-[390px]"
      >
        {/* Solid rising floor mosaic */}
        {VISIBLE_FLOOR.map(([c, r]) => {
          const isCrest = r < GRID_H - 2;
          return (
            <rect
              key={`f-${c}-${r}`}
              className={isCrest ? "pixel-floor-crest" : undefined}
              x={c * CELL}
              y={r * CELL}
              width={CELL + 0.5}
              height={CELL + 0.5}
              fill={blockFill}
            />
          );
        })}

        {/* Floating pixels dipisah per depth layer */}
        {([1, 2, 3] as const).map((depth) => (
          <g
            key={`layer-${depth}`}
            className="pixel-parallax-layer"
            data-shift={DEPTH_SHIFT[depth]}
          >
            {FLOATING_PIXELS.filter((px) => px.depth === depth).map((px) => {
              const fill =
                px.tone === "cyan"
                  ? "#4ED5F0"
                  : px.tone === "coral"
                    ? "#EF8263"
                    : blockFill;
              const targetOpacity = px.tone ? 0.9 : 1;

              return (
                <rect
                  key={`fl-${px.c}-${px.r}`}
                  className={
                    px.tone ? "pixel-float pixel-accent" : "pixel-float"
                  }
                  data-opacity={targetOpacity}
                  x={px.c * CELL}
                  y={px.r * CELL}
                  width={CELL}
                  height={CELL}
                  fill={fill}
                  opacity={targetOpacity}
                />
              );
            })}
          </g>
        ))}

        {/* Bottom sealing bar menjamin nol celah hairline ke section berikutnya */}
        <rect
          x={0}
          y={GRID_H * CELL - 4}
          width={GRID_W * CELL}
          height={6}
          fill={resolvedSeal}
        />
      </svg>
    </div>
  );
};
