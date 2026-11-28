import ProductSlider from "./ProductSlider";
import { crmSlides } from "../crmSlides";
import DeviceFrame from "./DeviceFrame";

export function CustomerJourney() {
  return <>
    <section className="journey-intro" id="platform" aria-labelledby="journey-title">
      <div className="journey-intro-copy">
      <p className="eyebrow">The connected CRM for jewelry retail</p>
      <h2 id="journey-title">One connected CRM.<br />Every relationship in view.</h2>
      <p>Customer history, conversations, sales opportunities, bridal preferences, and timepiece wishlists—connected so your whole team can make the next moment personal.</p>
      <nav className="journey-nav" aria-label="Explore the customer journey"><a href="#crm">Explore your CRM</a><a href="#product">Run the store</a></nav>
      </div>
      <div className="showroom-pair" aria-label="Connected client list and shared inbox">
        <figure><DeviceFrame kind="ipad-landscape" preview="clients" /><figcaption>Know the person.</figcaption></figure>
        <figure><DeviceFrame kind="ipad-landscape" preview="inbox" /><figcaption>Keep the conversation connected.</figcaption></figure>
      </div>
    </section>
    <ProductSlider slides={crmSlides} variant="crm" />
  </>;
}
