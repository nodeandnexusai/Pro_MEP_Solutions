import { createPageMetadata } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Pro MEP Solution to discuss MEP design, construction cost estimation, quantity takeoffs, or CAD drafting for your project.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactForm />;
}
