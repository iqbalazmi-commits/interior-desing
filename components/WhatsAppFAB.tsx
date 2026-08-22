"use client";

import { motion } from "framer-motion";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { contact } from "@/lib/data";

export default function WhatsAppFAB() {
  return (
    <motion.a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      whileHover={{ scale: 1.06 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full gold-gradient text-obsidian shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
    >
      <WhatsAppIcon size={24} />
    </motion.a>
  );
}
