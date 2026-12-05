"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function PageLoader() {
  const pathname = usePathname();
  const firstRender = useRef(true);
  const [settledPath, setSettledPath] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      firstRender.current = false;
      setSettledPath(pathname);
    }, firstRender.current ? 650 : 450);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (settledPath === pathname) return null;

  return (
    <div className="page-loader" role="status" aria-label="Loading page" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <div className="skeleton-header" aria-hidden="true">
        <span className="skeleton-block skeleton-logo" />
        <span className="skeleton-block skeleton-nav" />
        <span className="skeleton-block skeleton-button" />
      </div>
      <main className="skeleton-page" aria-hidden="true">
        <section className="skeleton-hero">
          <div className="skeleton-content">
            <span className="skeleton-block skeleton-kicker" />
            <span className="skeleton-block skeleton-title" />
            <span className="skeleton-block skeleton-description" />
            <span className="skeleton-block skeleton-description skeleton-description-short" />
          </div>
        </section>
        <section className="skeleton-content skeleton-section">
          <span className="skeleton-block skeleton-section-title" />
          <span className="skeleton-block skeleton-section-description" />
          <div className="skeleton-loading-indicator">
            <span className="skeleton-spinner" aria-hidden="true" />
            <span className="sr-only">Loading content</span>
          </div>
          <div className="skeleton-cards">
            <span className="skeleton-block skeleton-card" />
            <span className="skeleton-block skeleton-card" />
            <span className="skeleton-block skeleton-card" />
          </div>
        </section>
      </main>
    </div>
  );
}
