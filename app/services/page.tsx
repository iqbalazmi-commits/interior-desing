import type { Metadata } from "next";
export const metadata: Metadata = { title: "Interior Design Services in London | SpaceDesigning", description: "Residential, commercial, turnkey and bespoke furniture interior design services in London by SpaceDesigning. Book a consultation.", alternates: { canonical: "https://www.spacedesigning.co.uk/services" } };
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { services, processSteps } from "@/lib/data";

export default function Services() {
  return (
    <>
      <section className="relative bg-obsidian pt-40 pb-24">
        <div className="container-lux">
          <Reveal>
            <p className="eyebrow mb-6">Services</p>
            <h1 className="max-w-3xl font-serif text-5xl md:text-7xl leading-[1.02] text-ivory">
              Full-Service <span className="gold-text-gradient italic">Design</span>, Start to Finish
            </h1>
            <p className="mt-8 max-w-xl text-sm md:text-base leading-relaxed text-smoke">
              From first spatial sketch to the final styled detail, MI Space
              Designing manages every stage of a project in-house — across
              residential, commercial, and bespoke spaces.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-obsidian pb-28">
        <div className="container-lux grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.06] border border-white/[0.06]">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="group relative h-full bg-obsidian p-10 md:p-14 transition-colors duration-500 hover:bg-charcoal/60">
                <span className="font-serif text-sm text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-serif text-2xl md:text-3xl text-ivory">
                  {s.title}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-smoke max-w-md">
                  {s.description}
                </p>
                <span className="mt-8 block h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-20" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-obsidian pb-28"><div className="container-lux"><Reveal><p className="eyebrow mb-4">London Services</p><h2 className="font-serif text-4xl md:text-5xl text-ivory mb-10">Explore Interior Design in London</h2><div className="flex flex-wrap gap-4">
        {[["Interior Designer in London","/interior-designer-london"],["Residential Interior Design","/services/residential-interior-design-london"],["Commercial Interior Design","/services/commercial-interior-design-london"],["Turnkey Design & Build","/services/turnkey-design-build-london"],["Bespoke Furniture & Joinery","/services/bespoke-furniture-joinery-london"]].map(([label,href])=>(<Link key={href} href={href} className="border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold">{label}</Link>))}
      </div></Reveal></div></section>

      <section className="bg-graphite py-28 md:py-36">
        <div className="container-lux">
          <Reveal className="mb-20 max-w-2xl">
            <p className="eyebrow mb-4">Our Process</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory">
              Five Stages, One Studio
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-6">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <div className="relative">
                  <span className="font-serif text-5xl gold-text-gradient">
                    {step.step}
                  </span>
                  <h3 className="mt-5 font-serif text-lg text-ivory">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-smoke">
                    {step.description}
                  </p>
                  {i < processSteps.length - 1 && (
                    <span className="hidden md:block absolute top-6 -right-3 h-px w-6 bg-gold/30" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-24 md:py-32">
        <div className="container-lux text-center">
          <Reveal>
            <p className="eyebrow mb-6">Ready to Begin?</p>
            <h2 className="font-serif text-4xl md:text-6xl text-ivory mb-10 max-w-3xl mx-auto">
              Every Great Space Starts With a Conversation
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
