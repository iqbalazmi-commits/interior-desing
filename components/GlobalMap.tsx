"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { studios } from "@/lib/data";

export default function GlobalMap() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[16/9] md:aspect-[2/1]">
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        fill="none"
      >
        <path
          d="M145 210 L165 190 200 195 230 175 270 180 300 165 330 175 355 160 380 170 410 155 440 165 470 150 500 160 530 148 560 158 585 150 605 165 590 190 605 210 585 230 600 255 575 275 590 300 565 320 575 345 550 360 555 385 525 395 530 420 500 410 480 430 450 415 425 435 395 420 370 435 345 415 320 425 295 405 270 415 245 395 220 400 200 380 175 385 160 360 175 340 155 315 170 290 150 265 165 240 145 235 Z"
          stroke="#D4AF37"
          strokeWidth="1"
        />
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={"lat" + i}
            x1="0"
            x2="1000"
            y1={i * 60 + 20}
            y2={i * 60 + 20}
            stroke="#D4AF37"
            strokeOpacity="0.08"
          />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line
            key={"lon" + i}
            y1="0"
            y2="500"
            x1={i * 70 + 10}
            x2={i * 70 + 10}
            stroke="#D4AF37"
            strokeOpacity="0.08"
          />
        ))}
      </svg>

      {studios.map((s) => (
        <button
          key={s.id}
          data-cursor-hover
          onMouseEnter={() => setActive(s.id)}
          onMouseLeave={() => setActive(null)}
          onClick={() => setActive(s.id)}
          className="group absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${s.coords.x}%`, top: `${s.coords.y}%` }}
        >
          <span className="relative flex h-3 w-3">
            <span
              className={`absolute inline-flex h-full w-full rounded-full bg-gold opacity-60 ${
                active === s.id ? "animate-ping" : ""
              }`}
            />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-gold" />
          </span>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: active === s.id ? 1 : 0,
              y: active === s.id ? 0 : 8,
            }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute left-1/2 top-5 z-10 w-max -translate-x-1/2 rounded-sm border border-gold/30 bg-obsidian/95 px-4 py-2 text-left backdrop-blur-sm"
          >
            <p className="font-serif text-sm text-ivory">{s.name}</p>
            <p className="text-[0.65rem] uppercase tracking-[0.15em] text-smoke">
              Est. {s.established}
            </p>
          </motion.div>
        </button>
      ))}
    </div>
  );
}
