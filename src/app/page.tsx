import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site";
import ServicesShowcase from "@/components/sections/ServicesShowcase";

function ServiceIcon({ type }: { type: number }) {
  const paths = [
    "M4 20h16M6 20V8l6-4 6 4v12M9 20v-5h6v5M9 9h.01M15 9h.01",
    "M4 19h16M6 17V6h12v11M9 9h6M9 12h6M9 15h3",
    "M4 19h16M6 17V7h12v10M9 10h6M9 13h3M16 4v3",
    "M5 19h14M7 16V8h10v8M9 12h6M10 5h4v3h-4z",
    "M5 19h14M7 17V7h10v10M9 10h6M9 13h6",
    "M4 18h16M6 15l3-3 3 2 5-6M17 8h-4M17 8v4",
    "M4 19h16M6 17V6h12v11M9 9h6M9 12h6M9 15h4",
    "M12 4a8 8 0 1 0 8 8M12 4v8h8M9 17l-2 3M15 17l2 3",
  ];
  return <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[type]} /></svg>;
}

export default function Home() {
  return <main className="home-page">
    <section className="home-hero relative overflow-hidden bg-brand-cream">
      <div className="hero-blueprint" aria-hidden="true" />
      <div className="container-wide relative h-full">
        <button className="hero-arrow hero-arrow-left" aria-label="Previous slide">‹</button>
        <div className="hero-copy">
          <h1 className="max-w-2xl text-[35px] leading-[1.15] text-brand-burgundy">
            MEP Design <span className="text-black">|</span> Cost Estimation{" "}
            <span className="text-black">|</span> CAD Drafting
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-7 text-brand-burgundy">
            From initial engineering design to detailed quantity takeoffs and
            construction documentation, we provide reliable solutions that help
            contractors, architects, developers, and engineering firms deliver
            projects with confidence.
          </p>
          <div className="hero-services">
            <strong>Our Services:</strong>
            <span>Mechanical, Electrical &amp; Plumbing (MEP) Design</span>
            <span>Construction Cost Estimation &amp; Quantity Takeoffs</span>
            <span>Professional AutoCAD Drafting &amp; Shop Drawings</span>
          </div>
          <div className="hero-actions">
            <Link href="/contact" className="hero-primary-button">
              GET A FREE QUOTE →
            </Link>
            <Link href="/services" className="hero-secondary-button">
              EXPLORE OUR SERVICES →
            </Link>
          </div>
        </div>
        <div
          className="hero-collage"
          role="img"
          aria-label="Portfolio collage of commercial MEP drawings, residential plans, and quantity takeoff work"
        >
          <div className="hero-collage-panel hero-collage-featured">
            <Image
              src="/images/commercial-mep-drawings.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 55vw, 310px"
              priority
            />
          </div>
          <div className="hero-collage-panel">
            <Image
              src="/images/residential-mep-drawings.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 45vw, 260px"
            />
          </div>
          <div className="hero-collage-panel">
            <Image
              src="/images/quantity-takeoff-estimation.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 45vw, 260px"
            />
          </div>
        </div>
        <button className="hero-arrow hero-arrow-right" aria-label="Next slide">›</button>
      </div>
    </section>
    <section className="google-reviews relative bg-white py-12 md:py-14">
      <div className="container-wide">
        <h2 className="google-reviews-title text-center"><span>Our Fiverr </span><em>Reviews</em></h2>
        <div className="google-rating"><span className="fiverr-wordmark">fiverr</span><b className="rating-number">5.0</b><span className="rating-stars">★★★★★</span><b>10 reviews</b></div>
        <div className="review-carousel">
          <button className="review-arrow review-arrow-left" aria-label="Previous reviews">‹</button>
          {[
            ["Ida_shi","I","Exceptional team with an incredibly fast turnaround and outstanding attention to detail. They prepared the structural load calculations for our project efficiently and professionally. Haris was highly responsive, clearly explained the entire process, and delivered the completed work even sooner than we expected.","review-avatar-gold"],
            ["yasirshah307","Y","5 Stars Great experience working with this designer! Clear communication, excellent understanding of my requirements, and timely delivery. The design was safe, compliant, and perfectly tailored to my needs. Highly recommend!","review-avatar-tan"],
            ["mmhitchcock","M","Used this seller before and his work is perfect every time. Super quick and 100% accurate on first attempts - we never needed amendments. Thanks again! Great work!","review-avatar-blue"],
            ["rivo berlin","R","Schnell und zuverlässig, es wurde genau das umgesetzt, was wir brauchten und wir werden auf jeden Fall auf Haris Hamid zurückkommen, wenn wir wieder Hilfe bei einem Projekt brauchen.","review-avatar-navy"],
            ["jb_cafelliah","J","Haris really outdid himself with service and speed. My plans were done with the quickness. Would recommend 1000%. Will definitely be utilizing his service when I need electrical drawings in the future.","review-avatar-tan"],
            ["lumaxled2018","L","Very good, fast response and got what I wanted from him, quick, which is always good for my type of work.","review-avatar-blue"],
            ["willporteous","W","Provided Haris a dwg file and pdf mark ups of the works completed on the fire services. Haris asked good questions to quickly resolve any issues we discovered. Works completed to a high level and in a timely manner.","review-avatar-gold"],
            ["markrandryreid","M","Quick, professional and efficient. Will use for all future projects.","review-avatar-navy"],
            ["willporteous","W","Haris was clear on his requirements and delivered as per our discussions and my changes.","review-avatar-gold"],
            ["johanng","J","Great job again! You knew the urgency of the work and stayed online until it was finished....7 hours later. Really appreciate it!","review-avatar-blue"]
          ].map(([name,initial,text,avatar], index) => (
            <article className="review-card" key={`${name}-${index}`}>
              <div className={`review-avatar ${avatar}`}>{initial}</div>
              <div className="review-card-top">
                <div>
                  <h3>{name}</h3>
                  <time>United States</time>
                </div>
                <span className="fiverr-mark">f</span>
              </div>
              <div className="review-stars">★★★★★ <span>5</span></div>
              <p>{text}</p>
            </article>
          ))}
          <button className="review-arrow review-arrow-right" aria-label="Next reviews">›</button>
        </div>
        <p className="review-summary">Fiverr rating: <b>5.0</b> of 5, based on <u><b>10 reviews</b></u></p>
      </div>
    </section>
    <ServicesShowcase placement="home" />
    <section className="why-choose"><div className="container-wide why-choose-layout"><div className="why-choose-copy"><h2>Why Choose Pro MEP Solutions for Your MEP Design &amp; Cost Estimation Needs?</h2><p>We deliver reliable, accurate, and cost-effective engineering solutions for residential and commercial construction projects. Our expertise spans Electrical, Mechanical, Plumbing, MEP Coordination, CAD Drafting, and Construction Quantity Takeoffs.</p><p>With a detail-oriented approach and a commitment to quality, we help contractors, architects, and developers streamline project planning, meet technical requirements, and achieve successful project outcomes.</p><Link href="/contact" className="why-choose-button">CONTACT US</Link></div><div className="why-choose-grid"><p className="why-panel why-panel-dark">Our engineering team provides comprehensive MEP design, CAD drafting, and construction estimation services for residential and commercial projects.</p><Image src="/images/residential-mep-drawings.jpg" alt="Residential MEP drawing plans" width={600} height={300} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1219px) calc((100vw - 60px) / 2), 370px" className="why-image" /><Image src="/images/quantity-takeoff-estimation.jpg" alt="Construction quantity takeoff and estimation work" width={600} height={300} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1219px) calc((100vw - 60px) / 2), 370px" className="why-image" /><p className="why-panel why-panel-light">Our professional estimators provide construction estimating services in USA, which are ideal for busy contractors. Our construction estimation assists you with project planning and management.</p><p className="why-panel why-panel-dark">Our detailed quantity takeoffs and cost estimates provide organized material quantities, BOQs, labor and material pricing, and project budgeting support.</p></div></div></section>
    <section className="container-wide py-20"><h2 className="text-center text-4xl">Complete Engineering &amp; Construction Solutions</h2><p className="mt-4 text-center text-lg font-semibold text-brand-burgundy">MEP Design | Cost Estimation | CAD Drafting</p><p className="mx-auto mt-6 max-w-4xl text-center text-slate-600">We provide accurate MEP designs, detailed quantity takeoffs, construction cost estimates, and professional CAD drafting services for contractors, architects, builders, and developers across the USA.</p><ul className="mx-auto mt-8 grid max-w-4xl list-inside list-disc gap-x-8 gap-y-3 text-slate-700 sm:grid-cols-2"><li>MEP Design &amp; Engineering</li><li>Quantity Takeoffs</li><li>BOQs &amp; Material Takeoffs</li><li>Construction Cost Estimation</li></ul></section>
    <section className="process-section"><div className="container-wide"><div className="process-graphic"><Image src="/images/work-process-optimized.webp" alt="Our seven-step workflow from project inquiry and technical assessment through delivery and support" width={1152} height={768} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1219px) calc(100vw - 40px), 1152px" /></div></div></section>
    <section className="bg-brand-ink py-20 text-white"><div className="container-wide grid gap-12 md:grid-cols-2 md:items-center"><Image src="/images/ibs-event.webp" alt="Pro MEP Solution at IBS 2025" width={737} height={955} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) calc((100vw - 88px) / 2), 566px" className="h-[430px] w-full rounded-br-[90px] rounded-tl-[90px] object-cover" /><div><h2 className="text-4xl">Throwback to IBS 2025 | Where Ideas Became Reality</h2><p className="mt-6 text-slate-300">At IBS 2025, we didn’t just launch Pro MEP Solution — we introduced a smarter way to build. Pro MEP Solution is an innovative solution that changes how people build.</p><Link href="/contact" className="mt-8 inline-block bg-brand-gold px-7 py-4 text-sm font-bold text-brand-ink">CONTACT US →</Link></div></div></section>
    <section className="services-overview container-wide"><h2>Our Services</h2><div className="services-overview-grid">{["MEP Design","Cost Estimation","CAD Drafting Solution"].map((title, index) => <article className="service-overview-card" key={title}><ServiceIcon type={index} /><h3>{title}</h3><p>Professional {title.toLowerCase()} support for accurate, efficient construction projects.</p></article>)}</div></section>
    <section className="bg-brand-cream py-20"><div className="container-wide"><h2 className="text-4xl">Construction Estimating Services in a Flash Unbeatable and Turnarounds</h2><p className="mt-6 max-w-4xl text-slate-600">If you are a contractor who is constantly in a rush to submit your offer on time, you risk making costly errors. We can assist you in properly and rapidly bidding on more projects.</p><ul className="mt-6 grid gap-3 text-sm text-slate-700 md:grid-cols-2"><li>✓ Bid more projects with confidence</li><li>✓ Reduce costly estimating errors</li><li>✓ Receive clear material takeoffs</li><li>✓ Meet deadlines faster</li></ul></div></section>
    <section className="contact-cta container-wide"><div className="contact-cta-image"><Image src="/images/contact-team.webp" alt="Construction professionals reviewing plans" width={611} height={408} sizes="(max-width: 767px) calc(100vw - 40px), 590px" /></div><div className="contact-cta-copy"><h2>Call us today.<br />We are here to assist our<br className="hidden md:block" /> customers 24/7.</h2><Link href="/contact" className="contact-cta-button">Contact Us</Link></div></section>
  </main>;
}
