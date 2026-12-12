"use client";

import UsaDevelopmentBadge from "./UsaDevelopmentBadge";
import { OfferPrice } from "./BetaOffer";
import Image from "next/image";
import DeviceFrame from "./DeviceFrame";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

export type ProductSlide = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  highlights: string[];
  device?: "mac" | "ipad" | "ipad-landscape";
};

export default function ProductSlider({ slides, variant = "product" }: { slides: ProductSlide[]; variant?: "product" | "crm" }) {
  const prefix = variant === "crm" ? "crm" : "feature";
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];

  function revealTab(index: number) {
    const tab = tabRefs.current[index];
    const list = tab?.parentElement;
    if (!tab || !list) return;
    const edge = tab.getBoundingClientRect();
    const viewport = list.getBoundingClientRect();
    if (edge.left < viewport.left) list.scrollBy({ left: edge.left - viewport.left - 8, behavior: "instant" });
    else if (edge.right > viewport.right) list.scrollBy({ left: edge.right - viewport.right + 8, behavior: "instant" });
  }

  useEffect(() => {
    const readLocation = () => {
      const index = !window.location.hash || window.location.hash === "#top"
        ? 0 : slides.findIndex((item) => window.location.hash === `#${prefix}-${item.id}`);
      if (index >= 0) {
        setActive(index);
        revealTab(index);
      }
    };
    readLocation();
    window.addEventListener("hashchange", readLocation);
    window.addEventListener("popstate", readLocation);
    return () => {
      window.removeEventListener("hashchange", readLocation);
      window.removeEventListener("popstate", readLocation);
    };
  }, [slides, prefix]);

  function select(index: number, focusTab = false) {
    const next = (index + slides.length) % slides.length;
    setActive(next);
    const hash = `#${prefix}-${slides[next].id}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    revealTab(next);
    // Keep the existing CRM reveal behavior; product tabs preserve scroll position.
    if (variant === "crm") requestAnimationFrame(() => {
      const target = document.querySelector(".crm-gallery-window");
      const headerHeight = document.querySelector(".site-masthead")?.getBoundingClientRect().height ?? 0;
      if (target && target.getBoundingClientRect().top < headerHeight) {
        window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - headerHeight - 12, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }
    });
    if (focusTab) tabRefs.current[next]?.focus({ preventScroll: true });
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? index + 1
      : event.key === "ArrowLeft" ? index - 1
      : event.key === "Home" ? 0
      : event.key === "End" ? slides.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  }

  function onSwipeEnd(event: PointerEvent<HTMLDivElement>) {
    if (!touchStart.current || event.pointerType !== "touch") return;
    const dx = event.clientX - touchStart.current.x;
    const dy = event.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active + (dx < 0 ? 1 : -1));
  }

  const tabs = <div className="product-tabs" role="tablist" aria-label={variant === "crm" ? "CRM features" : "Product features"}>
    {slides.map((item, index) => <button key={item.id} id={`${prefix}-${item.id}`} ref={(el) => { tabRefs.current[index] = el; }} type="button" role="tab" aria-selected={active === index} aria-controls={`${prefix}-panel-${item.id}`} tabIndex={active === index ? 0 : -1} onClick={() => select(index)} onKeyDown={(event) => onTabKey(event, index)}>{item.label}</button>)}
  </div>;
  const screen = (item: ProductSlide) => <DeviceFrame kind={item.device ?? "mac"}><Image src={item.image} alt={item.alt} width={item.width} height={item.height} loading="eager" sizes="(max-width: 900px) 92vw, 55vw" unoptimized /></DeviceFrame>;

  if (variant === "crm") return <section className="product-slider crm-slider crm-gallery" id="crm" aria-label="Explore the connected CRM" aria-roledescription="carousel">
    <div className="crm-gallery-heading"><p className="eyebrow">Every detail, connected</p><h2>A closer look at your CRM.</h2><p>From the first conversation to their next milestone. Explore the screens your team uses every day.</p></div>
    <div className="crm-gallery-window" onPointerDown={event => { if (event.pointerType === "touch") touchStart.current = { x: event.clientX, y: event.clientY }; }} onPointerUp={onSwipeEnd} onPointerCancel={() => { touchStart.current = null; }}>
      <div className="crm-gallery-track" style={{ "--active-slide": active } as CSSProperties}>
        {slides.map((item, index) => <div key={item.id} className={`crm-gallery-card ${index === active ? "is-current" : ""}`} id={`${prefix}-panel-${item.id}`} role="tabpanel" aria-labelledby={`${prefix}-${item.id}`} aria-hidden={active !== index} inert={active !== index} tabIndex={0}>{screen(item)}</div>)}
      </div>
    </div>
    <div className="crm-gallery-caption" aria-live="polite"><h3>{slide.title}</h3><p>{slide.description}</p></div>
    <div className="carousel-dock"><button className="carousel-step" type="button" onClick={() => select(active - 1)} aria-label="Previous CRM feature">Previous</button>{tabs}<button className="carousel-step" type="button" onClick={() => select(active + 1)} aria-label="Next CRM feature">Next</button></div>
    <p className="crm-demo-note">Fictional Hawthorne Jewelers demo data. Scroll inside the iPad previews for more.</p>
  </section>;

  return (
    <section className="product-slider main-product-slider" id="top" aria-label="Explore Linkd products" aria-roledescription="carousel">
      <div className="product-slide-stack">
      {slides.map((item, index) => (
        <div key={item.id} className={`product-slide ${active === index ? "is-current" : ""}`} id={`${prefix}-panel-${item.id}`} role="tabpanel" aria-labelledby={`${prefix}-${item.id}`} aria-hidden={active !== index} inert={active !== index} tabIndex={active === index ? 0 : -1}
          onPointerDown={(event) => { if (event.pointerType === "touch") touchStart.current = { x: event.clientX, y: event.clientY }; }}
          onPointerUp={onSwipeEnd} onPointerCancel={() => { touchStart.current = null; }}>
          <div className="product-slide-copy">
            <p className="eyebrow">{item.eyebrow}</p>
            {active === index ? <h1>{item.title}</h1> : <h2>{item.title}</h2>}
            <p className="product-slide-description">{item.description}</p>
            <ul className="product-slide-highlights" aria-label={`${item.label} highlights`}>{item.highlights.map((text) => <li key={text}>{text}</li>)}</ul>
            <div className="product-slide-actions"><Link className="button button-primary" href="/start">Start your free trial</Link><Link className="button button-secondary" href="/suite-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">See the System</Link></div>
            <p className="product-slide-trial">7 days free · Credit card required · Then <OfferPrice />/month per location</p>
          </div>
          <div className="product-slide-visual">
            {screen(item)}
          </div>
        </div>
      ))}
      </div>
      <UsaDevelopmentBadge className="hero-usa-badge" />
      <div className="carousel-dock"><button className="carousel-step" type="button" onClick={() => select(active - 1)} aria-label="Previous feature">Previous</button>{tabs}<button className="carousel-step" type="button" onClick={() => select(active + 1)} aria-label="Next feature">Next</button></div>
      <p className="sr-only" aria-live="polite">{active + 1} of {slides.length}: {slide.label}</p>
    </section>
  );
}
