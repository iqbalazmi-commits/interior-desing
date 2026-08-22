"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Studios" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-obsidian/85 backdrop-blur-md border-b border-white/[0.06] py-4"
            : "bg-transparent py-7"
        }`}
      >
        <div className="container-lux flex items-center justify-between">
          <Link href="/" data-cursor-hover className="group flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/logo.jpg"
              alt="SpaceDesigning Limited"
              className="h-9 md:h-11 w-auto object-contain"
            />
            <span className="hidden sm:block eyebrow text-[0.6rem] tracking-[0.3em] leading-tight">
              SpaceDesigning
              <br />
              Limited
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {links.slice(0, 5).map((l) => (
              <Link
                key={l.label}
                href={l.href}
                data-cursor-hover
                className={`text-[0.72rem] tracking-[0.22em] uppercase transition-colors duration-300 ${
                  pathname === l.href
                    ? "text-gold"
                    : "text-ivory/70 hover:text-gold"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            data-cursor-hover
            className="hidden lg:inline-flex items-center border border-gold/50 px-6 py-2.5 text-[0.68rem] tracking-[0.22em] uppercase text-gold hover:bg-gold hover:text-obsidian transition-all duration-400"
          >
            Book a Consultation
          </Link>

          <button
            data-cursor-hover
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-ivory"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-obsidian flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.label + i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={l.href}
                  className="font-serif text-3xl text-ivory hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
