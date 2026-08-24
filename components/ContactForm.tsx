"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const projectTypes = ["Residential", "Commercial", "Government", "Bespoke Spaces", "Corporate"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [projectType, setProjectType] = useState(projectTypes[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center border border-gold/30 bg-charcoal/40 px-8 py-20 text-center"
      >
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
          <Check size={22} />
        </div>
        <h3 className="font-serif text-2xl text-ivory">
          Consultation Request Received
        </h3>
        <p className="mt-3 max-w-sm text-sm text-smoke">
          Thank you for reaching out to SpaceDesigning Limited. Our studio team
          will be in touch within 2 business days to arrange your private
          consultation.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FloatField label="Full Name" name="name" type="text" required />
        <FloatField label="Email Address" name="email" type="email" required />
        <FloatField label="Phone Number" name="phone" type="tel" />
        <div>
          <label className="eyebrow mb-3 block">Project Type</label>
          <div className="flex flex-wrap gap-2">
            {projectTypes.map((type) => (
              <button
                type="button"
                key={type}
                data-cursor-hover
                onClick={() => setProjectType(type)}
                className={`border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                  projectType === type
                    ? "border-gold bg-gold text-obsidian"
                    : "border-white/15 text-ivory/60 hover:border-gold/50 hover:text-gold"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative">
        <label className="eyebrow mb-3 block">Tell us about your space</label>
        <textarea
          name="message"
          rows={4}
          placeholder="Location, timeline, and vision for the project..."
          className="w-full resize-none border-b border-white/15 bg-transparent py-3 text-ivory placeholder:text-smoke/60 focus:border-gold focus:outline-none transition-colors duration-300"
        />
      </div>

      <motion.button
        type="submit"
        data-cursor-hover
        whileHover={{ letterSpacing: "0.3em" }}
        transition={{ duration: 0.3 }}
        className="group inline-flex items-center gap-3 border border-gold px-9 py-4 text-xs uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-obsidian transition-colors duration-400"
      >
        Request Consultation
        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </motion.button>
    </form>
  );
}

function FloatField({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="eyebrow mb-3 block">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full border-b border-white/15 bg-transparent py-3 text-ivory placeholder:text-smoke/60 focus:border-gold focus:outline-none transition-colors duration-300"
      />
    </div>
  );
}
