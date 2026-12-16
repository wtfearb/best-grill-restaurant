import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_INFO } from "@/lib/business";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.name} | Charcoal Grill, Biryani & Late-Night Dining in Ajman`,
  description: `${BUSINESS_INFO.name} in ${BUSINESS_INFO.cityCountry}. ${BUSINESS_INFO.hours}. Rated ${BUSINESS_INFO.rating}★ across ${BUSINESS_INFO.reviewCount} verified Google reviews for Charcoal & Mix Grill with individual hummus & soup, House Special Biryani, Chili Paratha, and Broasted Chicken.`,
  openGraph: {
    title: `${BUSINESS_INFO.name} | Charcoal Grill, Biryani & Late-Night Dining in Ajman`,
    description: `${BUSINESS_INFO.hours}. Dine-in, takeaway, drive-through, delivery & no-contact delivery in Al Nakhil, Al Rumailah 1, Ajman.`,
    type: "website",
    locale: "en_AE",
    siteName: BUSINESS_INFO.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FFFDFB] font-sans text-[#3F3F46] antialiased overflow-x-hidden selection:bg-[#B91C1C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
