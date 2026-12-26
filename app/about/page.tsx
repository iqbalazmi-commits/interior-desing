import type { Metadata } from "next";
export const metadata: Metadata = { title: "Interior Design Studio London & Mumbai | About SpaceDesigning", description: "Meet SpaceDesigning, a luxury interior design studio in London and Mumbai creating bespoke residential and commercial spaces since 2015.", alternates: { canonical: "https://www.spacedesigning.co.uk/about" } };
import Reveal from "@/components/Reveal";
import StatsCounter from "@/components/StatsCounter";

const timeline = [
  {
    year: "2015",
    title: "Founded in Mumbai",
    description:
      "SpaceDesigning Limited opens its founding studio in Cuffe Parade, Mumbai — establishing a design philosophy rooted in material honesty and architectural discipline.",
  },
  {
    year: "2019",
    title: "Bespoke Joinery Workshop",
    description:
      "An in-house joinery practice is built to give every project full control over custom cabinetry, panelling, and furniture fabrication.",
  },
  {
    year: "2023",
    title: "25+ Projects Milestone",
    description:
      "The studio crosses 25 completed luxury residential, commercial, and bespoke projects across India.",
  },
  {
    year: "2024",
    title: "London Studio Opens",
    description:
      "A second studio opens on Adler Street, London — extending the practice into the European market with the same design language.",
  },
  {
    year: "2024",
    title: "Middle East Presence",
    description:
      "SpaceDesigning Limited establishes a regional presence across the Middle East, offering private consultations for high-value spatial projects.",
  },
];

const values = [
  {
    title: "Material Honesty",
    description:
      "Marble, wood, and brushed brass are chosen for what they are, not disguised as something else — texture and grain remain visible, tactile, true.",
  },
  {
    title: "Spatial Discipline",
    description:
      "Every layout begins with how a space will be lived in, not how it will be photographed. Function precedes flourish.",
  },
  {
    title: "Global Craft, Local Nuance",
    description:
      "A shared design language adapts to the climate, culture, and craftsmanship available in each region we operate in.",
  },
];

export default function About() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-end bg-obsidian pt-40 pb-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/projects/project-05.jpg"
          alt="SpaceDesigning Limited studio interior"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/20" />
        <div className="container-lux relative z-10">
          <Reveal>
            <p className="eyebrow mb-6">Our Story</p>
            <h1 className="max-w-3xl font-serif text-5xl md:text-7xl leading-[1.02] text-ivory">
              A Decade of <span className="gold-text-gradient italic">Considered</span> Design
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-obsidian py-24 md:py-32">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">The Studio</p>
            <h2 className="font-serif text-3xl md:text-4xl text-ivory">
              Founded on the belief that luxury is precision, not excess
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <p className="text-base leading-relaxed text-smoke mb-6">
              SpaceDesigning Limited was founded in Mumbai in 2015 as an interior
              and spatial design studio built around a simple conviction:
              that a space should feel inevitable, considered down to the
              last reveal line and hinge. What began as a small residential
              practice grew into a full-service studio offering spatial
              planning, turnkey interior design, bespoke joinery, and
              corporate architecture.
            </p>
            <p className="text-base leading-relaxed text-smoke">
              In 2024, the studio expanded internationally — opening a second
              home on Adler Street in London, and establishing a regional
              presence across the Middle East. Today, SpaceDesigning Limited
              operates across three continents while maintaining the same
              hands-on, atelier approach to every commission, regardless of
              scale or geography.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-graphite py-24 md:py-32">
        <div className="container-lux">
          <Reveal className="mb-16">
            <p className="eyebrow mb-4">Journey</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory">
              From Mumbai to the World
            </h2>
          </Reveal>

          <div className="relative">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10 md:left-1/2" />
            <div className="space-y-16">
              {timeline.map((item, i) => (
                <Reveal key={item.year + item.title} delay={i * 0.05}>
                  <div
                    className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-0 ${
                      i % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-gold bg-obsidian md:left-1/2 md:-translate-x-1/2" />
                    <div
                      className={`w-full pl-8 md:w-1/2 md:pl-0 ${
                        i % 2 === 1 ? "md:pl-16" : "md:pr-16 md:text-right"
                      }`}
                    >
                      <span className="font-serif text-3xl text-gold">
                        {item.year}
                      </span>
                      <h3 className="mt-2 font-serif text-xl text-ivory">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-smoke">
                        {item.description}
                      </p>
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-24 md:py-32">
        <div className="container-lux">
          <Reveal className="mb-16 max-w-2xl">
            <p className="eyebrow mb-4">Our Values</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory">
              What Guides Every Commission
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <span className="font-serif text-4xl gold-text-gradient">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-2xl text-ivory">
                  {v.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-smoke">
                  {v.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite py-24 md:py-32">
        <div className="container-lux">
          <Reveal>
            <StatsCounter />
          </Reveal>
        </div>
      </section>
    </>
  );
}
