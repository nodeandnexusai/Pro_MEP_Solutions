import type { Metadata, Viewport } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingProfiles from "@/components/layout/FloatingProfiles";
import PageLoader from "@/components/ui/PageLoader";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pro MEP Solution | MEP Design, Cost Estimation & CAD Drafting",
    template: "%s | Pro MEP Solution",
  },
  description:
    "Professional MEP design, construction cost estimation, quantity takeoffs, and CAD drafting services for contractors, architects, and developers.",
  verification: {
    google: "QzsIW-4iT_nnpW4tKpkgbATV44o-y3591In_y5GrvH8",
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pro MEP Solution | MEP Design, Cost Estimation & CAD Drafting",
    description:
      "Professional MEP design, construction cost estimation, quantity takeoffs, and CAD drafting services.",
    url: "/",
    siteName: "Pro MEP Solution",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/pro-mep-logo.png",
        width: 1024,
        height: 667,
        alt: "Pro MEP Solution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pro MEP Solution | MEP Design, Cost Estimation & CAD Drafting",
    description:
      "Professional MEP design, construction cost estimation, quantity takeoffs, and CAD drafting services.",
    images: ["/images/pro-mep-logo.png"],
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PageLoader /><Navbar />{children}<FloatingProfiles /><Footer /></body></html>;
}
