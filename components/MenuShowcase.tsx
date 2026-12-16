import {
  Check,
  Coffee,
  Drumstick,
  Flame,
  MessageCircle,
  Sandwich,
  UtensilsCrossed,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  buildOrderWhatsAppUrl,
  type MenuIconKey,
} from "@/lib/business";

function CategoryIcon({ icon }: { icon: MenuIconKey }) {
  switch (icon) {
    case "flame":
      return <Flame className="h-5 w-5" aria-hidden="true" />;
    case "drumstick":
      return <Drumstick className="h-5 w-5" aria-hidden="true" />;
    case "sandwich":
      return <Sandwich className="h-5 w-5" aria-hidden="true" />;
    case "utensils":
      return <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />;
    case "coffee":
      return <Coffee className="h-5 w-5" aria-hidden="true" />;
  }
}

export function MenuShowcase() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#FFFDFB] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#92400E]">
              Signature Menu
            </span>
            <h2
              id="menu-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#18181B] sm:text-4xl"
            >
              Charcoal Grills, Biryani &amp; Late-Night Favorites
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F3F46]">
            Prepared fresh from 9:00 AM until 4:00 AM daily—order any signature category directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MENU_CATEGORIES.map((category, index) => {
            const orderUrl = buildOrderWhatsAppUrl(undefined, category.title);
            const isFeatured = index === 0 || index === 1;

            return (
              <article
                key={category.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-shadow hover:shadow-md ${
                  isFeatured
                    ? "border-[#DFD4C6] bg-[#F7F4F0]"
                    : "border-[#EAE3D8] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FEF3C7]">
                      <CategoryIcon icon={category.icon} />
                    </div>
                    <span className="rounded-full border border-[#E5DDD2] bg-[#FFFDFB] px-2.5 py-0.5 text-[11px] font-semibold text-[#92400E]">
                      Freshly Prepared
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#18181B]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#52525B]">
                    {category.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E7E0D6] pt-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#18181B]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#B91C1C] bg-white px-4 py-2.5 text-xs font-bold text-[#B91C1C] transition-colors hover:bg-[#B91C1C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Order Category on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
