import Link from "next/link";

export function WorkflowIntroduction() {
  return <>
      <section className="linkd-support-strip" aria-label="A supported start with Linkd">
        <span>White-glove onboarding</span><span>Guided data transfer</span>
        <Link href="#learning">Hands-on learning environment ↗</Link><span>Full training video library</span>
      </section>

      <section className="linkd-outcomes" aria-labelledby="outcomes-title">
        <div className="section-copy">
          <p className="eyebrow">A better day in your store</p>
          <h2 id="outcomes-title">Less chasing details.<br />More time with your customers.</h2>
          <p>Keep the work moving, from the showcase to the back office.</p>
        </div>
        <div className="linkd-outcome-grid">
          {[
            ["01", "Receiving inventory", "Re-entering every line on a vendor invoice", "Review AI-created item drafts before they enter inventory.", "invoice-ai"],
            ["02", "Following a repair", "Searching for notes, deposits, and promised dates", "Keep the piece, the customer, and the work together.", "repair-management"],
            ["03", "Helping a customer", "Piecing together the last conversation", "See purchases, preferences, services, and balances in one profile.", "customer-story"],
          ].map(([number, title, before, after, workflow]) => (
            <article key={number}>
              <span className="linkd-section-number">{number}</span><h3>{title}</h3>
              <p className="linkd-outcome-before">{before}</p>
              <p className="linkd-outcome-after">{after}</p>
              <Link href={`/guided-demo?workflow=${workflow}`} target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Try the walkthrough <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="guided-demo-band" aria-labelledby="guided-demo-title">
        <div className="guided-demo-band-copy">
          <p className="eyebrow">See Linkd in action</p>
          <h2 id="guided-demo-title">Your next system.<br />Already within reach.</h2>
          <p>Make a sale, receive an invoice, or take in a repair. Follow a guided
            walkthrough with sample data and see how the details stay connected.</p>
          <Link className="button button-primary" href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Start the Linkd guided demo</Link>
          <small>No signup. No credit card. Explore at your own pace.</small>
        </div>
        <div className="guided-demo-band-console" aria-label="Available guided product tours">
          <header><span>EXPLORE LINKD</span><strong>Start with your everyday work.</strong></header>
          <div className="linkd-tour-list">
            {[
              ["POS", "Make a sale", "3 min", "make-a-sale"],
              ["AI", "Import a vendor invoice", "3 min", "invoice-ai"],
              ["SVC", "Take in a repair", "4 min", "repair-management"],
              ["INV", "Manage your inventory", "4 min", "inventory-management"],
            ].map(([code, label, duration, workflow]) => (
              <Link key={code} href={`/guided-demo?workflow=${workflow}`} target="_blank" rel="noopener noreferrer" title="Opens in a new tab"><b>{code}</b><span>{label}</span><small>{duration} ↗</small></Link>
            ))}
          </div>
          <footer><i /> Guided workflows · Sample store data</footer>
        </div>
      </section>

  </>;
}

export function LearningAndOnboarding() {
  return <>
      <section className="linkd-learning" id="learning" aria-labelledby="learning-title">
        <div className="linkd-learning-copy">
          <p className="eyebrow">The Linkd learning center</p>
          <h2 id="learning-title">Confidence comes<br />with practice.</h2>
          <p>Give every associate a place to learn. Our learning environment,
            full library of training videos, and guided walkthroughs help your
            team prepare for opening day and keep growing afterward.</p>
          <Link className="button button-primary" href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Try a practice workflow</Link>
          <a className="linkd-learning-link" href="/schedule-demo?intent=onboarding">Ask for a learning center tour ↗</a>
        </div>
        <div className="linkd-learning-board">
          <div className="linkd-learning-board-head"><span>LEARN WITH LINKD</span><span>At your own pace</span></div>
          <h3>A confident team.<br />A smoother start.</h3>
          {[
            ["01", "Watch", "A full library of training videos", "Learn daily workflows and revisit a lesson whenever you need a refresher."],
            ["02", "Practice", "A hands-on learning environment", "Build confidence with sample data before working with your store’s records."],
            ["03", "Follow along", "Guided walkthroughs", "Work through sales, repairs, customer profiles, and inventory step by step."],
            ["04", "Keep learning", "Your team’s learning center", "Bring new hires up to speed and keep practical guidance close at hand."],
          ].map(([number, action, title, copy]) => (
            <article key={number}><span>{number}</span><div><small>{action}</small><h4>{title}</h4><p>{copy}</p></div></article>
          ))}
        </div>
      </section>

      <section className="linkd-onboarding" id="migration" aria-labelledby="migration-title">
        <div className="section-copy">
          <p className="eyebrow">White-glove onboarding</p>
          <h2 id="migration-title">A shorter path to your first sale.</h2>
          <p>One guided plan. Three clear steps. We handle the data transfer with you
            while your team gets comfortable in Linkd’s learning environment.</p>
        </div>
        <ol className="linkd-onboarding-steps">
          <li><span>01 / PLAN</span><h3>Meet your onboarding team.</h3><p>Walk us through your current system. We agree on the records to bring over and a launch plan around your store.</p></li>
          <li><span>02 / TRANSFER + TRAIN</span><h3>Your data moves.<br />Your team gets ready.</h3><p>We guide the export, mapping, and transfer of your data. Your team learns alongside the move with training videos and practice workflows.</p></li>
          <li><span>03 / LAUNCH</span><h3>Open with confidence.</h3><p>Review your inventory, customers, open repairs, and balances together. Go live with personal guidance and keep learning afterward.</p></li>
        </ol>
        <div className="linkd-onboarding-footer"><p>Training and transfer run together to keep things moving. Your launch date is confirmed after we review your source data.</p><a className="button button-primary" href="/schedule-demo?intent=onboarding">Plan your move to Linkd</a></div>
      </section>

  </>;
}
