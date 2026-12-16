import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildOrderWhatsAppUrl } from "@/lib/business";

export function MobileStickyBar() {
  const whatsappUrl = buildOrderWhatsAppUrl();

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E5DDD2] bg-[#FFFDFB]/95 p-3 shadow-[0_-4px_20px_rgba(24,24,27,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC5] bg-[#F7F4F0] px-3 py-3 text-xs font-bold text-[#18181B] tabular-nums transition-colors hover:border-[#B91C1C]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
          <span className="truncate">Call {BUSINESS_INFO.phoneDisplay}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-[#B91C1C] px-3 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#991B1B]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Order / Book</span>
        </a>
      </div>
    </div>
  );
}
