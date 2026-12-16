import {
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Star,
  Users,
  Utensils,
} from "lucide-react";
import {
  BUSINESS_INFO,
  DINING_FEATURES,
  REVIEW_HIGHLIGHTS,
  buildReservationWhatsAppUrl,
} from "@/lib/business";

export function AmbienceProofSection() {
  const familyReserveUrl = buildReservationWhatsAppUrl(undefined, "Family");
  const ambienceFeature = DINING_FEATURES.find((f) => f.id === "ambience");
  const guestsFeature = DINING_FEATURES.find(
    (f) => f.id === "reservations-guests"
  );
  const serviceFeature = DINING_FEATURES.find((f) => f.id === "service-modes");

  return (
    <section
      id="ambience-reviews"
      aria-labelledby="ambience-heading"
      className="border-y border-[#E7E0D6] bg-[#F7F4F0] py-14 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#92400E] tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#B45309] text-[#B45309]" aria-hidden="true" />
            {BUSINESS_INFO.rating} ★ · {BUSINESS_INFO.reviewCount} Verified Google Reviews
          </span>

          <h2
            id="ambience-heading"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-[#18181B] sm:text-4xl"
          >
            Spacious, Clean Family Ambience &amp; Attentive Table Service
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#3F3F46]">
            {BUSINESS_INFO.reviewProof}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ambienceFeature && (
              <div className="rounded-2xl border border-[#E5DDD2] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#92400E]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{ambienceFeature.label}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#18181B]">
                  {ambienceFeature.value}
                </p>
              </div>
            )}

            {guestsFeature && (
              <div className="rounded-2xl border border-[#E5DDD2] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#92400E]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>{guestsFeature.label}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#18181B]">
                  {guestsFeature.value}
                </p>
              </div>
            )}

            {serviceFeature && (
              <div className="rounded-2xl border border-[#E5DDD2] bg-white p-4 sm:col-span-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#92400E]">
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                  <span>{serviceFeature.label}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#18181B]">
                  {serviceFeature.value}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={familyReserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Reserve Family Table on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6CFC5] bg-white px-6 py-3.5 text-sm font-bold text-[#18181B] tabular-nums transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <MessageCircle className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181B] p-6 text-white shadow-lg sm:p-8">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 text-[#FDE68A]/[0.08]"
              viewBox="0 0 120 120"
              fill="none"
            >
              <circle cx="60" cy="60" r="48" stroke="currentColor" strokeWidth="2" />
              <line x1="20" y1="45" x2="100" y2="45" stroke="currentColor" strokeWidth="1.5" />
              <line x1="15" y1="60" x2="105" y2="60" stroke="currentColor" strokeWidth="1.5" />
              <line x1="20" y1="75" x2="100" y2="75" stroke="currentColor" strokeWidth="1.5" />
            </svg>

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#FEF3C7] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#FDE68A] text-[#FDE68A]" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.rating} ★ · {BUSINESS_INFO.reviewCount} Google Reviews
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Verified Guest Highlights
              </h3>

              <ul className="mt-5 space-y-3">
                {REVIEW_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm font-medium text-zinc-100"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FDE68A]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/15 pt-4 text-xs text-zinc-300 tabular-nums">
                {BUSINESS_INFO.hours}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
