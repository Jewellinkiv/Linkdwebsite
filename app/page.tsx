import { WorkflowIntroduction, LearningAndOnboarding } from "./components/GettingStarted";
import CustomerTestimonials from "./components/CustomerTestimonials";
import CfoSection from "./components/CfoSection";
import LatestArticles from "./components/LatestArticles";
import UsaDevelopmentBadge from "./components/UsaDevelopmentBadge";
import DeviceFrame from "./components/DeviceFrame";
import ProductSlider from "./components/ProductSlider";
import ProductFilm from "./components/ProductFilm";
import IntegrationBrands from "./components/IntegrationBrands";
import { productSlides } from "./productSlides";
import { crmSlides } from "./crmSlides";
import { CustomerJourney } from "./components/CustomerJourney";
import PricingCard from "./components/PricingCard";
import { LINKD_PLAN, money } from "./lib/trial/plan";
import InquiryForm from "./components/InquiryForm";
import WorkflowCarousel, { type WorkflowScene } from "./components/WorkflowCarousel";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import Image from "next/image";
import Link from "next/link";

const workflowProofs = [
  {
    image: "/assets/screenshots/linkd-pos-cart-demo-card-v2.webp",
  },
  {
    image: "/assets/screenshots/linkd-inventory.webp",
  },
  {
    image: "/assets/screenshots/linkd-reporting.webp",
  },
];

const productScenes: WorkflowScene[] = [
  {label:"Counter workspace",title:"Every sale starts with the whole relationship.",copy:"Bring customer history, wishlists, services, and balances to the counter. Keep the sale connected to everything that happens next.",preview:"pos"},
  {label:"Clienteling",title:"Make the next visit feel personal.",copy:"See customer KPIs, past purchases, bridal preferences, and timepiece wishlists together. Give every associate the context to follow through.",preview:"crm"},
  {label:"Conversations & notifications",title:"Keep the customer in the conversation.",copy:"Share ideas, confirm appointments, and follow up on services from a shared inbox. Keep messages and next steps connected to the customer.",preview:"inbox"},
  ...crmSlides.filter(slide => ["web-chat", "opportunities", "bridal", "timepieces"].includes(slide.id)).map(slide => ({label:slide.label,title:slide.title,copy:slide.description,image:slide.image,width:slide.width,height:slide.height,device:slide.device})),
  {label:"Google reviews",title:"Carry a great experience beyond the store.",copy:"Review customer feedback across locations and respond with context. Bring reputation and follow-up into the same connected workflow.",image:"/assets/demo-ui/01-google-reviews.webp",width:1640,height:2524,device:"ipad"},
  {label:"Inventory control",title:"Every piece. Every detail. One clear view.",copy:"Open an item to see its photo, price, stock, and location. Follow its history from receiving to the showcase, with vendor details and notes close at hand.",preview:"inventory"},
  {label:"Analytics & reporting",title:"Turn the day’s activity into a clearer view.",copy:"Bring sales, inventory, service, and customer reporting together. Give managers the context to plan the next day and follow the store’s performance.",image:"/assets/screenshots/linkd-reporting.webp"},
];
const serviceScenes: WorkflowScene[] = [
  {label:"Service intake",title:"Capture every detail.",copy:"Keep item photos, requested work, estimates, and promise dates together from the start.",preview:"service-intake"},
  {label:"Service bench",title:"Keep the bench in sync.",copy:"Follow repairs, custom work, and watch services with clear owners, statuses, and due dates.",preview:"repairs"},
  {label:"Ready for pickup",title:"Make the handoff personal.",copy:"Bring quality checks, customer updates, and the remaining balance together for pickup.",preview:"service-pickup"},
];

const advertisingVisuals = [
  {
    image: "/assets/advertising/linkd-luxury-management-stack.webp",
  },
  {
    image: "/assets/advertising/linkd-feature-frames.webp",
  },
];

