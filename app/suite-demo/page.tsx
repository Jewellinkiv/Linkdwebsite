import type { Metadata } from "next";
import SuiteDemoHub from "./SuiteDemoHub";

const description = "Try the Linkd jewelry POS demo with sample data. No signup or credit card is required. Also explore JewelLink CRM, CountRetail analytics, and JewelHire hiring.";

export const metadata: Metadata = {
  title: "Linkd and JewelLink System Guided Tours",
  description,
  alternates: {
    canonical: "/suite-demo",
  },
  openGraph: {
    title: "Explore Linkd and the JewelLink System",
    description,
    url: "/suite-demo",
    images: [
      {
        url: "/og-linkd-v2.png",
        width: 1200,
        height: 630,
        alt: "Linkd and the JewelLink System for luxury jewelry retail",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Linkd and the JewelLink System",
    description,
    images: ["/og-linkd-v2.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SuiteDemoPage() {
  return <SuiteDemoHub />;
}
