"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { projects, type Project } from "@/lib/data";

const filters = ["All", "Residential", "Commercial", "Bespoke Spaces"] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const goRelative = (dir: 1 | -1) => {
    if (!active) return;
    const idx = filtered.findIndex((p) => p.id === active.id);
    const next = filtered[(idx + dir + filtered.length) % filtered.length];
    setActive(next);
  };

  return (
    <>
      <section className="relative bg-obsidian pt-40 pb-16">
        <div className="container-lux">
          <Reveal>
            <p className="eyebrow mb-6">Portfolio</p>
            <h1 className="max-w-3xl font-serif text-5xl md:text-7xl leading-[1.02] text-ivory">
              Spaces We&rsquo;ve <span className="gold-text-gradient italic">Composed</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="mt-14 flex flex-wrap gap-3">
            {filters.map((f) => (
              <button
                key={f}
                data-cursor-hover
                onClick={() => setFilter(f)}
                className={`border px-6 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                  filter === f
                    ? "border-gold bg-gold text-obsidian"
                    : "border-white/15 text-ivory/60 hover:border-gold/50 hover:text-gold"
                }`}
              >
                {f}
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-obsidian pb-28">
        <div className="container-lux">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={setActive} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="bg-graphite py-24 md:py-32">
        <div className="container-lux">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow mb-4">Process in Motion</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory">
              From Concept to Composition
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-smoke">
              Drag the divider to see the transformation from initial
              structure to fully realised, styled interior.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <BeforeAfterSlider
              before="/images/projects/project-06.jpg"
              after="/images/projects/project-08.jpg"
            />
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/96 backdrop-blur-md p-4 md:p-10"
            onClick={() => setActive(null)}
          >
            <button
              data-cursor-hover
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 text-ivory/70 hover:text-gold transition-colors"
              aria-label="Close"
            >
              <X size={28} />
            </button>

            <button
              data-cursor-hover
              onClick={(e) => {
                e.stopPropagation();
                goRelative(-1);
              }}
              className="absolute left-4 md:left-8 text-ivory/60 hover:text-gold transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              data-cursor-hover
              onClick={(e) => {
                e.stopPropagation();
                goRelative(1);
              }}
              className="absolute right-4 md:right-8 text-ivory/60 hover:text-gold transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-4xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.image}
                alt={active.title}
                className="max-h-[70vh] w-auto mx-auto object-contain"
              />
              <div className="mt-6 text-center">
                <p className="eyebrow mb-2">
                  {active.category} — {active.location}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-ivory">
                  {active.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
