import Image from "next/image";

const brands = [
  ["Buyers Intelligence Group", "big"],
  ["CardPointe", "cardpointe"], ["Stripe", "stripe"], ["Dejavoo", "dejavoo"],
  ["Sage", "sage"], ["QuickBooks", "quickbooks"], ["JewelLink CRM", "jewellink"],
  ["CountRetail AI", "countretail"], ["JewelHire", "jewelhire"],
  ["TracTech RFID", "rfid"], ["Shopify", "shopify"], ["RapNet", "rapnet"],
  ["Avalara", "avalara"], ["Open API", "api"],
];

export default function IntegrationBrands() {
  return <ul className="integration-brands" aria-label="Integration areas">
    {brands.map(([name, key]) => <li key={key}>
      {key === "rfid" ? <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><rect x="7" y="16" width="22" height="22" rx="4"/><path d="M18 23h8m-8 7h8M31 15a10 10 0 0 1 0 15M36 9a18 18 0 0 1 0 27" strokeLinecap="round"/><circle cx="13" cy="24" r="1"/></svg>
        : key === "api" ? <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16 13-11 11 11 11m16-22 11 11-11 11M28 7l-8 34"/></svg>
        : key === "big" ? <b className="integration-big" aria-hidden="true">BIG</b>
        : <Image src={`/assets/integration-brands/${key}.webp`} alt="" width={120} height={48} unoptimized />}
      <span>{name}</span>{key === "rapnet" && <small>Planning</small>}
    </li>)}
  </ul>;
}
