import type { Metadata } from "next";
export const metadata: Metadata = { title: "Luxury Interior Designer in London | SpaceDesigning", description: "SpaceDesigning creates bespoke luxury homes and commercial interiors in London. Residential, commercial and turnkey design. Book a consultation.", alternates: { canonical: "https://www.spacedesigning.co.uk" } };
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Hero3D from "@/components/Hero3D";
import Reveal from "@/components/Reveal";
import StatsCounter from "@/components/StatsCounter";
import GlobalMap from "@/components/GlobalMap";
import Magnetic from "@/components/Magnetic";
import { projects } from "@/lib/data";

const reel = [projects[0], projects[4], projects[9], projects[13], projects[1], projects[6]];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-obsidian">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/projects/project-10.jpg"
          alt="SpaceDesigning Limited — signature interior"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.42]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/60" />
        <Hero3D />

        <div className="container-lux relative z-10 pb-24 md:pb-28">
          <p className="eyebrow mb-6 opacity-0 animate-[fadeUp_1s_0.2s_ease-out_forwards]">
            Mumbai · London · Middle East
          </p>
          <h1 className="max-w-4xl font-serif text-[13vw] leading-[0.95] text-ivory sm:text-[9vw] md:text-[6.4vw] lg:text-[5.2vw]">
            Luxury Interior <span className="gold-text-gradient italic">Designers</span>
            <br />
            in London
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold">Curating Global Luxury</p>
          <p className="mt-8 max-w-md text-sm md:text-base leading-relaxed text-smoke">
            Bespoke spatial and interior design for residences, commercial
            environments, and private spaces — crafted across three
            continents.
          </p>
          <div className="mt-11 flex flex-wrap items-center gap-6">
            <Magnetic>
              <Link
                href="/portfolio"
                data-cursor-hover
                className="group inline-flex items-center gap-3 gold-gradient px-9 py-4 text-xs uppercase tracking-[0.22em] text-obsidian"
              >
                Explore Our Work
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link
              href="/about"
              data-cursor-hover
              className="text-xs uppercase tracking-[0.22em] text-ivory/70 hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1"
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-3 text-smoke">
          <span className="text-[0.6rem] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <ArrowDown size={14} className="animate-bounce text-gold" />
        </div>
      </section>

      {/* MANIFESTO STRIP */}
      <section className="relative bg-obsidian py-28 md:py-36">
        <div className="container-lux">
          <Reveal>
            <p className="max-w-4xl font-serif text-2xl md:text-4xl leading-[1.35] text-ivory">
              We believe interiors are not decorated, they are{" "}
              <span className="gold-text-gradient italic">composed</span> —
              material, light, and proportion balanced into spaces that feel
              inevitable, never accidental.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-14">
            <StatsCounter />
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHT REEL */}
      <section className="relative bg-graphite py-28 md:py-36 overflow-hidden">
        <div className="container-lux mb-14 flex items-end justify-between">
          <Reveal>
            <p className="eyebrow mb-4">Selected Work</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory">
              A Curated Highlight Reel
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/portfolio"
              data-cursor-hover
              className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:gap-4 transition-all duration-300"
            >
              View All Projects <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 pl-[clamp(20px,5vw,80px)] pr-[clamp(20px,5vw,80px)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          {reel.map((p, i) => (
            <div
              key={p.id}
              data-cursor-hover
              className="group relative h-[60vh] w-[78vw] shrink-0 snap-start overflow-hidden sm:w-[50vw] lg:w-[32vw]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="eyebrow mb-2">{p.category}</p>
                <h3 className="font-serif text-xl text-ivory">{p.title}</h3>
              </div>
              <span className="absolute right-6 top-6 font-serif text-sm text-gold/70">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="relative bg-obsidian py-28 md:py-36">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="eyebrow mb-4">Global Presence &amp; Impact</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-8">
              Three Continents, <br />
              One Design Language
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-smoke max-w-md mb-10">
              Founded in Mumbai in 2015, SpaceDesigning Limited has since
              established a studio in London and a growing presence across
              the Middle East — delivering the same rigor of craft and
              material honesty in every hub.
            </p>
            <div className="space-y-5 mb-10">
              {[
                ["Mumbai", "2015", "Flagship studio & founding hub"],
                ["London", "2024", "European studio, Adler Street"],
                ["Middle East", "2024", "Regional presence & private consultations"],
              ].map(([city, year, desc]) => (
                <div key={city} className="flex items-center gap-5 border-b border-white/[0.06] pb-5">
                  <span className="font-serif text-xl text-gold w-8">{year}</span>
                  <div>
                    <p className="text-ivory">{city}</p>
                    <p className="text-xs text-smoke">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              data-cursor-hover
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-gold border-b border-gold/40 pb-1 hover:border-gold transition-colors"
            >
              Find Your Nearest Studio <ArrowRight size={14} />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <GlobalMap />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-graphite py-28 md:py-32">
        <div className="container-lux text-center">
          <Reveal>
            <p className="eyebrow mb-6">Begin Your Project</p>
            <h2 className="font-serif text-4xl md:text-6xl text-ivory mb-10 max-w-3xl mx-auto">
              Let&rsquo;s Design Your Next Chapter
            </h2>
            <Magnetic className="inline-block">
              <Link
                href="/contact"
                data-cursor-hover
                className="inline-flex items-center gap-3 gold-gradient px-10 py-5 text-xs uppercase tracking-[0.22em] text-obsidian"
              >
                Book a Private Consultation
                <ArrowRight size={15} />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
