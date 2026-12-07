import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { OrderProvider } from "@/components/order/order-provider";
import { googleListing } from "@/data/google-reviews";
import { restaurant } from "@/data/restaurant";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Biryani Master | Johar Town Lahore — Biryani, BBQ & Desi Food";
const siteDescription =
  "Biryani Master on L Block Road, Johar Town, Lahore. Chicken & beef biryani, pulao, BBQ, paratha rolls, and Pakistani favourites. Call 0300 8923928 to order.";

export const metadata: Metadata = {
  metadataBase: new URL("https://biryanimaster.pk"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Biryani Master Johar Town",
    "Biryani in Johar Town Lahore",
    "Pakistani food Johar Town",
    "Chicken Biryani Lahore",
    "BBQ Johar Town Lahore",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "/images/hero-biryani.jpg",
        width: 2400,
        height: 1600,
        alt: "Aromatic biryani — Biryani Master Johar Town",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/hero-biryani.jpg"],
  },
};

function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.tagline,
    telephone: restaurant.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.line,
      addressLocality: restaurant.address.city,
      addressCountry: "PK",
    },
    servesCuisine: ["Pakistani", "Biryani", "BBQ"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
      },
    ],
    image: "https://biryanimaster.pk/wp-content/uploads/2025/12/cropped-logo.png",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleListing.rating,
      bestRating: 5,
      ratingCount: 2600,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <RestaurantJsonLd />
        <OrderProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </OrderProvider>
      </body>
    </html>
  );
}