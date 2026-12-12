const testimonials = [
  {
    name: "Alisha Feller Cornett",
    store: "Cornett’s Jewelry",
    context: "On working in one platform",
    quote: "None of this bouncing back and forth between multiple systems.",
  },
  {
    name: "Alston Shipley",
    store: "Shipley’s Jewelry",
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
        {testimonials.map(({ name, store, context, quote }) => (
          <figure key={name}>
            <p className="linkd-testimonial-context">{context}</p>
            <blockquote><p>“{quote}”</p></blockquote>
            <figcaption><strong>{name}</strong><span>{store}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
