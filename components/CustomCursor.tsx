"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0,
      mouseY = 0;
    let ringX = 0,
      ringY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor-hover], input, textarea, select"
      );
      if (ringRef.current) {
        ringRef.current.style.width = interactive ? "64px" : "36px";
        ringRef.current.style.height = interactive ? "64px" : "36px";
        ringRef.current.style.borderColor = interactive
          ? "rgba(212,175,55,0.9)"
          : "rgba(212,175,55,0.4)";
        ringRef.current.style.background = interactive
          ? "rgba(212,175,55,0.08)"
          : "transparent";
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-gold pointer-events-none"
        style={{ transform: "translate3d(-100px,-100px,0)" }}
      />
      <div
        ref={ringRef}
        className="cursor-ring fixed left-0 top-0 z-[100] rounded-full border pointer-events-none"
        style={{
          width: 36,
          height: 36,
          borderColor: "rgba(212,175,55,0.4)",
          transform: "translate3d(-100px,-100px,0)",
          transition: "width 0.25s cubic-bezier(.16,1,.3,1), height 0.25s cubic-bezier(.16,1,.3,1), border-color 0.25s ease, background 0.25s ease",
        }}
      />
    </>
  );
}
