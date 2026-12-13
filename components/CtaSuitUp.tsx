"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// White hairline so the black outfit stays readable on the dark section
const OUTLINE = "drop-shadow(0 0 1px rgba(255,255,255,0.9)) drop-shadow(0 0 1px rgba(255,255,255,0.9))";

// Seconds for the blob to spread over the whole character, and to drain away
const GROW_SECONDS = 1.8;
const SHRINK_SECONDS = 1.1;
// How quickly the blob's center drifts toward the cursor (per frame at 60fps)
const FOLLOW = 0.12;
const SEGMENTS = 56;

type Props = { label: string; alt: string };

const easeInOut = (p: number) => 0.5 - Math.cos(p * Math.PI) / 2;

/**
 * Half-body character whose suit spreads like liquid from wherever the cursor
 * enters (hover the face and the mask appears first), then fills the rest.
 * Touch screens: tap to suit up from the tapped point, tap again to drain.
 */
export default function CtaSuitUp({ label, alt }: Props) {
  const boxRef = useRef<HTMLButtonElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const suitRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const target = hovered || tapped ? 1 : 0;
  const targetRef = useRef(target);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const kickRef = useRef<() => void>(() => {});

  useEffect(() => {
    targetRef.current = target;
    kickRef.current();
  }, [target]);

  const trackPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    kickRef.current();
  };

  useEffect(() => {
    const box = boxRef.current;
    const base = baseRef.current;
    const suit = suitRef.current;
    const edge = edgeRef.current;
    const svg = svgRef.current;
    if (!box || !base || !suit || !edge || !svg) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let progress = 0;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let cx = box.clientWidth / 2;
    let cy = box.clientHeight * 0.3;

    const draw = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      // Far enough to cover every corner from the current center
      const maxR = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
      const eased = easeInOut(progress);
      // Wobble is strongest mid-spread and settles when empty or full
      const amp = Math.sin(progress * Math.PI) * Math.min(w, h) * 0.06;
      const radius = eased * (maxR + amp * 2);

      if (progress <= 0) {
        suit.style.clipPath = "inset(100% 0 0 0)";
        base.style.clipPath = "none";
        edge.style.opacity = "0";
        return;
      }

      const pts: string[] = [];
      for (let i = 0; i < SEGMENTS; i++) {
        const a = (i / SEGMENTS) * Math.PI * 2;
        const wobble =
          Math.sin(a * 3 + time * 2.4) * 0.6 +
          Math.sin(a * 5 - time * 3.7) * 0.3 +
          Math.sin(a * 8 + time * 5.1) * 0.1;
        const r = Math.max(0, radius + wobble * amp * Math.min(1, radius / 30));
        pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
      }
      const blob = `M${pts.join(" L")} Z`;
      suit.style.clipPath = `path("${blob}")`;
      // The original outfit stays visible everywhere outside the blob
      base.style.clipPath = `path(evenodd, "M0,0 L${w},0 L${w},${h} L0,${h} Z ${blob}")`;

      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      edge.setAttribute("d", blob);
      edge.style.opacity = progress < 0.99 ? "1" : "0";
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      const goal = targetRef.current;
      const p = pointerRef.current;
      if (p && progress === 0) {
        // A fresh reveal starts exactly under the cursor
        cx = p.x;
        cy = p.y;
      } else if (p) {
        const k = 1 - Math.pow(1 - FOLLOW, dt * 60);
        cx += (p.x - cx) * k;
        cy += (p.y - cy) * k;
      }
      const rate = dt / (goal > progress ? GROW_SECONDS : SHRINK_SECONDS);
      progress = goal > progress ? Math.min(goal, progress + rate) : Math.max(goal, progress - rate);
      draw();
      const settled = progress === goal && (!p || Math.hypot(p.x - cx, p.y - cy) < 0.5);
      // Keep animating while the blob is partly open so it keeps wobbling
      if (!settled || (progress > 0 && progress < 1)) raf = requestAnimationFrame(tick);
      else raf = 0;
    };

    kickRef.current = () => {
      if (reduceMotion) {
        progress = targetRef.current;
        draw();
        return;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(draw);
    ro.observe(box);
    draw();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      ref={boxRef}
      type="button"
      aria-label={label}
      aria-pressed={tapped}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        trackPointer(e);
        setHovered(true);
      }}
      onPointerMove={(e) => e.pointerType === "mouse" && trackPointer(e)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onPointerDown={(e) => e.pointerType !== "mouse" && trackPointer(e)}
      onClick={() => setTapped((v) => !v)}
      className="relative block h-full w-full cursor-pointer focus-visible:outline-none"
      style={{ filter: OUTLINE }}
    >
      <div ref={baseRef} className="absolute inset-0">
        <Image
          src="/images/cta/kiyu-half.png"
          alt={alt}
          fill
          sizes="300px"
          className="object-contain object-bottom"
        />
      </div>
      <div ref={suitRef} className="absolute inset-0" style={{ clipPath: "inset(100% 0 0 0)" }}>
        <Image
          src="/images/cta/kiyu-hero-half.png"
          alt=""
          fill
          sizes="300px"
          className="object-contain object-bottom"
        />
      </div>
      {/* Glossy line riding the surface of the liquid */}
      <svg
        ref={svgRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        // Only draw the surface line where the character's body is
        style={{
          maskImage: "url(/images/cta/kiyu-hero-half.png)",
          maskSize: "contain",
          maskPosition: "bottom center",
          maskRepeat: "no-repeat",
          WebkitMaskImage: "url(/images/cta/kiyu-hero-half.png)",
          WebkitMaskSize: "contain",
          WebkitMaskPosition: "bottom center",
          WebkitMaskRepeat: "no-repeat",
        }}
      >
        <path
          ref={edgeRef}
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth={1.5}
          strokeLinecap="round"
          style={{ transition: "opacity 0.3s" }}
        />
      </svg>
    </button>
  );
}
