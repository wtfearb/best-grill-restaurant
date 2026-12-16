import { BUSINESS_INFO, MENU_CATEGORIES } from "@/lib/business";
import { TopPreviewBanner } from "@/components/TopPreviewBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { MenuShowcase } from "@/components/MenuShowcase";
import { AmbienceProofSection } from "@/components/AmbienceProofSection";
import { LocationHoursSection } from "@/components/LocationHoursSection";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export default function HomePage() {
  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS_INFO.name,
    description: `${BUSINESS_INFO.name} in ${BUSINESS_INFO.cityCountry}. ${BUSINESS_INFO.reviewProof}`,
    telephone: BUSINESS_INFO.phoneDisplay,
    hasMap: BUSINESS_INFO.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address,
      addressLocality: "Al Nakhil, Al Rumailah 1, Ajman",
      addressRegion: "Ajman",
      addressCountry: "AE",
    },
    openingHoursSpecification: DAYS_OF_WEEK.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: "09:00",
      closes: "04:00",
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating,
      reviewCount: BUSINESS_INFO.reviewCount,
      bestRating: 5,
    },
    acceptsReservations: true,
    paymentAccepted: "Credit Card, Debit Card, NFC Mobile Payments",
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: MENU_CATEGORIES.map((category) => ({
        "@type": "MenuSection",
        name: category.title,
        hasMenuItem: category.items.map((item) => ({
          "@type": "MenuItem",
          name: item,
        })),
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <TopPreviewBanner />
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <MenuShowcase />
        <AmbienceProofSection />
        <LocationHoursSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
