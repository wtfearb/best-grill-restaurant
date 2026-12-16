import { Clock, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildOrderWhatsAppUrl } from "@/lib/business";

const NAV_LINKS = [
  { label: "Signature Menu", href: "#menu" },
  { label: "Ambience & Reviews", href: "#ambience-reviews" },
  { label: "Location", href: "#location" },
] as const;

export function SiteHeader() {
  const whatsappUrl = buildOrderWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E7E0D6] bg-[#FFFDFB]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FEF3C7] shadow-sm"
          >
            {/* Subtle inline SVG charcoal-grill flame emblem */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3c2 2.8 4 4.7 4 7.5a4 4 0 1 1-8 0c0-1.4.6-2.7 1.5-3.8.2 1.2.9 2 1.8 2.3-.3-2.1.2-4.1.7-6Z"
              />
              <path strokeLinecap="round" d="M5 18h14" />
              <path strokeLinecap="round" d="M7 21h10" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate font-display text-sm font-bold tracking-tight text-[#18181B] sm:text-base">
                {BUSINESS_INFO.name}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#92400E] tabular-nums">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {BUSINESS_INFO.hoursBadge}
              </span>
            </div>
            <p className="truncate text-xs font-medium text-[#52525B]">
              {BUSINESS_INFO.shortArea}
            </p>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#3F3F46] transition-colors hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6CFC5] bg-[#F7F4F0] px-3.5 py-2 text-xs font-semibold text-[#18181B] tabular-nums transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Order / Book on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
