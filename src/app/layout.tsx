import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { founder, site } from "@/lib/site";

// Inter, served from this site (no request to Google Fonts).
const inter = localFont({ src: "./fonts/InterVariable.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Associated Reserve Planners of Canada | ARPC.ca",
    template: "%s | ARPC.ca",
  },
  description:
    "A Canada-wide network of trained reserve planners. ARPC trains appraisers to prepare reserve fund studies and depreciation reports to ICBI, USPAP and CRP standards, with every mentored report reviewed by a Certified Reserve Planner.",
  openGraph: {
    siteName: site.fullName,
    images: ["/logo.png"],
    locale: "en_CA",
    type: "website",
  },
};

/** Tells Google who the organization is. */
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.fullName,
  alternateName: "ARPC",
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  telephone: "+1-250-860-4400",
  foundingDate: String(site.since),
  areaServed: { "@type": "Country", name: "Canada" },
  founder: { "@type": "Person", name: founder.name },
  knowsAbout: ["Reserve fund studies", "Depreciation reports", "Reserve planning training", "Strata corporations", "Condominium corporations"],
  sameAs: ["https://dreamhomegroup.ca", "https://condowiseguys.com"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body className={`${inter.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
