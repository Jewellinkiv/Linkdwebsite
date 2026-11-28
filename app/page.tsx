import { OfferPrice } from "./components/BetaOffer";
import DeviceFrame from "./components/DeviceFrame";
import ProductSlider from "./components/ProductSlider";
import ProductFilm from "./components/ProductFilm";
import { productSlides } from "./productSlides";
import { CustomerJourney } from "./components/CustomerJourney";
import PricingCard from "./components/PricingCard";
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
  {label:"Google reviews",title:"Carry a great experience beyond the store.",copy:"Review customer feedback across locations and respond with context. Bring reputation and follow-up into the same connected workflow.",image:"/assets/demo-ui/01-google-reviews.webp",width:1640,height:2524,device:"ipad"},
  {label:"Inventory control",title:"Every piece. Every detail. One clear view.",copy:"Open an item to see its photo, price, stock, and location. Follow its history from receiving to the showcase, with vendor details and notes close at hand.",preview:"inventory"},
  {label:"Analytics & reporting",title:"Turn the day’s activity into a clearer view.",copy:"Bring sales, inventory, service, and customer reporting together. Give managers the context to plan the next day and follow the store’s performance.",image:"/assets/screenshots/linkd-reporting.webp"},
];
const serviceScenes: WorkflowScene[] = [
  {label:"Service intake",title:"Start with the piece. Capture every detail.",copy:"Record the customer’s item, condition, requested work, estimate, and promise date. Keep approvals and update preferences with the job from the start.",preview:"service-intake"},
  {label:"Service bench",title:"Keep the bench and the showroom in sync.",copy:"Follow repairs, custom work, appraisals, and watch services with clear owners, statuses, and due dates. Give the whole team the same view of the work.",preview:"repairs"},
  {label:"Ready for pickup",title:"Finish with a thoughtful handoff.",copy:"Review completed work, quality checks, customer notifications, and the remaining balance. Keep the full service history with the customer after pickup.",preview:"service-pickup"},
];

