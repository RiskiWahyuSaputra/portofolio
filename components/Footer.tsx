"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const WALKERS = [
  { src: "/images/footer/walker-01.png", w: 128, h: 434 },
  { src: "/images/footer/walker-02.png", w: 122, h: 464 },
  { src: "/images/footer/walker-03.png", w: 129, h: 434 },
  { src: "/images/footer/walker-04.png", w: 115, h: 463 },
  { src: "/images/footer/walker-05.png", w: 127, h: 432 },
  { src: "/images/footer/walker-06.png", w: 126, h: 465 },
  { src: "/images/footer/walker-07.png", w: 113, h: 433 },
  { src: "/images/footer/walker-08.png", w: 125, h: 460 },
  { src: "/images/footer/walker-09.png", w: 123, h: 433 },
  { src: "/images/footer/walker-10.png", w: 134, h: 462 },
  { src: "/images/footer/walker-11.png", w: 129, h: 428 },
  { src: "/images/footer/walker-12.png", w: 122, h: 464 },
  { src: "/images/footer/walker-13.png", w: 126, h: 434 },
  { src: "/images/footer/walker-14.png", w: 122, h: 461 },
  { src: "/images/footer/walker-15.png", w: 125, h: 432 },
  { src: "/images/footer/walker-16.png", w: 123, h: 466 },
  { src: "/images/footer/walker-17.png", w: 114, h: 433 },
  { src: "/images/footer/walker-18.png", w: 128, h: 460 },
  { src: "/images/footer/walker-19.png", w: 124, h: 446 },
  { src: "/images/footer/walker-20.png", w: 133, h: 460 },
];

// Seconds for one walker to cross the whole footer
const CROSS_SECONDS = 22;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const stageRef = useRef<HTMLDivElement>(null);
  const meRef = useRef<HTMLDivElement>(null);
  const walkerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const me = meRef.current;
    if (!stage || !me) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let t = 0;

    const render = () => {
      const width = stage.clientWidth;
      const meHeight = me.clientHeight;
      // Walkers enter fully off-screen on one side and leave on the other
      const half = width / 2 + 160;
      const span = half * 2;
      const perLane = Math.ceil(WALKERS.length / 2);
      // Fixed gap between people in a lane; the loop is longer than the screen,
      // so only a few people are visible at once
      const travel = Math.max(span, perLane * span * 0.2);
      const laneOffset = Math.max(meHeight * 0.06, 14);

      walkerRefs.current.forEach((el, i) => {
        if (!el) return;
        // Even walkers pass behind me going right, odd ones pass in front going left
        const front = i % 2 === 1;
        const lane = Math.floor(i / 2);
        const speed = span / CROSS_SECONDS;
        // Spread each lane evenly, and shift the front lane by half a gap
        const start = ((lane + (front ? 0.5 : 0)) / perLane) * travel;
        const p = (start + t * speed) % travel;
        const x = front ? half - p : -half + p;
        const y = front ? laneOffset : -laneOffset;
        // Front lane is the same height as me; the back lane is smaller because it is farther away
        const scale = front ? 1 : 0.84;
        // The drawings face right, so mirror the ones walking left
        const flip = front ? -1 : 1;
        const stride = t * 7 + i * 1.3;
        const bob = reduceMotion ? 0 : -Math.abs(Math.sin(stride)) * 5;
        const tilt = reduceMotion ? 0 : Math.sin(stride) * 1.8;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), ${(y + bob).toFixed(1)}px, 0) scale(${scale}) rotate(${tilt.toFixed(2)}deg) scaleX(${flip})`;
        el.style.zIndex = front ? "30" : "10";
        el.style.filter = front ? "none" : "contrast(0.8) brightness(1.08)";
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      t += dt;
      render();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduceMotion) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(stage);

    const ro = new ResizeObserver(render);
    ro.observe(stage);
    render();

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer className="relative bg-white text-black overflow-hidden">
      <div
        ref={stageRef}
        className="relative h-[85svh] min-h-[560px] max-h-[960px] w-full"
      >
        <h2
          aria-label="KIYU"
          className="pointer-events-none select-none absolute inset-x-0 top-[12%] text-center font-black leading-[0.8] tracking-[-0.06em] text-[34vw] md:text-[30vw] text-black"
        >
          KIYU
        </h2>

        {/* Ground anchor: everything stands on this line */}
        <div className="absolute left-1/2 bottom-[16%] h-0 w-0">
          <div
            ref={meRef}
            className="absolute left-0 bottom-0 z-20 h-[min(54svh,520px)] min-h-[340px] aspect-[291/952] -translate-x-1/2"
          >
            <Image
              src="/images/footer/kiyu.png"
              alt="Ilustrasi Riski Wahyu Saputra"
              fill
              sizes="200px"
              className="object-contain object-bottom"
              priority={false}
            />
          </div>

          {WALKERS.map((w, i) => (
            <div
              key={w.src}
              ref={(el) => {
                walkerRefs.current[i] = el;
              }}
              aria-hidden
              className="absolute left-0 bottom-0 origin-bottom will-change-transform"
              style={{
                height: "min(54svh, 520px)",
                minHeight: 340,
                aspectRatio: `${w.w} / ${w.h}`,
                transform: "translateX(-50%)",
              }}
            >
              <Image
                src={w.src}
                alt=""
                fill
                sizes="140px"
                className="object-contain object-bottom"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-40 border-t border-black/10 px-6 md:px-12 lg:px-24 py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <span className="font-semibold">Riski Wahyu Saputra.</span>
          <div className="flex items-center gap-6 text-black/60">
            <a
              href="https://github.com/RiskiWahyuSaputra"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/riski-wahyu-saputra-6a9078294/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              LinkedIn
            </a>
            <a href="mailto:kiik37734@gmail.com" className="hover:text-black transition-colors">
              Email
            </a>
          </div>
          <span className="text-black/40 text-xs">© {currentYear} Riski Wahyu Saputra.</span>
        </div>
      </div>
    </footer>
  );
}
