import ServicesShowcase from "@/components/sections/ServicesShowcase";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "MEP Design, Cost Estimation & CAD Drafting Services",
  description:
    "Explore MEP design, construction cost estimation, quantity takeoffs, and CAD drafting services for residential and commercial projects.",
  path: "/services",
});

export default function Services() {
  return (
    <main className="services-page">
      <ServicesShowcase />
    </main>
  );
}
