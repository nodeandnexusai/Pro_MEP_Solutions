"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contactPhone, contactPhoneDisplay, navItems } from "@/lib/site";

const serviceHref = (child: string) =>
  child === "Our Services"
    ? "/services"
    : child === "MEP Design"
    ? "/services/mep-design"
    : child === "Cost Estimation"
      ? "/services/cost-estimation"
      : child === "CAD Drafting Solution"
        ? "/services/cad-drafting"
      : `/services#${child.toLowerCase().replaceAll(" ", "-")}`;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/about-us") return pathname === "/about" || pathname === "/about-us";
    if (href === "/our-trades") return pathname === "/trades" || pathname === "/our-trades";
    if (href === "/contact") return pathname === "/contact" || pathname === "/contact-us";
    if (href === "/services") return pathname.startsWith(href) || pathname === "/our-trades";
    return pathname.startsWith(href);
  };
  return (
    <header className="site-header absolute left-0 right-0 top-0 z-50 min-h-[88px] bg-white">
      <div className="navbar-inner mx-auto flex h-full w-[calc(100%-40px)] max-w-[1166px] items-center justify-between gap-8">
        <Link href="/" aria-label="Pro MEP Solution home" className="shrink-0">
          <Image src="/images/pro-mep-logo.png" alt="Pro MEP Solution" width={1024} height={667} sizes="(max-width: 767px) 114px, 126px" className="site-logo" priority />
        </Link>
        <nav className="hidden h-full items-center gap-[24px] xl:flex" aria-label="Main navigation">
          {navItems.map((item) => item.children ? (
            <div className="relative" key={item.label}>
              <button onClick={() => setServicesOpen(!servicesOpen)} className={`flex h-full items-center gap-1 border-b-2 pt-px font-poppins text-[14px] font-medium transition hover:text-brand-burgundy ${isActive(item.href) ? "border-brand-ink text-brand-ink" : "border-transparent text-brand-burgundy"}`}>
                {item.label}<span aria-hidden="true" className="text-[11px]">⌄</span>
              </button>
              {servicesOpen && <div className="absolute left-0 top-8 w-56 rounded-sm border border-slate-100 bg-white p-3 shadow-soft">
                {item.children.map((child) => <Link key={child} href={serviceHref(child)} onClick={() => setServicesOpen(false)} className="block px-3 py-2 text-sm hover:bg-brand-cream hover:text-brand-burgundy">{child}</Link>)}
              </div>}
            </div>
          ) : <Link key={item.label} href={item.href} className={`flex h-full items-center border-b-2 pt-px font-poppins text-[14px] font-medium transition hover:text-brand-burgundy ${isActive(item.href) ? "border-brand-ink text-brand-ink" : "border-transparent text-brand-burgundy"}`}>{item.label}</Link>)}
          <Link href="/contact-us" className="ml-[-2px] flex h-[42px] w-[120px] items-center justify-center bg-brand-burgundy font-poppins text-[12px] font-bold text-white transition hover:bg-[#7b1a1e]">GET A QUOTE</Link>
        </nav>
        <div className="flex items-center gap-5 xl:hidden">
          <a href={`tel:${contactPhone}`} className="hidden text-right text-[10px] font-semibold leading-4 text-brand-ink sm:block">CALL US<br /><span className="text-brand-burgundy">{contactPhoneDisplay}</span></a>
          <button className="text-2xl" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? "×" : "☰"}</button>
        </div>
      </div>
      {open && <div className="border-t border-slate-100 bg-white px-5 py-5 xl:hidden">
        <nav className="container-wide flex flex-col gap-4" aria-label="Mobile navigation">
          {navItems.map((item) => item.children ? (
            <div key={item.label} className="mobile-nav-group">
              <button type="button" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} className="mobile-nav-toggle">{item.label}<span aria-hidden="true">{servicesOpen ? "−" : "+"}</span></button>
              {servicesOpen && <div className="mobile-nav-children">{item.children.map((child) => <Link key={child} href={serviceHref(child)} onClick={() => setOpen(false)}>{child}</Link>)}</div>}
            </div>
          ) : <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="mobile-nav-link">{item.label}</Link>)}
          <div className="mobile-nav-actions"><a href={`tel:${contactPhone}`}>CALL NOW</a><Link href="/contact-us" onClick={() => setOpen(false)}>GET A QUOTE</Link></div>
        </nav>
      </div>}
    </header>
  );
}
