"use client";
import { BetaBanner, useOffer } from "./BetaOffer";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";

type SiteHeaderProps = { current?: string; demoHref?: string };
const primaryLinks = [
  { href: "/#feature-jewelry-pos", label: "Explore Linkd", key: "platform" },
  { href: "/cfo", label: "Linkd CFO", key: "cfo" },
  { href: "/#pricing", label: "Pricing", key: "pricing" },
  { href: "/integrations", label: "Integrations", key: "integrations" },
  { href: "/blog", label: "Journal", key: "blog" },
] as const;

function scrollCurrentPageHash(event: ReactMouseEvent<HTMLAnchorElement>, href: string, pathname: string) {
  if (pathname !== "/" || !href.startsWith("/#") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(href.slice(2));
  if (!target) return;
  event.preventDefault();
  if (window.location.hash !== href.slice(1)) window.history.pushState(null, "", href);
  window.dispatchEvent(new Event("hashchange"));
  const anchor = href.startsWith("/#feature-") ? document.getElementById("top") : target;
  anchor?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
}

export function FeatureLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const pathname = usePathname();
  return <Link href={href} className={className} onClick={(event) => scrollCurrentPageHash(event, href, pathname)}>{children}</Link>;
}

export function SiteHeader({ current, demoHref = "/suite-demo" }: SiteHeaderProps) {
  const pathname = usePathname();
  const offer = useOffer();
  return <div className="site-masthead"><BetaBanner /><header className="site-header premier-header simple-header">
    <Link className="brand-lockup" href="/" aria-label="Linkd home"><span className="brand-logo-crop"><Image src="/assets/brand/linkd-logo-main.webp" alt="Linkd" width={1200} height={721} loading="eager" sizes="(max-width: 540px) 112px, 132px" unoptimized /></span></Link>
    <nav className="simple-nav" aria-label="Primary navigation">
      <a href="/shows">Shows</a>
      {primaryLinks.map((item) => <Link key={item.key} href={item.href} aria-current={current === item.key ? "location" : undefined} onClick={(event) => scrollCurrentPageHash(event, item.href, pathname)}>{item.label}</Link>)}
      <Link href={demoHref} target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Guided demo</Link>
    </nav>
    <div className="simple-header-actions"><Link className="button button-secondary header-signup" href={offer.beta ? "/schedule-demo?intent=onboarding" : "/start"}>{offer.beta ? "Save your spot" : "Start free trial"}</Link><Link className="button button-primary header-login" href="https://pos.linkd.com/">Log in</Link></div>
  </header></div>;
}

export function SiteFooter({ demoHref = "/schedule-demo" }: { demoHref?: string } = {}) {
  const pathname = usePathname();

  return (
    <footer className="site-footer premier-footer">
      <div className="footer-top">
        <div>
          <span className="footer-mark">Linkd</span>
          <p>Jewelry POS and store-management software.</p>
        </div>
        <Link className="button footer-demo-button" href={demoHref}>
          See Linkd in Action
        </Link>
      </div>
      <div className="footer-columns">
        <nav aria-label="Platform">
          <strong>Platform</strong>
          <Link href="/cfo">Linkd CFO</Link>
          <FeatureLink href="/#feature-jewelry-pos">Payments</FeatureLink>
          <FeatureLink href="/#feature-jewelry-pos">Receivables</FeatureLink>
          <FeatureLink href="/repairs">Repairs and services</FeatureLink>
          <FeatureLink href="/#feature-inventory">Inventory</FeatureLink>
          <FeatureLink href="/#feature-inventory">Multi-Store</FeatureLink>
        </nav>
        <nav aria-label="Explore">
          <strong>Explore</strong>
          <FeatureLink href="/jewelry-pos">Jewelry POS software</FeatureLink>
          <FeatureLink href="/integrations">Integrations</FeatureLink>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Blog & guides</Link>
          <a href="https://www.jewellink.com/subscribe/linkd">Linkd newsletter</a>
          <a href="/shows">2027 trade shows</a>
          <Link href="/start">Start free trial</Link>
          <Link href="/login">Sign in</Link>
          <FeatureLink href="https://legal.linkd.com/#security">Security</FeatureLink>
          <Link
            href="/#faq"
            onClick={(event) => scrollCurrentPageHash(event, "/#faq", pathname)}
          >
            FAQs
          </Link>
          <Link
            href="/schedule-demo"
          >
            Book a Demo
          </Link>
        </nav>
        <nav aria-label="JewelLink System">
          <strong>JewelLink System</strong>
          <Link href="/#ecosystem">JewelLink System</Link>
          <Link href="/suite-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Guided Tours</Link>
          <a href="https://www.jewellink.com/" target="_blank" rel="noreferrer">JewelLink</a>
          <a href="https://www.countretail.com/" target="_blank" rel="noreferrer">CountRetail</a>
          <a href="https://jewelhire.com/" target="_blank" rel="noreferrer">JewelHire</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Linkd. All rights reserved.</p>
        <div className="footer-legal-links"><Link href="https://legal.linkd.com/">Legal center</Link><Link href="https://legal.linkd.com/#privacy">Privacy</Link><Link href="https://legal.linkd.com/#terms">Terms</Link><Link href="/">Back to top</Link></div>
      </div>
    </footer>
  );
}
