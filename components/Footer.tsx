import Link from "next/link";
import { Instagram, Linkedin, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-obsidian pt-20 pb-10">
      <div className="container-lux">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-14 mb-16">
          <div className="lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/logo.jpg"
              alt="SpaceDesigning Limited"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-smoke">
              An international interior and spatial design studio, curating
              bespoke luxury environments across India, the United Kingdom,
              and the Middle East since 2015. In the UK we work in London
              and major cities including Manchester, Birmingham, Leeds,
              Liverpool, Bristol, Edinburgh, Glasgow and Cardiff.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <a
                href={contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ivory/70 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <Instagram size={16} />
              </a>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ivory/70 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <WhatsAppIcon size={16} />
              </a>
              <a
                href={contact.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ivory/70 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={contact.emailHref}
                data-cursor-hover
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ivory/70 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="space-y-3 text-sm">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Projects", "/portfolio"],
                ["Services", "/services"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    data-cursor-hover
                    className="text-ivory/60 hover:text-gold transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">London Services</p>
            <ul className="space-y-3 text-sm">
              {[["Interior Designer London","/interior-designer-london"],["Residential Design","/services/residential-interior-design-london"],["Commercial Design","/services/commercial-interior-design-london"],["Turnkey Design & Build","/services/turnkey-design-build-london"],["Bespoke Joinery","/services/bespoke-furniture-joinery-london"]].map(([label,href])=>(<li key={href}><Link href={href} className="text-ivory/60 hover:text-gold transition-colors duration-300">{label}</Link></li>))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Studios</p>
            <ul className="space-y-4 text-sm text-ivory/60">
              <li>
                <span className="text-ivory/85">Mumbai</span> — Est. 2015
              </li>
              <li>
                <span className="text-ivory/85">London</span> — Est. 2024
              </li>
              <li>
                <span className="text-ivory/85">Middle East</span> — Est. 2024
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Get in Touch</p>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={contact.emailHref}
                  data-cursor-hover
                  className="text-ivory/60 hover:text-gold transition-colors duration-300 break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="text-ivory/60 hover:text-gold transition-colors duration-300"
                >
                  {contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="text-ivory/60 hover:text-gold transition-colors duration-300"
                >
                  {contact.instagram}
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="text-ivory/60 hover:text-gold transition-colors duration-300"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-smoke tracking-wide">
          <span>&copy; {new Date().getFullYear()} SpaceDesigning Limited. All rights reserved.</span>
          <span className="uppercase tracking-[0.25em]">Mumbai · London · Middle East</span>
        </div>
      </div>
    </footer>
  );
}
