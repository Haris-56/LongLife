import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://longlifeintl.com"),
  title: "Long Life | Air Compressor Parts Importer & Wholesale Supplier Pakistan",
  description: "Long Life supplies imported air compressor parts and industrial components across Pakistan. Trusted wholesale supplier serving businesses in 35+ cities including Lahore, Karachi, Faisalabad.",
  keywords: [
    "air compressor parts pakistan",
    "air compressor spare parts",
    "compressor parts supplier pakistan",
    "compressor accessories pakistan",
    "industrial compressor parts",
    "compressor parts lahore",
    "air compressor importer pakistan",
    "wholesale compressor parts pakistan"
  ],
  alternates: {
    canonical: "https://longlifeintl.com" // Placeholder for canonical url
  },
  openGraph: {
    title: "Long Life | Air Compressor Parts Importer & Wholesale Supplier Pakistan",
    description: "Imported air compressor parts & components. Wholesaler serving 35+ cities across Pakistan. Get wholesale pricing.",
    url: "https://longlifeintl.com",
    siteName: "Long Life Air Compressor Parts",
    images: [
      {
        url: "/logo_dark.png",
        width: 800,
        height: 600,
        alt: "Long Life Air Compressor Parts Logo"
      }
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Long Life | Air Compressor Parts Importer & Wholesale Supplier Pakistan",
    description: "Imported air compressor parts & components. Wholesaler serving 35+ cities across Pakistan.",
    images: ["/logo_dark.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://longlifeintl.com/#organization",
        "name": "Long Life",
        "url": "https://longlifeintl.com",
        "logo": "https://longlifeintl.com/logo_light.png",
        "description": "Pakistan's premium importer and wholesale supplier of imported air compressor parts serving 35+ cities."
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://longlifeintl.com/#localbusiness",
        "name": "Long Life Air Compressor Parts",
        "image": "https://longlifeintl.com/logo_light.png",
        "priceRange": "$$",
        "telephone": "+923004654332", // Placeholder pakistani number
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Brandreth Road",
          "addressLocality": "Lahore",
          "addressRegion": "Punjab",
          "postalCode": "54000",
          "addressCountry": "PK"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "31.5797",
          "longitude": "74.3213"
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": "Pakistan"
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-zinc-900">
        {children}
      </body>
    </html>
  );
}

