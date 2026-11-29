import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import CTA from "@/components/sections/CTA";

const sampleWorkSections = [
  {
    number: "01",
    title: "Commercial MEP Design Work",
    description:
      "Explore the key drawing and coordination deliverables used to plan commercial mechanical, electrical, and plumbing systems.",
    image: "Construction-Estimating-Services-2.webp",
    imageAlt: "Construction professionals reviewing project information",
    pdf: "/samples/commercial-mep-drawings-r05.pdf",
    pdfLabel: "View drawing set (PDF)",
    deliverables: [
      "HVAC layouts and equipment schedules",
      "Lighting and power plans",
      "Plumbing layouts and riser diagrams",
    ],
  },
  {
    number: "02",
    title: "Residential MEP Design Work",
    description:
      "Residential design documentation organized around the building layout, system requirements, and clear trade coordination.",
    image: "Residential-Commercial-Construction-Estimating-8.webp",
    imageAlt: "Residential construction site and project team",
    pdf: "/samples/residential-mep-drawings.pdf",
    pdfLabel: "View drawing set (PDF)",
    deliverables: [
      "Residential HVAC layouts",
      "Electrical lighting and power plans",
      "Plumbing fixture and piping layouts",
    ],
  },
  {
    number: "03",
    title: "Quantity Takeoff & Estimation Work",
    description:
      "Structured quantity takeoffs and cost estimates help teams review material requirements and plan project budgets.",
    image: "Engineer-and-Contractor-Collaborating-on-Construction-Estimate.webp",
    imageAlt: "Engineer and contractor reviewing construction plans",
    pdf: "/samples/barber-shop-quantity-takeoff-estimate.pdf",
    pdfLabel: "View estimate (PDF)",
    deliverables: [
      "Trade-by-trade quantity takeoffs",
      "Material and labor breakdowns",
      "Detailed construction cost estimates",
    ],
  },
];

export const metadata = { title: "Sample Work" };

export default function Trades() {
  return (
    <main>
      <PageHero
        title="Sample Work"
        intro="Browse our engineering design, drafting, quantity takeoff, and cost estimation work."
      />
      <div className="sample-work-list">
        {sampleWorkSections.map((section, index) => (
          <section className="container-wide sample-work-section" key={section.number}>
            <article className={`sample-work-card${index % 2 ? " sample-work-card-reverse" : ""}`}>
              <div className="sample-work-image">
                <Image
                  src={`/images/${section.image}`}
                  alt={section.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
              </div>
              <div className="sample-work-content">
                <span className="sample-work-number">{section.number}</span>
                <p className="sample-work-kicker">Pro MEP Solution · Sample Work</p>
                <h2>{section.title}</h2>
                <p className="sample-work-description">{section.description}</p>
                <ul>
                  {section.deliverables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
                <a
                  className="sample-work-pdf"
                  href={section.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {section.pdfLabel}
                </a>
              </div>
            </article>
          </section>
        ))}
      </div>
      <CTA />
    </main>
  );
}
