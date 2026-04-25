import type { Metadata } from "next";
import { BUSINESS, SEO } from "@/data";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.website),
  title: {
    default: SEO.defaultTitle,
    template: `%s | Servi Auto Calgary`,
  },
  description: SEO.defaultDescription,
  keywords: SEO.keywords,
  authors: [{ name: "Servi Auto" }],
  creator: "Servi Auto",
  publisher: "Servi Auto",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: BUSINESS.website,
    siteName: "Servi Auto",
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [{ url: SEO.ogImage, width: 1200, height: 630, alt: "Servi Auto — Mobile Auto Service Calgary" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [SEO.ogImage],
    creator: SEO.twitterHandle,
  },
  verification: {
    google: BUSINESS.googleSiteVerification || undefined,
  },
  alternates: {
    canonical: BUSINESS.website,
  },
};

// ─── JSON-LD Schemas ─────────────────────────────────────────
function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "AutoRepair"],
        "@id": `${BUSINESS.website}/#business`,
        name: BUSINESS.name,
        legalName: BUSINESS.legalName,
        description: SEO.defaultDescription,
        url: BUSINESS.website,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.address.street,
          addressLocality: BUSINESS.address.city,
          addressRegion: BUSINESS.address.province,
          postalCode: BUSINESS.address.postalCode,
          addressCountry: "CA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 51.0916,   // Calgary, AB approximate
          longitude: -114.0489,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            opens: "07:00",
            closes: "20:00",
          },
        ],
        areaServed: [
          "Calgary, AB",
          "Airdrie, AB",
          "Cochrane, AB",
          "Chestermere, AB",
          "Okotoks, AB",
          "Strathmore, AB",
          "Crossfield, AB",
          "Langdon, AB",
          "High River, AB",
        ],
        serviceType: [
          "Mobile Tire Service",
          "Auto Locksmith",
          "Mobile Oil Change",
          "Roadside Assistance",
          "Tire Swap",
          "Tire Balancing",
          "TPMS Installation",
          "Car Key Replacement",
          "Vehicle Lockout Service",
          "Battery Boost",
        ],
        hasCredential: "AMVIC Licensed Business",
        priceRange: "$$",
        image: `${BUSINESS.website}/images/og-default.jpg`,
        sameAs: [
          BUSINESS.social.instagram,
          BUSINESS.social.facebook,
        ].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${BUSINESS.website}/#website`,
        url: BUSINESS.website,
        name: BUSINESS.name,
        publisher: { "@id": `${BUSINESS.website}/#business` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${BUSINESS.website}/services?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <head>
        <LocalBusinessSchema />
        {/* Google Analytics */}
        {BUSINESS.googleAnalyticsId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${BUSINESS.googleAnalyticsId}`} />
            <script dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${BUSINESS.googleAnalyticsId}', { page_path: window.location.pathname });
              `
            }} />
          </>
        )}
        {/* Preconnect to Google Fonts (loaded in CSS) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body>
        {children}
        {/* Structured data for breadcrumbs will be added per-page */}
      </body>
    </html>
  );
}
