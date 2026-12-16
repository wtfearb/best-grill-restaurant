import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildOrderWhatsAppUrl } from "@/lib/business";

export function SiteFooter() {
  const whatsappUrl = buildOrderWhatsAppUrl();

  return (
    <footer className="border-t border-zinc-800 bg-[#18181B] text-white pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#FEF3C7]">
              {BUSINESS_INFO.shortArea}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 tabular-nums">
              {BUSINESS_INFO.hours}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
              Location
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-zinc-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#FEF3C7] underline-offset-4 hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
              Direct Orders &amp; Table Reservations
            </p>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-bold text-white tabular-nums hover:text-[#FEF3C7]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FEF3C7]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
                <span>WhatsApp Direct Order &amp; Table Booking</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-zinc-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {BUSINESS_INFO.name} — {BUSINESS_INFO.cityCountry}
          </p>
          <p className="tabular-nums">
            Rated {BUSINESS_INFO.rating} ★ across {BUSINESS_INFO.reviewCount} Google Reviews
          </p>
        </div>
      </div>
    </footer>
  );
}
