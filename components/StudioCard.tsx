import { MapPin, Phone, CalendarDays } from "lucide-react";
import CitySkyline from "@/components/CitySkyline";

export default function StudioCard({
  name,
  established,
  address,
  phone,
  phoneHref,
  city,
}: {
  name: string;
  established: string;
  address: string;
  phone?: string;
  phoneHref?: string;
  city: "mumbai" | "london" | "middle-east";
}) {
  return (
    <div className="group relative overflow-hidden border border-white/[0.07] bg-charcoal/40 transition-colors duration-500 hover:border-gold/40">
      <div className="relative h-56 w-full overflow-hidden transition-transform duration-[1.4s] ease-luxe group-hover:scale-105">
        <CitySkyline city={city} />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
      </div>
      <div className="p-8">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl text-ivory">{name}</h3>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold/80">
          <CalendarDays size={13} />
          <span>Established {established}</span>
        </div>
        <div className="mt-6 flex items-start gap-3 text-sm text-smoke">
          <MapPin size={16} className="mt-0.5 shrink-0 text-gold/70" />
          <p className="leading-relaxed">{address}</p>
        </div>
        {phone && (
          <a
            href={phoneHref}
            data-cursor-hover
            className="mt-4 flex items-center gap-3 text-sm text-ivory/80 hover:text-gold transition-colors"
          >
            <Phone size={16} className="text-gold/70" />
            {phone}
          </a>
        )}
      </div>
    </div>
  );
}
