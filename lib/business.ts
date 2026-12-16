export interface BusinessInfo {
  readonly name: string;
  readonly shortArea: string;
  readonly cityCountry: string;
  readonly address: string;
  readonly hours: string;
  readonly hoursBadge: string;
  readonly hoursTiming: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly whatsappBase: string;
  readonly rating: number;
  readonly reviewCount: number;
  readonly reviewProof: string;
  readonly mapsUrl: string;
}

export type MenuIconKey =
  | "flame"
  | "drumstick"
  | "sandwich"
  | "utensils"
  | "coffee";

export interface MenuCategory {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly icon: MenuIconKey;
  readonly items: readonly string[];
}

export type DiningFeatureIconKey =
  | "utensils"
  | "calendar"
  | "sparkles"
  | "car"
  | "creditCard";

export interface DiningFeature {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly icon: DiningFeatureIconKey;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: "Best Grill Restaurant",
  shortArea: "Al Nakhil · Ajman",
  cityCountry: "Al Nakhil, Al Rumailah 1, Ajman, United Arab Emirates",
  address: "Al Nakhil - Al Rumailah 1 - Ajman - United Arab Emirates",
  hours: "Mon–Sun: 9:00 AM – 4:00 AM (Open Late Daily until 4:00 AM)",
  hoursBadge: "Open Until 4:00 AM",
  hoursTiming: "9:00 AM – 4:00 AM",
  phoneDisplay: "+971 50 841 2135",
  phoneHref: "tel:+971508412135",
  whatsappBase: "https://wa.me/971508412135",
  rating: 4.2,
  reviewCount: 433,
  reviewProof:
    "Google reviewers consistently praise the spacious, clean family ambience, standout Biryani, Charcoal & Mix Grill (served with individual hummus & soup), Chicken Tikka, Chili Paratha, Broasted Chicken, reasonable prices, good delivery packing, and attentive staff.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Best+Grill+Restaurant+Al+Nakhil+Al+Rumailah+1+Ajman+United+Arab+Emirates",
} as const;

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: "charcoal-mix-grill",
    title: "Charcoal & Mix Grill",
    subtitle: "Charcoal-grilled platters served with individual hummus & soup",
    icon: "flame",
    items: [
      "Mix Grill with Hummus & Soup",
      "Charcoal Grill",
      "Chicken Tikka",
    ],
  },
  {
    id: "signature-biryani-broasted",
    title: "Signature Biryani & Broasted",
    subtitle: "Standout rice dishes & crispy golden broasted chicken",
    icon: "drumstick",
    items: ["House Special Biryani", "Broasted Chicken"],
  },
  {
    id: "late-night-parathas-wraps",
    title: "Late-Night Parathas, Wraps & Sandwiches",
    subtitle: "Fresh off the griddle & packed hot until 4:00 AM",
    icon: "sandwich",
    items: [
      "Chili Paratha",
      "Poratta Sandwich",
      "Wrap Sandwich",
      "Club Sandwich",
    ],
  },
  {
    id: "fresh-burgers-starters-combos",
    title: "Fresh Burgers, Starters & Combos",
    subtitle: "Prepared fresh to order with value combo options",
    icon: "utensils",
    items: ["Fresh Burger", "Burger Sandwich", "Starters", "Value Combos"],
  },
  {
    id: "executive-breakfast-tea-coffee",
    title: "Executive Breakfast, Tea & Coffee",
    subtitle: "Morning plates from 9:00 AM, great tea selection & desserts",
    icon: "coffee",
    items: ["Executive Breakfast", "Great Tea Selection", "Coffee & Desserts"],
  },
] as const;

export const DINING_FEATURES: readonly DiningFeature[] = [
  {
    id: "service-modes",
    label: "Service Modes",
    value:
      "Dine-In (Table Service), Takeaway, Drive-Through, Delivery & No-Contact Delivery, Catering",
    icon: "utensils",
  },
  {
    id: "reservations-guests",
    label: "Reservations & Guests",
    value:
      "Reservations accepted; Good for families, kids, groups & solo dining",
    icon: "calendar",
  },
  {
    id: "ambience",
    label: "Ambience",
    value: "Spacious, clean, casual & cozy ambience",
    icon: "sparkles",
  },
  {
    id: "parking",
    label: "Parking",
    value: "Paid parking lot & paid street parking (usually plenty of parking)",
    icon: "car",
  },
  {
    id: "payments",
    label: "Payments",
    value: "Credit cards, debit cards & NFC mobile payments accepted",
    icon: "creditCard",
  },
] as const;

export const ORDER_TYPES = [
  "Delivery",
  "No-Contact Delivery",
  "Takeaway",
  "Drive-Through",
] as const;

export type OrderType = (typeof ORDER_TYPES)[number];

export const PARTY_SIZES = ["2", "4", "6", "8+ Guests"] as const;

export type PartySize = (typeof PARTY_SIZES)[number];

export const GROUP_TYPES = ["Family", "Group", "Casual / Solo"] as const;

export type GroupType = (typeof GROUP_TYPES)[number];

export const REVIEW_HIGHLIGHTS: readonly string[] = [
  "Spacious, clean family ambience",
  "Standout Biryani & Chicken Tikka",
  "Charcoal & Mix Grill with individual hummus & soup",
  "Chili Paratha & Broasted Chicken",
  "Reasonable prices & good delivery packing",
  "Attentive staff",
] as const;

export function buildOrderWhatsAppUrl(
  orderType?: string,
  category?: string,
  area?: string
): string {
  const parts: string[] = [
    `Hello ${BUSINESS_INFO.name}, I would like to place a direct order.`,
  ];

  if (orderType && orderType.trim().length > 0) {
    parts.push(`Order Type: ${orderType.trim()}`);
  }
  if (category && category.trim().length > 0) {
    parts.push(`Menu Category: ${category.trim()}`);
  }
  if (area && area.trim().length > 0) {
    parts.push(`Ajman Area / Landmark: ${area.trim()}`);
  }

  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
    parts.join("\n")
  )}`;
}

export function buildReservationWhatsAppUrl(
  guests?: string,
  groupType?: string,
  notes?: string
): string {
  const parts: string[] = [
    `Hello ${BUSINESS_INFO.name}, I would like to reserve a table.`,
  ];

  if (guests && guests.trim().length > 0) {
    parts.push(`Party Size: ${guests.trim()}`);
  }
  if (groupType && groupType.trim().length > 0) {
    parts.push(`Dining Type: ${groupType.trim()}`);
  }
  if (notes && notes.trim().length > 0) {
    parts.push(`Preferred Time / Notes: ${notes.trim()}`);
  }

  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
    parts.join("\n")
  )}`;
}
