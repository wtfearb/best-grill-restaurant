import {
  Calendar,
  Car,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
} from "lucide-react";
import {
  BUSINESS_INFO,
  DINING_FEATURES,
  buildOrderWhatsAppUrl,
  type DiningFeatureIconKey,
} from "@/lib/business";

function FeatureIcon({ icon }: { icon: DiningFeatureIconKey }) {
  switch (icon) {
    case "utensils":
      return <Utensils className="h-5 w-5" aria-hidden="true" />;
    case "calendar":
      return <Calendar className="h-5 w-5" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "car":
      return <Car className="h-5 w-5" aria-hidden="true" />;
    case "creditCard":
      return <CreditCard className="h-5 w-5" aria-hidden="true" />;
  }
}

export function LocationHoursSection() {
  const whatsappUrl = buildOrderWhatsAppUrl();

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFFDFB] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#92400E]">
            Location, Hours &amp; Dining Details
          </span>
          <h2
            id="location-heading"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-[#18181B] sm:text-4xl"
          >
            Visit {BUSINESS_INFO.name} in {BUSINESS_INFO.shortArea}
          </h2>
          <p className="mt-3 text-base text-[#3F3F46]">
            Open late every night until 4:00 AM with spacious dine-in seating, drive-through, delivery, and ample paid parking nearby.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5DDD2] bg-[#F7F4F0] p-6 sm:p-7 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FEF3C7]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#18181B]">
                    Exact Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F3F46]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FEF3C7]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#18181B]">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#3F3F46] tabular-nums">
                    {BUSINESS_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FEF3C7]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#18181B]">
                    Direct Phone &amp; WhatsApp
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#B91C1C] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC5] bg-white px-4 py-3 text-xs font-bold text-[#18181B] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#18181B] bg-[#18181B] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {DINING_FEATURES.map((feature, index) => (
              <div
                key={feature.id}
                className={`rounded-2xl border border-[#EAE3D8] bg-white p-5 transition-colors hover:border-[#D6CFC5] ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#92400E]">
                    <FeatureIcon icon={feature.icon} />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#18181B]">
                    {feature.label}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                  {feature.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
