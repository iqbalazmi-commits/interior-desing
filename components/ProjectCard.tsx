"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/lib/data";

const ProjectCard = forwardRef<
  HTMLButtonElement,
  { project: Project; onOpen: (p: Project) => void }
>(function ProjectCard({ project, onOpen }, ref) {
  const [hover, setHover] = useState(false);

  return (
    <motion.button
      ref={ref}
      data-cursor-hover
      onClick={() => onOpen(project)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative block w-full overflow-hidden text-left ${
        project.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
      }`}
    >
      <motion.div
        animate={{ scale: hover ? 1.08 : 1, filter: hover ? "brightness(0.55)" : "brightness(0.9)" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent" />

      <motion.div
        initial={false}
        animate={{ opacity: hover ? 1 : 0, scaleY: hover ? 1 : 0 }}
        style={{ originY: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="eyebrow mb-2">{project.category}</p>
        <h3 className="font-serif text-xl md:text-2xl text-ivory">
          {project.title}
        </h3>
        <motion.p
          initial={false}
          animate={{ opacity: hover ? 1 : 0, height: hover ? "auto" : 0 }}
          className="mt-1 text-xs uppercase tracking-[0.15em] text-smoke overflow-hidden"
        >
          {project.location} — {project.year}
        </motion.p>
      </div>

      <span className="absolute right-5 top-5 h-px w-8 bg-gold/60" />
    </motion.button>
  );
});

export default ProjectCard;
