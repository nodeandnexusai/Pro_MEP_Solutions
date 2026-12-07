"use client";

import Image from "next/image";
import ChatWidget from "@/components/ui/ChatWidget";
import { whatsappPhone } from "@/lib/site";
import { useEffect, useState } from "react";

export function ProfileLinks() {
  return (
    <>
      <a href="https://www.linkedin.com/in/haris-hamid-b-3625121a3/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
        <Image src="/images/linkedin-logo.png" alt="" width={768} height={768} sizes="60px" />
      </a>
      <a href="https://www.fiverr.com/harishamid786?source=gig_cards&referrer_gig_slug=mechanical-electrical-plumbing-mep-design-for-building-project&ref_ctx_id=4acfa26d8d214f24b362af477d028b6b&imp_id=522d4fda-00d5-4d8c-addd-a09bd9c8e80d" target="_blank" rel="noreferrer" aria-label="Fiverr profile">
        <Image src="/images/fiverr-logo.png" alt="" width={768} height={768} sizes="60px" />
      </a>
      <a href="https://www.upwork.com/freelancers/harishamidbutt?mp_source=share" target="_blank" rel="noreferrer" aria-label="Upwork profile">
        <Image src="/images/upwork-logo.png" alt="" width={666} height={666} sizes="60px" />
      </a>
      <a className="whatsapp-float" href={`https://wa.me/${whatsappPhone}`} aria-label="WhatsApp">
        <Image src="/images/whatsapp-icon.png" alt="" width={169} height={170} sizes="60px" />
      </a>
      <a className="faq-float" href="/faqs" aria-label="Frequently asked questions" title="FAQs">
        <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
          <circle cx="30" cy="30" r="30" fill="#e1ab4e" />
          <path
            d="M17 20.5a4.5 4.5 0 0 1 4.5-4.5h17a4.5 4.5 0 0 1 4.5 4.5v13a4.5 4.5 0 0 1-4.5 4.5H29l-8 6v-6a4.5 4.5 0 0 1-4-4.5Z"
            fill="none"
            stroke="#17283c"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          <path
            d="M27.3 25.2a3.3 3.3 0 1 1 5.7 2.2c-1.6 1.7-3 2-3 4.1m0 4h.1"
            fill="none"
            stroke="#17283c"
            strokeLinecap="round"
            strokeWidth="2.8"
          />
        </svg>
      </a>
      <ChatWidget />
    </>
  );
}

export default function FloatingProfiles() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`social-float${footerVisible ? " footer-visible" : ""}`} aria-label="Professional profiles">
      <ProfileLinks />
    </div>
  );
}
