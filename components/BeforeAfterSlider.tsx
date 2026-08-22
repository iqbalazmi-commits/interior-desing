"use client";

import { useRef, useState } from "react";

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, ratio)));
  };

  return (
    <div
      ref={containerRef}
      data-cursor-hover
      className="relative aspect-[16/10] w-full select-none overflow-hidden"
      onMouseDown={(e) => {
        dragging.current = true;
        updateFromClientX(e.clientX);
      }}
      onMouseMove={(e) => {
        if (dragging.current) updateFromClientX(e.clientX);
      }}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
      onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={after}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={before}
        alt={beforeLabel}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
      />

      <div
        className="absolute top-0 bottom-0 w-px bg-gold/80"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-obsidian/90">
          <div className="flex gap-0.5">
            <span className="h-3 w-px bg-gold" />
            <span className="h-3 w-px bg-gold" />
          </div>
        </div>
      </div>

      <span className="absolute left-4 top-4 rounded-sm bg-obsidian/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/80">
        {beforeLabel}
      </span>
      <span className="absolute right-4 top-4 rounded-sm bg-obsidian/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/80">
        {afterLabel}
      </span>
    </div>
  );
}
