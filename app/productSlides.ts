import type { ProductSlide } from "./components/ProductSlider";
import { seoLandingPages } from "./seoLandingPages";

export const productSlides: ProductSlide[] = [
  {
    id: "jewelry-pos", label: "POS", eyebrow: "Jewelry POS and store management",
    title: "Run the whole store. Keep every sale connected.",
    description: "Linkd is jewelry-specific POS and store-management software for sales, payments, balances, services, inventory, and reporting—one operating system from the counter through the back office.",
    image: "/assets/screenshots/linkd-pos-cart-demo-v2.webp",
    alt: "Linkd POS showing Matthew Jones, four jewelry and service lines, the customer profile sidebar, and a green Complete button for $24,664.76",
    width: 1817, height: 866,
    highlights: ["Point of sale", "Financing and customer balances", "Repairs and services", "Secure inventory"],
  },
  {
    id: "crm", label: "CRM", eyebrow: "A full CRM, built for jewelers",
    title: "One connected CRM. Every relationship in view.",
    description: "Customer history, conversations, opportunities, bridal preferences, and timepiece wishlists give your whole team the context to make the next moment personal.",
    image: "/assets/demo-ui/04-crm-clienteling.webp",
    alt: "Linkd CRM client profile with populated KPI cards, contact information, preferences, and life events",
    width: 1860, height: 1486,
    highlights: ["Customer history", "SMS and follow-up", "Bridal preferences", "Timepiece wishlists"],
  },
  {
    id: "inventory", label: "Inventory", eyebrow: "Jewelry inventory, connected",
    title: "Know every piece. From arrival to sale.",
    description: "Open an item to see its photo, price, availability, location, and history. Keep the details your team needs in one clear view.",
    image: "/assets/screenshots/linkd-inventory.webp",
    alt: "Linkd inventory with a diamond stud earrings detail modal showing price, stock, location, vendor, and item history",
    width: 1800, height: 1200,
    highlights: ["Item details", "Live availability", "Store locations", "Movement history"],
  },
  {
    ...fromPage("repairs", "Repairs"),
    alt: "Linkd repair detail modal for Emma Parker with jewelry intake photos, requested work, tasks, pricing, assigned jeweler, and promised date",
  },
];

function fromPage(key: keyof typeof seoLandingPages, label: string): ProductSlide {
  const page = seoLandingPages[key];
  return { id: page.slug, label, eyebrow: page.eyebrow, title: page.title, description: page.description, image: page.image, alt: page.imageAlt, width: 1800, height: 1200, highlights: page.proof };
}