const seoPathCards = [
  { href: "/cfo", label: "Linkd CFO", title: "The Owner’s Box for jewelry retailers", copy: "Manage year-round profitability with break-even analysis, associate ROI, operating-margin trends, and expense management." },
  {
    href: "/#feature-jewelry-pos",
    label: "Payments",
    title: "Processing and reconciliation",
    copy: "Connect tender decisions at the counter to cleaner settlement review and better payment economics.",
  },
  {
    href: "/jewelry-pos",
    label: "Jewelry POS",
    title: "Checkout, services, layaway",
    copy: "A focused view of Linkd at the counter: clients, repairs, tenders, accounts, and sales flow.",
  },
  {
    href: "/#feature-inventory",
    label: "Inventory",
    title: "Serialized item control",
    copy: "Track receiving, transfers, aging, RFID-ready events, and movement history across the store.",
  },
  {
    href: "/repairs",
    label: "Repairs",
    title: "Service work beside POS",
    copy: "Keep repairs, appraisals, custom work, deposits, and service history tied to the customer.",
  },
  {
    href: "/#feature-jewelry-pos",
    label: "Security",
    title: "Permissions and audit trails",
    copy: "Review sensitive register actions, RFID-ready events, transfers, and CountRetail camera context.",
  },
  {
    href: "/integrations",
    label: "Integrations",
    title: "CRM, analytics, and accounting",
    copy: "See how Linkd can connect JewelLink, CountRetail, accounting, e-commerce, RFID, and APIs.",
  },
  {
    href: "/#feature-jewelry-pos",
    label: "Finance",
    title: "House accounts and layaway",
    copy: "Keep deposits, balances, tender review, and accounting handoff closer to the POS record.",
  },
  {
    href: "/#feature-inventory",
    label: "Multi-Store",
    title: "Transfers, roles, and reporting",
    copy: "Connect locations with cleaner inventory movement, employee controls, and owner reporting.",
  },
];



const faqItems = [
  { question: "How does our team learn Linkd?", answer: "Your team has a learning environment, a full library of training videos, guided walkthroughs, and a learning center. Practice with sample data before launch, revisit lessons, and bring new hires up to speed with personal onboarding guidance." },
  {
    question: "How does the free trial work?",
    answer: "Create your account and add a card securely through Stripe before accessing Linkd. Your 7 free days begin after checkout. Your subscription then renews monthly at your confirmed per-location rate unless you cancel in Manage billing.",
  },
  {
    question: "What does Linkd cost?",
    answer: "Linkd beta pricing is $499 per month per location, with a 7-day free trial after secure checkout. A credit card is required; billing starts after seven days unless you cancel. You can also request a January demo or a January reminder. A demo or reminder request does not start a trial or billing. JewelLink, CountRetail, and JewelHire are optional integrations with separate subscriptions; payment-processing fees may also apply.",
  },
  {
    question: "What is Linkd?",
    answer:
      "Linkd is jewelry-specific POS and store-management software for sales, payments, balances, inventory, services, reporting, and accounting preparation.",
  },
  {
    question: "How is Linkd different from JewelLink?",
    answer:
      "Linkd records store operations at the counter and back office. JewelLink uses customer and POS context for CRM, clienteling, texting, training, and follow-up.",
  },
  {
    question: "How quickly can we move to Linkd?",
    answer:
      "Your white-glove onboarding follows three stages: plan, transfer and train, then launch. Training runs alongside guided data transfer to keep the transition efficient. We confirm your launch date after reviewing your source system and data.",
  },
  {
    question: "What is the JewelLink System?",
    answer:
      "The JewelLink System brings together JewelLink CRM and clienteling, CountRetail store analytics, and JewelHire hiring and onboarding. Linkd is a separate POS and ERP product that can integrate with them.",
  },
];

const softwareFeatures = [
  "Jewelry point of sale",
  "Serialized inventory management",
  "Repair, appraisal, and service workflows",
  "Layaway and house accounts",
  "Role-based permissions",
  "Inventory audit workflows",
  "Multi-store transfer controls",
  "Jewelry store finance review",
  "Accounting handoff",
  "POS integrations and API readiness",
  "JewelLink CRM integration readiness",
  "CountRetail AI integration readiness",
  "Customer profiles and segments",
  "Jewelry repair and appraisal intake",
  "Report catalog for sales, inventory, KPI, commission, payroll, customer, and operations reporting",
  "Optional integrations with the JewelLink System",
];

const seoPageMap = [
  ...seoPathCards.map((card) => ({
    name: card.label,
    url: `https://linkd.com${card.href}`,
    description: card.copy,
  })),
  {
    name: "JewelLink System for Jewelry Retail",
    url: "https://linkd.com/#ecosystem",
    description:
      "Explore the JewelLink System: JewelLink CRM, CountRetail analytics, and JewelHire hiring software, with optional Linkd integration.",
  },
];

const siteNavigationItems = [
  {
    name: "Linkd Home",
    url: "https://linkd.com/",
    description:
      "Linkd jewelry POS and store operations overview for luxury retail jewelers.",
  },
  ...seoPageMap,
];

