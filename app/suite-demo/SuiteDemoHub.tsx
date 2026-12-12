"use client";
import { trackEngagement } from "../../integrations/meta-pixel.mjs";

import DeviceFrame from "../components/DeviceFrame";

import Image from "next/image";
import Link from "next/link";
import { Fragment, KeyboardEvent, TouchEvent, useEffect, useRef, useState } from "react";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import styles from "./suite-demo.module.css";
import { LINKD_PLAN, money } from "../lib/trial/plan";

type Profile = {
  email: string;
  name: string;
  storeName: string;
};

type DurableAccess = {
  profile: Profile;
  resumeToken: string;
};

type LinkdProgress = {
  completedIds: string[];
  exploredIds: string[];
};

type ProductProgress = {
  complete: boolean;
  progress: number;
  total: number;
};

type SuiteProgress = Partial<Record<"jewellink" | "countretail" | "jewelhire", ProductProgress>>;

const LINKD_PROGRESS_STORAGE_KEY = "linkd-guided-demo-progress-v1";
const SUITE_ACCESS_STORAGE_KEY = "linkd-suite-demo-access-v1";
const SUITE_PROGRESS_STORAGE_KEY = "linkd-suite-product-progress-v1";
const LINKD_WORKFLOW_COUNT = 8;

const products = [
  {
    target: "linkd",
    name: "Linkd",
    role: "POS and store management",
    description:
      "Run sales, payments, balances, services, inventory, and owner reporting.",
    image: "/assets/screenshots/linkd-pos-cart-demo-card-v2.webp",
    imageAlt: "Linkd populated jewelry point of sale walkthrough",
    width: 1800,
    height: 1200,
    detail: "8 guided workflows",
    accent: "blue",
  },
  {
    target: "jewellink",
    name: "JewelLink",
    role: "Customer relationships",
    description:
      "Help associates manage clienteling, bridal, conversations, training, and follow-up.",
    image: "/assets/integrations/jewellink-product-suite.webp",
    imageAlt: "JewelLink clienteling and customer relationship walkthrough",
    width: 1800,
    height: 1200,
    detail: "5 guided workflows",
    accent: "violet",
  },
  {
    target: "countretail",
    name: "CountRetail",
    role: "Store analytics",
    description:
      "Review traffic, sales, marketing, inventory, predictive signals, diamonds, and Bill AI.",
    detail: "9 guided modules",
    accent: "aqua",
  },
  {
    target: "jewelhire",
    name: "JewelHire",
    role: "Hiring and onboarding",
    description:
      "Recruit, assess, hire, and onboard jewelry-store teams in one hiring process.",
    detail: "8–10 minute tour",
    accent: "gold",
  },
] as const;

const storySlides = [
  {
    label: "The JewelLink System",
    title: "Three focused products. One connected view of the business.",
    copy: "JewelLink supports customer relationships, CountRetail adds store intelligence, and JewelHire helps build the team. Start with one or connect all three.",
    standalone: "Each JewelLink System product solves a clear jewelry-retail need on its own.",
    connected: "Together they connect relationships, performance, and people.",
    active: ["jewellink", "countretail", "jewelhire"],
  },
  {
    label: "Relationships · JewelLink",
    title: "Give associates a clearer next step with each customer.",
    copy: "JewelLink supports CRM, clienteling, conversations, bridal, follow-up, training, and assisted selling.",
    standalone: "Use JewelLink as a jewelry-focused customer and clienteling system.",
    connected: "Share selected customer and sales context with Linkd when configured.",
    active: ["jewellink"],
  },
  {
    label: "Analytics · CountRetail",
    title: "See traffic, sales, marketing, and inventory together.",
    copy: "CountRetail helps owners review traffic, sales, marketing, inventory, predictive aging, diamonds, and Bill AI.",
    standalone: "Use CountRetail with the store data sources you choose to connect.",
    connected: "Add selected Linkd activity to store-performance views when configured.",
    active: ["countretail"],
  },
  {
    label: "Hiring · JewelHire",
    title: "Build the team behind the customer experience.",
    copy: "JewelHire helps jewelry retailers attract, assess, hire, and onboard people around the specialized realities of the industry.",
    standalone: "Modernizes recruiting and onboarding for jewelry roles.",
    connected: "Keep hiring separate or connect team information when a shared process will help.",
    active: ["jewelhire"],
  },
  {
    label: "Optional Linkd connection",
    title: "Linkd stays focused on POS and ERP.",
    copy: "Linkd is a separate operating platform for sales, payments, balances, services, inventory, and reporting. It can connect to JewelLink System products without becoming one of them.",
    standalone: "Use Linkd independently as your jewelry POS and store-management system.",
    connected: "Connect selected store and customer information only when it supports the process.",
    active: ["linkd", "jewellink", "countretail", "jewelhire"],
  },
] as const;

