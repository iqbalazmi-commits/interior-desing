import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact Interior Designers in London | SpaceDesigning", description: "Contact SpaceDesigning luxury interior designers in London for residential, commercial and turnkey projects. Book a consultation today.", alternates: { canonical: "https://www.spacedesigning.co.uk/contact" } };
import { Mail, Instagram } from "lucide-react";
import Reveal from "@/components/Reveal";
import GlobalMap from "@/components/GlobalMap";
import StudioCard from "@/components/StudioCard";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { studios, contact } from "@/lib/data";

export default function Contact() {
  return (
    <>
      <section className="relative bg-obsidian pt-40 pb-20">
        <div className="container-lux">
          <Reveal>
            <p className="eyebrow mb-6">Contact &amp; Global Studios</p>
            <h1 className="max-w-3xl font-serif text-5xl md:text-7xl leading-[1.02] text-ivory">
              Let&rsquo;s Talk <span className="gold-text-gradient italic">Space</span>
            </h1>
            <p className="mt-8 max-w-xl text-sm md:text-base leading-relaxed text-smoke">
              Reach out to your nearest studio, or send a consultation
              request directly — our team responds within two business days.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
            <a
              href={contact.emailHref}
              data-cursor-hover
              className="group inline-flex items-center gap-3 border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:border-gold hover:text-gold transition-colors duration-300"
            >
              <Mail size={15} />
              {contact.email}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="group inline-flex items-center gap-3 border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:border-gold hover:text-gold transition-colors duration-300"
            >
              <WhatsAppIcon size={15} />
              WhatsApp {contact.whatsapp}
            </a>
            <a
              href={contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="group inline-flex items-center gap-3 border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:border-gold hover:text-gold transition-colors duration-300"
            >
              <Instagram size={15} />
              {contact.instagram}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-obsidian pb-24">
        <div className="container-lux">
          <Reveal>
            <GlobalMap />
          </Reveal>
        </div>
      </section>

      <section className="bg-obsidian pb-28">
        <div className="container-lux grid grid-cols-1 md:grid-cols-3 gap-8">
          {studios.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <StudioCard
                name={s.name}
                established={s.established}
                address={s.address}
                phone={s.phone}
                phoneHref={s.phoneHref}
                city={s.id as "mumbai" | "london" | "middle-east"}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-graphite py-24 md:py-32">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">Consultation Request</p>
            <h2 className="font-serif text-4xl text-ivory leading-tight">
              Book a Private Consultation
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-smoke">
              Share a few details about your project and the studio closest
              to you will follow up to arrange an in-person or virtual
              consultation.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
