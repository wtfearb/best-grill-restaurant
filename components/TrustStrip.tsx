import { Clock, Sparkles, Star, Truck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TrustStrip() {
  const items = [
    {
      icon: Star,
      title: `${BUSINESS_INFO.rating} ★`,
      subtitle: `${BUSINESS_INFO.reviewCount} Google Reviews`,
      tabular: true,
    },
    {
      icon: Clock,
      title: BUSINESS_INFO.hoursTiming,
      subtitle: "Open Late Daily",
      tabular: true,
    },
    {
      icon: Truck,
      title: "Dine-In & Delivery",
      subtitle: "Drive-Through & Catering",
      tabular: false,
    },
    {
      icon: Sparkles,
      title: "Family Friendly",
      subtitle: "Spacious, Clean Ambience",
      tabular: false,
    },
  ] as const;

  return (
    <section
      aria-label="Restaurant Highlights"
      className="border-b border-[#E7E0D6] bg-[#FFFDFB] py-6"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-2xl border border-[#EAE3D8] bg-[#F7F4F0] p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FEF3C7]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p
                  className={`font-display text-base font-bold text-[#18181B] sm:text-lg ${
                    item.tabular ? "tabular-nums" : ""
                  }`}
                >
                  {item.title}
                </p>
                <p className="text-xs font-medium text-[#3F3F46] sm:text-sm">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