export default function SuiteDemoHub() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [linkdProgress, setLinkdProgress] = useState<LinkdProgress>({
    completedIds: [],
    exploredIds: [],
  });
  const [suiteProgress, setSuiteProgress] = useState<SuiteProgress>({});
  const touchStart = useRef<number | null>(null);
  const activeStory = storySlides[activeSlide];


  useEffect(() => {
    const readLinkdProgress = () => {
      try {
        const saved = JSON.parse(
          window.localStorage.getItem(LINKD_PROGRESS_STORAGE_KEY) || "{}",
        ) as Partial<LinkdProgress>;
        const readIds = (value: unknown) => Array.isArray(value)
          ? [...new Set(value.filter((id): id is string => typeof id === "string"))]
          : [];
        setLinkdProgress({
          completedIds: readIds(saved.completedIds),
          exploredIds: readIds(saved.exploredIds),
        });
      } catch {
        setLinkdProgress({ completedIds: [], exploredIds: [] });
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === "visible") readLinkdProgress();
    };

    readLinkdProgress();
    window.addEventListener("focus", readLinkdProgress);
    window.addEventListener("pageshow", readLinkdProgress);
    window.addEventListener("storage", readLinkdProgress);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("focus", readLinkdProgress);
      window.removeEventListener("pageshow", readLinkdProgress);
      window.removeEventListener("storage", readLinkdProgress);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    const readSuiteProgress = () => {
      try {
        const saved = JSON.parse(
          window.localStorage.getItem(SUITE_PROGRESS_STORAGE_KEY) || "{}",
        ) as SuiteProgress;
        setSuiteProgress(saved && typeof saved === "object" ? saved : {});
      } catch {
        window.localStorage.removeItem(SUITE_PROGRESS_STORAGE_KEY);
        setSuiteProgress({});
      }
    };

    readSuiteProgress();
    const params = new URLSearchParams(window.location.search);
    const tour = params.get("tour");
    if (tour === "jewellink" || tour === "countretail" || tour === "jewelhire") {
      const current = (() => {
        try {
          return JSON.parse(
            window.localStorage.getItem(SUITE_PROGRESS_STORAGE_KEY) || "{}",
          ) as SuiteProgress;
        } catch {
          return {};
        }
      })();
      const progress = Math.max(1, Number.parseInt(params.get("progress") || "1", 10) || 1);
      const total = Math.max(progress, Number.parseInt(params.get("total") || "1", 10) || 1);
      const next = {
        ...current,
        [tour]: {
          complete: params.get("complete") === "1" || progress >= total,
          progress,
          total,
        },
      };
      window.localStorage.setItem(SUITE_PROGRESS_STORAGE_KEY, JSON.stringify(next));
      queueMicrotask(() => setSuiteProgress(next));
      window.history.replaceState({}, "", `${window.location.pathname}#tour-heading`);
    }

    const handleFocus = () => readSuiteProgress();
    window.addEventListener("focus", handleFocus);
    window.addEventListener("pageshow", handleFocus);
    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("pageshow", handleFocus);
    };
  }, []);

  const rememberTourLaunch = (target: typeof products[number]["target"]) => {
    trackEngagement("ViewContent", target);
    if (target === "linkd") return;
    const previous = suiteProgress[target];
    const next = {
      ...suiteProgress,
      [target]: previous || { complete: false, progress: 1, total: 1 },
    };
    window.localStorage.setItem(SUITE_PROGRESS_STORAGE_KEY, JSON.stringify(next));
    setSuiteProgress(next);
  };

  useEffect(() => {
    let cancelled = false;

    const readDurableAccess = () => {
      try {
        const saved = JSON.parse(
          window.localStorage.getItem(SUITE_ACCESS_STORAGE_KEY) || "null",
        ) as DurableAccess | null;
        return saved?.profile?.email && saved.resumeToken ? saved : null;
      } catch {
        window.localStorage.removeItem(SUITE_ACCESS_STORAGE_KEY);
        return null;
      }
    };

    const restoreDurableAccess = async () => {
      const saved = readDurableAccess();
      if (!saved) return false;
      const response = await fetch("/api/suite-demo-session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ resumeToken: saved.resumeToken }),
        cache: "no-store",
      });
      const result = await response.json() as { ok?: boolean; profile?: Profile };
      if (!response.ok || !result.ok || !result.profile) {
        window.localStorage.removeItem(SUITE_ACCESS_STORAGE_KEY);
        return false;
      }
      if (!cancelled) setProfile(result.profile);
      return true;
    };

    fetch("/api/suite-demo-session", { cache: "no-store" })
      .then(async (response) => response.json() as Promise<{ ok?: boolean; profile?: Profile }>)
      .then(async (result) => {
        if (cancelled) return;
        if (result.ok && result.profile) {
          setProfile(result.profile);
        } else { await restoreDurableAccess(); }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  function selectSlide(index: number) {
    const count = storySlides.length;
    setActiveSlide((index + count) % count);
  }

  function handleStoryKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectSlide(activeSlide - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectSlide(activeSlide + 1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStart.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStart.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const distance = end - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) < 48) return;
    selectSlide(activeSlide + (distance < 0 ? 1 : -1));
  }

  return (
    <main className={`premier-page ${styles.suitePage}`}>
      <SiteHeader demoHref="#suite-access" />

      <section className={`${styles.hero} ${styles.heroUnlocked}`}>
        <aside
          className={`${styles.accessPanel} ${styles.accessPanelUnlocked}`}
          id="suite-access"
        >
          <div className={styles.unlockedPanel}>
            <p className={styles.panelEyebrow}>{profile ? `Welcome back, ${profile.name}.` : "Your jewelry store. Connected."}</p>
            <h1>Choose the product you want to see.</h1>
            <p>Explore Linkd POS, CRM, repairs, and inventory with guided sample data. Already using JewelLink? See how your next system can fit together.</p>
            <div className={styles.unlockedActions}>
              <Link className="button button-primary" href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab" onClick={() => rememberTourLaunch("linkd")}>
                Try the Linkd demo
              </Link>
              <a className="button button-secondary" href="#tour-heading">Explore every product</a>
              <small>No signup, contact details, or credit card required for the demo. Your tour progress stays in this browser.</small>
              <Link href="/pricing">Linkd software costs {money(LINKD_PLAN.monthlyLocationCents)} per month per location after a {LINKD_PLAN.trialDays}-day trial.</Link>
            </div>
          </div>
        </aside>
      </section>

      <section className={styles.toursSection} aria-labelledby="tour-heading">
        <div className={styles.sectionHeading}>
          <p className="eyebrow">One introduction. Choose your product.</p>
          <h2 id="tour-heading">Explore Linkd or the JewelLink System.</h2>
          <p>
            Every tour is open. Start anywhere and return for the others.
          </p>
        </div>

        <div className={styles.tourGrid}>
          {products.map((product) => {
            const isLinkd = product.target === "linkd";
            const productProgress = isLinkd ? null : suiteProgress[product.target];
            const exploredCount = new Set([
              ...linkdProgress.exploredIds,
              ...linkdProgress.completedIds,
            ]).size;
            const completedCount = linkdProgress.completedIds.length;
            const detail = isLinkd && exploredCount > 0
              ? completedCount === LINKD_WORKFLOW_COUNT
                ? `${LINKD_WORKFLOW_COUNT} of ${LINKD_WORKFLOW_COUNT} workflows completed`
                : `${exploredCount} of ${LINKD_WORKFLOW_COUNT} workflows explored`
              : productProgress
                ? productProgress.complete
                  ? `${productProgress.total} of ${productProgress.total} guided steps completed`
                  : productProgress.total > 1
                    ? `${Math.min(productProgress.progress, productProgress.total)} of ${productProgress.total} guided steps explored`
                    : "Guided tour started"
              : product.detail;
            const tourAction = isLinkd && exploredCount > 0
              ? completedCount === LINKD_WORKFLOW_COUNT
                ? "Review guided tour"
                : "Continue guided tour"
              : productProgress
                ? productProgress.complete
                  ? "Review guided tour"
                  : "Continue guided tour"
              : "Start guided tour";

            return (
            <Fragment key={product.name}>
              {product.target === "linkd" ? (
                <div className={`${styles.tourGroupHeading} ${styles.linkdGroupHeading}`}>
                  <span>Linkd</span>
                  <h3>Cloud POS and ERP</h3>
                  <p>A focused operating platform for the counter and back office.</p>
                </div>
              ) : product.target === "jewellink" ? (
                <div className={styles.tourGroupHeading}>
                  <span>The JewelLink System</span>
                  <h3>Relationships, intelligence, and people</h3>
                  <p>Choose one product or explore how all three work together.</p>
                </div>
              ) : null}
            <article
              className={`${styles.tourCard} ${product.target === "linkd" ? styles.linkdTourCard : ""} ${styles[product.accent]} ${styles.tourCardUnlocked}`}
            >
              <div className={styles.cardVisual}>
                {product.target === "jewelhire" || product.target === "countretail" ? <DeviceFrame preview={product.target} /> : product.target === "jewellink" ? <Image src="/assets/integrations/jewellink-product-suite.webp" alt="JewelLink with fictional demo customers and staff" width={1686} height={933} unoptimized /> : <DeviceFrame><Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={product.width}
                  height={product.height}
                  sizes="(max-width: 760px) 92vw, 44vw"
                  unoptimized
                /></DeviceFrame>}
                <span>{product.role}</span>
              </div>
              <div className={styles.cardBody}>
                <div>
                  <p>{product.role}</p>
                  <h3>{product.name}</h3>
                </div>
                <p>{product.description}</p>
                <footer>
                  <span>{detail}</span>
                  <a
                    href={product.target === "linkd" ? "/guided-demo" : `/api/suite-demo-launch?target=${product.target}`}
                    target="_blank" rel="noopener noreferrer" title="Opens in a new tab"
                    onClick={() => rememberTourLaunch(product.target)}
                  >
                    {tourAction} <span aria-hidden="true">→</span>
                  </a>
                </footer>
              </div>
            </article>
            </Fragment>
            );
          })}
        </div>
      </section>

      <section
        className={styles.storySection}
        aria-labelledby="ecosystem-story-heading"
        onKeyDown={handleStoryKeys}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        tabIndex={0}
      >
        <div className={styles.storyCopy}>
          <p className={styles.storyStep}>
            JewelLink System story <span>{activeSlide + 1} / {storySlides.length}</span>
          </p>
          <div className={styles.storyText} key={activeStory.label} aria-live="polite">
            <p className={styles.storyLabel}>{activeStory.label}</p>
            <h2 id="ecosystem-story-heading">{activeStory.title}</h2>
            <p>{activeStory.copy}</p>
            <div className={styles.storyProofs}>
              <div>
                <span>Works independently</span>
                <p>{activeStory.standalone}</p>
              </div>
              <div>
                <span>When connected</span>
                <p>{activeStory.connected}</p>
              </div>
            </div>
          </div>
          <div className={styles.storyControls}>
            <button type="button" onClick={() => selectSlide(activeSlide - 1)} aria-label="Previous ecosystem story">
              ←
            </button>
            <div aria-label="Choose ecosystem story">
              {storySlides.map((slide, index) => (
                <button
                  aria-label={`Show story ${index + 1}: ${slide.label}`}
                  aria-current={index === activeSlide ? "step" : undefined}
                  className={index === activeSlide ? styles.activeDot : undefined}
                  key={slide.label}
                  onClick={() => selectSlide(index)}
                  type="button"
                />
              ))}
            </div>
            <button type="button" onClick={() => selectSlide(activeSlide + 1)} aria-label="Next ecosystem story">
              →
            </button>
          </div>
        </div>

        <div className={styles.storyMap} aria-label="JewelLink System with an optional Linkd connection">
          <div className={styles.mapCenter}>
            <span>Three focused products</span>
            <strong>JEWELLINK SYSTEM</strong>
            <small>Relationships · intelligence · people</small>
          </div>
          {products.map((product, index) => (
            <div
              className={`${styles.mapNode} ${styles[`mapNode${index + 1}`]} ${
                (activeStory.active as readonly string[]).includes(product.target) ? styles.mapNodeActive : ""
              }`}
              key={product.target}
            >
              {product.target === "linkd" ? <em>Separate platform</em> : null}
              <span>{product.role}</span>
              <strong>{product.name}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.finalCta}>
        <p className="eyebrow">See it first. Talk when you are ready.</p>
        <h2>Want to see how it fits your store?</h2>
        <p>
          Explore POS and store management, customer relationships, store
          analytics, and hiring at your own pace.
        </p>
        <Link className="button button-primary" href="/schedule-demo">Talk with our team</Link>
      </section>

      <SiteFooter demoHref="#suite-access" />
    </main>
  );
}