const specialtyChips = [
  "Luxury Jewelry",
  "Multi-Location",
  "Bridal",
  "Estate & Custom",
  "Repairs",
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
  {
    href: "/#feature-jewelry-pos",
    label: "Payments",
    title: "Processing and reconciliation",
    copy: "Connect tender decisions at the counter to cleaner settlement review and better payment economics.",
  },
  {
    href: "/#feature-jewelry-pos",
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
    href: "/#feature-repairs",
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
    href: "/#ecosystem",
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

const integrationCloud = [
  "CardPointe",
  "Stripe",
  "Dejavoo",
  "Sage",
  "QuickBooks",
  "JewelLink CRM",
  "CountRetail AI",
  "JewelHire",
  "TrackTech RFID",
  "Shopify",
  "RapNet planning",
  "Avalara",
  "Open API",
];

const demoSignals = [
  "Your current processor",
  "Your daily workflows",
  "Your data migration",
  "Your ecosystem roadmap",
];

const faqItems = [
  {
    question: "How does the free trial work?",
    answer: "Create your account and add a card securely through Stripe before accessing Linkd. Your three free days begin after checkout. Your subscription then renews monthly at your confirmed per-location rate unless you cancel in Manage billing.",
  },
  {
    question: "What does Linkd cost?",
    answer: "Beta enrollment through January 8, 2027 is $249 per month per location. Standard pricing is $499 per month per location, with secure checkout through Stripe. JewelLink, CountRetail, and JewelHire are optional integrations; their subscriptions and payment-processing fees are separate.",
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
      "Migration starts with a review of your current system and data. We then map, validate, and launch the records your store needs. Timing depends on the source system and data quality.",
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

      <ProductFilm />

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
          <h2 id="service-story-title">Care for every piece.<br />Stay connected at every step.</h2>
          <p>From the first intake photo to the final pickup, bring your customer, counter, and bench together.</p>
        </div>
        <WorkflowCarousel id="service" label="service workflow" scenes={serviceScenes} />
      </section>

      <section className="guided-demo-band" aria-labelledby="guided-demo-title">
        <div className="guided-demo-band-copy">
          <p className="eyebrow">See Linkd in action</p>
          <h2 id="guided-demo-title">Experience a luxury system built around best practices.</h2>
          <p>
            Explore Linkd with your team, your information, and the way your store works.
            Book a personal walkthrough, or start testing the system with a free three-day beta trial.
          </p>
          <div className="experience-actions"><Link className="button button-primary" href="/start">Join the beta · 3 days free</Link><Link className="button button-secondary" href="/#early-access">Book a demo walkthrough</Link></div>
          <Link className="experience-tour-link" href="/suite-demo">Explore Linkd with sample data →</Link>
          <small>Credit card required. We can guide you through bringing your data into Linkd.</small>
        </div>
        <div className="guided-demo-band-console" aria-label="Available guided product tours">
          <header>
            <span>EXPLORE LINKD</span>
            <strong>Best practices. Built into the day.</strong>
          </header>
          <div className="guided-demo-band-grid">
            <span><b>POS</b> Sales + payment processing</span>
            <span><b>CRM</b> Relationships + clienteling</span>
            <span><b>SVC</b> Repairs + custom work</span>
            <span><b>INV</b> Serialized inventory</span>
          </div>
          <footer><i /> Built for luxury jewelry retail from open to close</footer>
        </div>
      </section>

      <section className="section-light family-section" id="ecosystem">
        <div className="section-copy">
          <p className="eyebrow">The JewelLink System</p>
          <h2>Connect the tools your jewelry store uses.</h2>
          <p>
            JewelLink supports customer relationships, CountRetail adds store
            intelligence, and JewelHire helps build the team. Each works on its
            own or together as the JewelLink System. Linkd remains your separate
            POS and ERP, with optional connections when they help.
          </p>
        </div>
        <div className="integration-stories">
          <article className="integration-story countretail-story">
            <div className="integration-story-copy"><p className="eyebrow">Linkd + CountRetail</p><Image className="integration-brand-logo" src="/assets/integrations/countretail-logo.png" alt="CountRetail AI" width={3538} height={504} unoptimized /><h3>Connect the sale to the story of your store.</h3><p>Linkd brings the transaction and inventory context. CountRetail adds traffic, marketing attribution, and sales-floor analytics—so you can connect what happened at the counter with what brought customers in.</p><ul><li>Store traffic</li><li>Marketing attribution</li><li>Inventory insights</li></ul><a className="button button-secondary" href="https://www.countretail.com/" target="_blank" rel="noreferrer">Explore CountRetail ↗</a></div>
            <div className="countretail-devices" aria-label="CountRetail dashboard previews"><Image src="/assets/integrations/countretail-traffic-ipad.png" alt="CountRetail traffic dashboard in an iPad frame" width={1510} height={1080} unoptimized /><Image src="/assets/integrations/countretail-predictive-ipad.png" alt="CountRetail predictive market review in an iPad frame" width={1510} height={1080} unoptimized /></div>
          </article>
          <article className="integration-story jewellink-story">
            <div className="integration-story-copy"><p className="eyebrow">Linkd + JewelLink</p><h3>Give every relationship a thoughtful next step.</h3><p>Connect your store’s POS context with JewelLink clienteling, bridal journeys, timepiece interests, and team follow-up. Bring customer relationships and associate development closer together.</p><ul><li>AI clienteling</li><li>Bridal & timepieces</li><li>Training & follow-up</li></ul><a className="button button-secondary" href="https://www.jewellink.com/" target="_blank" rel="noreferrer">Explore JewelLink ↗</a></div>
            <div className="integration-story-device jewellink-source-art"><Image src="/assets/integrations/jewellink-product-suite.webp" alt="JewelLink website wireframes showing the dashboard on a laptop and bridal and timepiece forms on a phone, with fictional demo data" width={1686} height={933} unoptimized /><p>Customer context. Clear priorities. A connected team.</p></div>
          </article>
          <article className="integration-story jewelhire-story">
            <div className="integration-story-copy"><p className="eyebrow">People · JewelHire</p><h3>Build the team behind the experience.</h3><p>Support your next hire with jewelry-specific recruiting, assessments, and onboarding in JewelHire.</p><a className="button button-secondary" href="https://jewelhire.com/" target="_blank" rel="noreferrer">Explore JewelHire ↗</a></div>
            <div className="integration-story-device"><DeviceFrame><Image src="/assets/screenshots/jewelhire-recruiting-pipeline.webp" alt="JewelHire recruiting pipeline with hiring stages and assessments" width={1271} height={715} unoptimized /></DeviceFrame></div>
          </article>
        </div>
        <p className="integration-subscriptions">JewelLink, CountRetail, and JewelHire are optional integrations with separate subscriptions.</p>
        <div className="integration-cloud integration-strip" aria-label="Integration areas">
          {integrationCloud.map((integration) => {
            const brandClass = integration.startsWith("JewelLink")
              ? "chip-jewel"
              : integration.startsWith("CountRetail")
                ? "chip-count"
                : integration.startsWith("JewelHire")
                  ? "chip-hire"
                : undefined;
            return (
              <span key={integration} className={brandClass}>
                {integration}
              </span>
            );
          })}
        </div>
        <div className="section-actions">
          <Link className="button button-secondary" href="/#ecosystem">
            Explore the JewelLink System
          </Link>
        </div>
      </section>

      <section className="section-white migration-section" id="migration" aria-labelledby="migration-title">
        <div className="migration-intro">
          <p className="eyebrow">Moving to Linkd</p>
          <h2 id="migration-title">A guided move from your current system.</h2>
          <p>
            We review your current workflows and data, map the records your
            store needs, validate them with your team, and support the first
            live sale. Timing and scope depend on the source system and data.
          </p>
        </div>
        <ol className="migration-steps">
          <li><span>01</span><strong>Discover</strong><p>Review your current system, workflows, and data.</p></li>
          <li><span>02</span><strong>Prepare</strong><p>Map and clean the records your store depends on.</p></li>
          <li><span>03</span><strong>Validate</strong><p>Confirm data and workflows with your team.</p></li>
          <li><span>04</span><strong>Launch</strong><p>Go live with guided onboarding and real support.</p></li>
        </ol>
      </section>

      <section className="dark-band" aria-labelledby="specialty-title">
        <p className="eyebrow">Built for luxury jewelry retail</p>
        <h2 id="specialty-title">Built for the way luxury jewelry actually moves.</h2>
        <div className="dark-band-chips" aria-label="Store types">
          {specialtyChips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </section>

      <section className="section-light trial-pricing-section" id="pricing" aria-labelledby="pricing-title">
        <div className="section-copy">
          <p className="eyebrow">Simple pricing for jewelry stores</p>
          <h2 id="pricing-title">Try Linkd in your store’s rhythm.</h2>
          <p>Start with a three-day demo account. Explore your counter, customer, service, and inventory workflows, then continue automatically for <OfferPrice /> per month per location.</p>
          <div className="trial-steps">
            <p><strong>Create your demo account</strong><span>Choose your locations and add a card securely through Stripe.</span></p>
            <p><strong>Explore for three days</strong><span>Get to know the workflows your jewelry team uses every day.</span></p>
            <p><strong>Continue automatically</strong><span>Your subscription starts automatically after three days. Cancel anytime in Manage billing.</span></p>
          </div>
          <Link className="trial-text-link" href="/#early-access">Prefer a personal walkthrough? Book a demo</Link>
        </div>
        <PricingCard />
      </section>

      <section className="section-white faq-section">
        <div className="section-copy">
          <p className="eyebrow">Quick answers</p>
          <h2>The essentials.</h2>
        </div>
        <div className="faq-grid">
          {faqItems.map((item) => (
            <article className="faq-card" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="early-access-section" id="early-access">
        <div className="release-panel">
          <div className="release-copy">
            <p className="eyebrow">Book a demo</p>
            <h2>See Linkd run a real day at the counter.</h2>
            <p>
              Show us your processor, your workflows, and the system you are
              leaving. We will map the Linkd path from counter to close.
            </p>
            <div className="release-signals">
              {demoSignals.map((signal) => (
                <span key={signal}>{signal}</span>
              ))}
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
