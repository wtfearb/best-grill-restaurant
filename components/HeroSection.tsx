import { Clock, MessageCircle, Phone, Star } from "lucide-react";
import { BUSINESS_INFO, buildOrderWhatsAppUrl } from "@/lib/business";
import { WhatsAppOrderOrReserve } from "@/components/WhatsAppOrderOrReserve";

export function HeroSection() {
  const directWhatsappUrl = buildOrderWhatsAppUrl();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#E7E0D6] bg-[#F7F4F0] py-10 sm:py-16"
    >
      {/* Subtle inline SVG charcoal-grill grate & ember geometric accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 text-[#18181B]/[0.04]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1.5" />
        <line x1="30" y1="70" x2="170" y2="70" stroke="currentColor" strokeWidth="1.5" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1.5" />
        <line x1="30" y1="130" x2="170" y2="130" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="46" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="5 5" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#B45309] text-[#B45309]" aria-hidden="true" />
              {BUSINESS_INFO.rating} ★ · {BUSINESS_INFO.reviewCount} Verified Google Reviews
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD2] bg-white px-3 py-1 text-xs font-bold text-[#18181B] tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
              Open Daily {BUSINESS_INFO.hoursTiming}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#18181B] sm:text-4xl lg:text-[2.75rem]"
          >
            Charcoal Grill, Biryani &amp; Late-Night Dining in Al Nakhil, Ajman
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3F3F46] sm:text-lg">
            At <strong className="font-semibold text-[#18181B]">{BUSINESS_INFO.name}</strong> in {BUSINESS_INFO.cityCountry}, enjoy Charcoal &amp; Mix Grill served with individual hummus &amp; soup, House Special Biryani, Chili Paratha, and crispy Broasted Chicken—packed cleanly for delivery or ordered directly on WhatsApp without third-party app markups.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-6 py-3.5 text-sm font-bold text-white shadow-sm tabular-nums transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#18181B] bg-white px-6 py-3.5 text-sm font-bold text-[#18181B] transition-colors hover:bg-[#18181B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </a>
          </div>

          <p className="mt-4 text-xs font-medium text-[#52525B] tabular-nums">
            {BUSINESS_INFO.hours}
          </p>
        </div>

        <div className="lg:col-span-5">
          <WhatsAppOrderOrReserve />
        </div>
      </div>
    </section>
  );
}
