import Image from "next/image";

const testimonials = [
  {
    name: "Alisha Feller Cornett",
    store: "Cornett & Co. Diamonds and Fine Jewelry",
    logo: "/assets/testimonials/cornett-brand-artwork.jpg",
    logoClass: "linkd-testimonial-logo-cornett",
    logoWidth: 1410,
    logoHeight: 522,
    context: "On working in one platform",
    quote: "It’s a POS/register, accounting software, clienteling management and social messaging hub spot ALL in ONE platform! None of this bouncing back and forth between multiple systems. And to think about the savings on subscriptions with all of those platforms too",
  },
  {
    name: "Alston Shipley",
    store: "Shipley’s Diamonds and Fine Jewelry",
    logo: "/assets/testimonials/shipleys-logo.png",
    logoClass: "linkd-testimonial-logo-shipley",
    logoWidth: 600,
    logoHeight: 300,
    context: "On the connected JewelLink system",
    quote: "From employee training to its integrated CRM and point-of-sale system, this platform brings everything together under one roof, giving us the tools to streamline our operations, elevate the customer experience, and grow our business.",
  },
];

export default function CustomerTestimonials() {
  return (
    <section className="linkd-testimonials" aria-labelledby="testimonials-title">
      <div className="section-copy">
        <p className="eyebrow">From the jewelry community</p>
        <h2 id="testimonials-title">In their own words.</h2>
      </div>
      <div className="linkd-testimonial-grid">
        {testimonials.map(({ name, store, logo, logoClass, logoWidth, logoHeight, context, quote }) => (
          <figure key={name}>
            <div className="linkd-testimonial-brand"><div className={logoClass}><Image src={logo} alt={`${store} logo`} width={logoWidth} height={logoHeight} unoptimized /></div></div>
            <p className="linkd-testimonial-context">{context}</p>
            <blockquote><p>“{quote}”</p></blockquote>
            <figcaption><strong>{name}</strong><span>{store}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
