import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import TrackingScripts from "@/components/TrackingScripts";
import { siteConfig } from "@/data/site";

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading"
});

const bodyFont = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

export const metadata = {
  metadataBase: new URL("https://ascreativehouse.com"),
  title: {
    default: "A.S. Creative House | Phygital Growth Agency",
    template: "%s | A.S. Creative House"
  },
  description:
    "Turn every tap into a customer with NFC technology, conversion-ready websites, SEO, and creative growth systems for local businesses and startups.",
  keywords: [
    "phygital growth agency",
    "NFC business card agency",
    "digital marketing for local businesses",
    "website development agency",
    "SEO for SMEs"
  ],
  openGraph: {
    title: "A.S. Creative House",
    description:
      "NFC + digital presence + creative studio services designed to generate more leads and revenue.",
    url: "https://ascreativehouse.com",
    siteName: "A.S. Creative House",
    locale: "en_IN",
    type: "website"
  }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "A.S. Creative House",
  image: "https://ascreativehouse.com/og-image.jpg",
  url: "https://ascreativehouse.com",
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    addressCountry: "IN"
  },
  areaServed: "India",
  priceRange: "₹₹",
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.linkedin,
    siteConfig.social.youtube
  ],
  description:
    "Phygital growth agency helping SMEs and local businesses generate leads through NFC solutions, websites, SEO, and content."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="font-body text-slate-900 antialiased">
        <TrackingScripts />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Header />
        <main className="min-h-screen pt-20">{children}</main>
        <FloatingWhatsApp />
        <Footer />
      </body>
    </html>
  );
}
