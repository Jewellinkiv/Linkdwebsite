import { Suspense } from "react";
import AdvertisingChoice from "./components/AdvertisingChoice";
import CampaignAttribution from "./components/CampaignAttribution";
import { OfferProvider } from "./components/BetaOffer";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope, Inter, Newsreader } from "next/font/google";
import "./globals.css";
import "./getting-started.css";
import "./premier.css";
import "./trial.css";
import "./customer-journey.css";
import "./site-polish.css";
import "./product-slider.css";
import "./device-frames.css";
import "./design-refinement.css";
import "./mobile-review.css";
import "./homepage-flow.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const editorialFont = Newsreader({ variable: "--font-editorial", subsets: ["latin"], style: ["italic"], weight: ["600"], display: "swap" });

const integrationFont = Inter({
  variable: "--font-integration-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://linkd.com"),
  applicationName: "Linkd",
  creator: "Linkd",
  publisher: "Linkd",
  category: "Jewelry POS software",
  manifest: "/site.webmanifest",
  title: {
    default: "Linkd | Jewelry POS and Store Management",
    template: "%s | Linkd",
  },
  description:
    "Jewelry-specific POS and store-management software for sales, payments, balances, repairs, inventory, and reporting.",
  keywords: [
    "jewelry POS",
    "jewelry store payment processing",
    "jewelry receivables management",
    "jewelry point of sale",
    "luxury retail POS",
    "jewelry inventory management",
    "jewelry store operations",
    "multi-location jewelry POS",
    "jewelry repair intake",
    "jewelry repair management",
    "jewelry appraisal intake",
    "layaway POS",
    "house accounts",
    "RFID jewelry inventory",
    "jewelry store security",
    "jewelry inventory audit",
    "jewelry store accounting",
    "jewelry POS integrations",
    "jewelry store transfers",
    "multi-store jewelry inventory",
    "luxury jewelry management software",
    "JewelLink System integration",
    "JewelLink CRM",
    "CountRetail AI",
    "JewelHire",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    capable: true,
    title: "Linkd",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "Linkd | Jewelry POS and Store Management",
    description:
      "Sales, payments, balances, repairs, inventory, and reporting in one jewelry-specific system.",
    type: "website",
    url: "/",
    images: [
      {
        url: "/og-linkd-v2.png",
        width: 1200,
        height: 630,
        alt: "Linkd jewelry POS that connects the store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Linkd | Jewelry POS and Store Management",
    description:
      "Sales, payments, balances, repairs, inventory, and reporting in one jewelry-specific system.",
    images: ["/og-linkd-v2.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#17213a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="/site-measurement.js?v=20261211" defer />
        <link rel="icon" href="/favicon.png?v=linkd-20261128" type="image/png" sizes="128x128" />
        <link rel="shortcut icon" href="/favicon.png?v=linkd-20261128" />
        <link rel="apple-touch-icon" href="/icon-512.png?v=linkd-20261128" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} ${integrationFont.variable} ${editorialFont.variable} antialiased`}
      >
        <Suspense fallback={null}><CampaignAttribution /><AdvertisingChoice /></Suspense>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div id="main-content" tabIndex={-1}>
          {/* Server request time is serialized once, keeping hydration and the offer countdown consistent. */}
          {/* eslint-disable-next-line react-hooks/purity */}
          <OfferProvider initialNow={Date.now()}>{children}</OfferProvider>
        </div>
        <script src="https://pos.linkd.com/command-webchat.js?v=20261209" data-brand="linkd" defer />
        <script src="/linkd-webchat-theme.js?v=20261211-light-panel" defer />
      </body>
    </html>
  );
}
