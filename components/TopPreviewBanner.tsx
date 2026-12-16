import { Flame } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TopPreviewBanner() {
  return (
    <div
      role="region"
      aria-label="Preview Notice"
      className="w-full border-b border-zinc-800 bg-[#18181B] text-white"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium tracking-wide sm:text-sm">
        <Flame className="h-3.5 w-3.5 shrink-0 text-[#FDE68A]" aria-hidden="true" />
        <span>
          Preview Concept Built for{" "}
          <strong className="font-semibold text-[#FEF3C7]">
            {BUSINESS_INFO.name}
          </strong>{" "}
          — Live Direct Order &amp; Table Demo
        </span>
      </div>
    </div>
  );
}
