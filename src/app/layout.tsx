import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import EmergencyBanner from "@/components/layout/EmergencyBanner";
import { company, siteConfig } from "@/data/company";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${company.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "plumber Dallas",
    "plumbing services Dallas TX",
    "emergency plumber Dallas",
    "drain cleaning Dallas",
    "water heater installation Dallas",
    "leak detection Dallas",
    "pipe repair Dallas",
    "BlueFlow Plumbing",
    "plumber near me",
    "24/7 plumber Dallas",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: company.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "BlueFlow Plumbing - Trusted Plumber in Dallas, TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["https://images.unsplash.com/photo-1676210134188-4c05dd172f89?w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: company.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address,
    addressLocality: company.city,
    addressRegion: company.state,
    postalCode: company.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "32.7767",
    longitude: "-96.7970",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
    bestRating: "5",
  },
  priceRange: "$$",
  image: "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?w=1200&q=80",
  areaServed: company.serviceAreas.map((area) => ({
    "@type": "City",
    name: area,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Plumbing Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drain Cleaning" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Water Heater Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leak Detection" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pipe Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Emergency Plumbing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Toilet Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen Plumbing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Plumbing" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <EmergencyBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