const relatedRetailSystems = [
  {
    "@type": "SoftwareApplication",
    name: "JewelLink",
    applicationCategory: "CRM",
    url: "https://www.jewellink.com/",
    description:
      "CRM software for clienteling, texting, training, follow-up, and team workflows in jewelry retail.",
  },
  {
    "@type": "SoftwareApplication",
    name: "CountRetail",
    applicationCategory: "BusinessIntelligenceApplication",
    url: "https://www.countretail.com/",
    description:
      "Store analytics software for traffic, marketing, inventory signals, and owner reporting.",
  },
  {
    "@type": "SoftwareApplication",
    name: "JewelHire",
    applicationCategory: "BusinessApplication",
    url: "https://jewelhire.com/",
    description:
      "Hiring, assessment, and onboarding software built for jewelry retail teams.",
  },
];

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Linkd",
    url: "https://linkd.com/",
    logo: "https://linkd.com/assets/brand/linkd-logo-main.webp",
    description:
      "Jewelry POS, inventory management, store operations, accounting handoff, and security controls for luxury retail jewelers.",
    knowsAbout: [
      "Jewelry point of sale",
      "Jewelry inventory management",
      "Jewelry repair management",
      "Jewelry appraisal intake",
      "Jewelry store finance",
      "House account and layaway management",
      "Multi-store jewelry operations",
      "Jewelry POS integrations",
      "RFID jewelry inventory",
      "Jewelry store security",
      "Full luxury jewelry management",
      "Luxury retail operations",
      "Retail accounting handoff",
      "JewelLink CRM",
      "CountRetail AI",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Linkd",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://linkd.com/",
    image: "https://linkd.com/assets/advertising/linkd-luxury-management-stack.webp",
    description:
      "Luxury jewelry POS software connecting checkout, inventory, repairs, house accounts, layaway, reporting, security, and retail integrations.",
    offers: {
      "@type": "Offer",
      url: "https://linkd.com/pricing",
      name: "Monthly Linkd software subscription for one store location",
      price: LINKD_PLAN.monthlyLocationCents / 100,
      priceCurrency: LINKD_PLAN.currency.toUpperCase(),
    },
    featureList: softwareFeatures,
    screenshot: [
      ...advertisingVisuals.map((visual) => `https://linkd.com${visual.image}`),
      ...workflowProofs.map((workflow) => `https://linkd.com${workflow.image}`),
    ],
    isRelatedTo: relatedRetailSystems,
    audience: {
      "@type": "Audience",
      audienceType: "Luxury jewelry retailers",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Linkd",
    url: "https://linkd.com/",
    hasPart: seoPageMap.map((page) => ({
      "@type": "WebPage",
      name: page.name,
      url: page.url,
      description: page.description,
    })),
    potentialAction: {
      "@type": "ContactAction",
      target: "https://linkd.com/#early-access",
      name: "Book a Linkd demo",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Linkd product and ecosystem pages",
    itemListElement: seoPageMap.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "WebPage",
        name: page.name,
        url: page.url,
        description: page.description,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: "Linkd product and workflow navigation",
    hasPart: siteNavigationItems.map((page, index) => ({
      "@type": "WebPage",
      position: index + 1,
      name: page.name,
      url: page.url,
      description: page.description,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function Home() {
  return (
    <main className="linkd-home premier-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />

      <ProductSlider slides={productSlides} />

      <CfoSection />

      <ProductFilm />

      <WorkflowIntroduction />

      <section className="integration-banner" id="integrations" aria-label="Linkd integrations">
        <h2 className="integration-heading"><Link href="/integrations">Explore jewelry POS integrations</Link></h2>
        <div className="integration-strip" role="region" aria-label="Browse integration brands" tabIndex={0}>
          <IntegrationBrands />
        </div>
      </section>

      <CustomerJourney />

      <section className="section-white connected-section" id="product" aria-labelledby="connected-title">
        <div className="section-copy">
          <p className="eyebrow">Every part of your store, connected</p>
          <h2 id="connected-title">One connected system.<br />Every part of your store.</h2>
          <p>Clienteling, conversations, notifications, Google reviews, sales, inventory, and analytics—all in one place. Give your team a shared view of the customer and the work behind every relationship.</p>
        </div>
        <WorkflowCarousel id="connected" label="connected workflow" scenes={productScenes} />
      </section>

      <section id="services" className="section-white service-story" aria-labelledby="service-story-title">
        <div className="section-copy">
          <p className="eyebrow">Repairs & service intake</p>
          <h2 id="service-story-title">Care for every piece.</h2>
          <p>Intake, bench work, and pickup—one connected service history.</p>
        </div>
        <WorkflowCarousel id="service" label="service workflow" scenes={serviceScenes} />
      </section>

      <LearningAndOnboarding />

      <CustomerTestimonials />

      <section className="trial-pricing-section combined-trial-section" id="pricing" aria-labelledby="pricing-title">
        <div className="section-copy">
          <p className="eyebrow">See Linkd in action</p>
          <h2 id="pricing-title">Your next chapter.<br />A team beside you.</h2>
          <p>Try the public POS demo with sample data. No signup, contact details, or credit card required. The <Link href="/pricing">software subscription costs {money(LINKD_PLAN.monthlyLocationCents)} per month per location</Link> after a {LINKD_PLAN.trialDays}-day trial. Starting the trial requires a card.</p>
          <div className="combined-trial-links">
            <Link className="button button-secondary" href="/schedule-demo?demo_month=2027-01">Meet Linkd in a personal demo</Link>
            <Link className="experience-tour-link" href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Explore Linkd with sample data</Link>
          </div>
        </div>
        <PricingCard />
      </section>

      <section className="section-light family-section" id="ecosystem" aria-label="CountRetail, JewelLink, and JewelHire">
        <div className="integration-stories">
          <article className="integration-story countretail-story">
            <div className="integration-story-copy"><p className="eyebrow">Linkd + CountRetail</p><Image className="integration-brand-logo" src="/assets/integrations/countretail-logo.png" alt="CountRetail AI" width={3538} height={504} unoptimized /><h3>Connect the sale to the story of your store.</h3><p>Linkd brings the transaction and inventory context. CountRetail adds traffic, marketing attribution, and sales-floor analytics—so you can connect what happened at the counter with what brought customers in.</p><ul><li>Store traffic</li><li>Marketing attribution</li><li>Inventory insights</li></ul><a className="button button-secondary" href="https://www.countretail.com/vision" target="_blank" rel="noreferrer">Explore CountRetail ↗</a></div>
            <div className="countretail-devices" aria-label="CountRetail dashboard previews"><DeviceFrame kind="ipad-landscape" preview="countretail" /><Image src="/assets/integrations/countretail-predictive-ipad.png" alt="CountRetail predictive market review in an iPad frame" width={1510} height={1080} unoptimized /></div>
          </article>
          <article className="integration-story jewellink-story">
            <div className="integration-story-copy"><p className="eyebrow">Linkd + JewelLink</p><h3>Give every relationship a thoughtful next step.</h3><p>Connect your store’s POS context with JewelLink clienteling, bridal journeys, timepiece interests, and team follow-up. Bring customer relationships and associate development closer together.</p><ul><li>AI clienteling</li><li>Bridal & timepieces</li><li>Training & follow-up</li></ul><a className="button button-secondary" href="https://www.jewellink.com/crm/" target="_blank" rel="noreferrer">Explore JewelLink ↗</a></div>
            <div className="integration-story-device jewellink-source-art"><Image src="/assets/integrations/jewellink-product-suite.webp" alt="JewelLink website wireframes showing the dashboard on a laptop and bridal and timepiece forms on a phone, with fictional demo data" width={1686} height={933} unoptimized /><p>Customer context. Clear priorities. A connected team.</p></div>
          </article>
          <article className="integration-story jewelhire-story" id="jewelhire">
            <div className="integration-story-copy">
              <p className="eyebrow">People · JewelHire</p>
              <h3>Hire with clarity.<br />Build the team behind <em>every sale.</em></h3>
              <p>JewelHire brings applicants, assessments, product knowledge, training, and onboarding into one system built for jewelry stores.</p>
              <ul><li>Jewel Cert™ assessments</li><li>Gem Match™ team insights</li><li>Built-in training</li></ul>
              <a className="button button-primary" href="https://jewelhire.com/" target="_blank" rel="noreferrer">Explore JewelHire ↗</a>
            </div>
            <div className="integration-story-device jewelhire-product-visual">
              <DeviceFrame preview="jewelhire" />
              <p className="jewelhire-visual-note">A unified view of every hiring decision</p>
              <UsaDevelopmentBadge />
            </div>
          </article>
        </div>
        <p className="integration-subscriptions">JewelLink, CountRetail, and JewelHire are optional integrations with separate subscriptions.</p>
      </section>

      <LatestArticles />
      <section className="section-white faq-section compact-home-faq" id="faq" aria-labelledby="faq-title">
        <div className="section-copy">
          <h2 id="faq-title">Frequently asked questions.</h2>
        </div>
        <div className="faq-accordion">
          {faqItems.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="early-access-section" id="early-access">
        <div className="release-panel">
          <InquiryForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
