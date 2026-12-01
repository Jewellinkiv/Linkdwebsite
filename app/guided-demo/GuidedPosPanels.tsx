"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./guided-demo.module.css";

const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

function DemoDialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; }, [onClose]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const panel = dialog.current;
    panel?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); close.current(); }
      if (event.key !== "Tab" || !panel) return;
      const nodes = [...panel.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),[tabindex="0"]')];
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panel)) { event.preventDefault(); first.focus(); }
    }
    panel?.addEventListener("keydown", key);
    return () => { panel?.removeEventListener("keydown", key); previous?.focus(); };
  }, []);
  return <div className={styles.modernDialogBackdrop}><section className={styles.modernDialog} ref={dialog} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}><header><div><small>GUIDED DEMO · SAMPLE DATA</small><h2>{title}</h2></div><button type="button" aria-label={`Close ${title}`} onClick={onClose}>×</button></header>{children}</section></div>;
}

export function GuidedCustomerPanel({ name, phone, selected, notes, wishlist, services = 1 }: { name: string; phone: string; selected: boolean; notes: string; wishlist: string; services?: number }) {
  const [profileOpen, setProfileOpen] = useState(false);
  return <aside className={`${styles.salePanel} ${styles.modernCustomer}`}>
    <h2>♙ &nbsp; Customer</h2>
    {selected ? <>
      <div className={styles.modernCustomerIdentity}><span>{name.split(" ").map(x=>x[0]).join("")}</span><strong>{name}</strong></div>
      <div className={styles.modernCustomerButtons}><button type="button" onClick={()=>setProfileOpen(true)}>CRM</button><button type="button" onClick={()=>setProfileOpen(true)}>♙ Profile</button></div>
      <p className={styles.modernCustomerContact}>☎ {phone}<br />⌖ 24 Linden Lane, Fairview, IL 60000</p>
      <div className={styles.modernCustomerCounts}><span>Wishlist <b>1</b></span><span>Services <b>{services}</b></span><span>Pickup <b>0</b></span></div>
      <details className={styles.modernService}><summary><strong>⚒ Services &amp; pickup</strong><small>0 ready · {services} total {services === 1 ? "job" : "jobs"}</small></summary><p>{services ? "Ring inspection · In progress · Bench 2" : "No open service jobs."}</p></details>
      <details className={styles.modernNotes}><summary><strong>▤ Notes</strong><small>Preferences &amp; milestones</small></summary><p>{notes}</p></details>
      <details className={styles.modernWishlist}><summary><strong>♡ Wishlist</strong><small>1 saved item</small></summary><p>{wishlist}</p></details>
      <dl className={styles.modernBalances}><div><dt>House Account</dt><dd>$0.00</dd></div><div><dt>Layaway</dt><dd>$0.00</dd></div><div><dt>Store Credit</dt><dd>$0.00</dd></div></dl>
    </> : <p className={styles.modernCustomerContact}>Select a customer to connect the sale.</p>}
    {profileOpen && <DemoDialog title={`${name} · Customer profile`} onClose={()=>setProfileOpen(false)}>
      <p className={styles.modernProfileTabs}>Overview · Contact · Activity · Services · Wishlist · Opportunities</p>
      <h3>Relationship at a glance</h3><div className={styles.modernProfileKpis}>{[["Last purchase","Nov 12, 2026"],["Net spend","$12,480.00"],["Open services",String(services)],["Layaways","0"],["Appointments","1"],["House account","$0.00"]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
      <h3>About this customer</h3><p>{notes}</p><h3>Wishlist</h3><p>{wishlist}</p><p>{phone} · Sample customer information</p>
    </DemoDialog>}
  </aside>;
}

export function GuidedQuickActions() {
  return <section className={`${styles.salePanel} ${styles.saleQuickActions}`}><h2 className={styles.modernPanelHeading}>ϟ Quick Actions</h2><div>{[["↔","Trade / Buy"],["♡","Add to Wishlist"],["⌗","Pickup"],["▱","Ship to Customer"],["⚖","Make Payment"],["•••","More actions"]].map(([icon,label])=><button key={label} type="button" disabled title="Explore this feature in your Linkd trial"><span aria-hidden="true">{icon}</span>{label}</button>)}</div></section>;
}

export function GuidedPayment({ customer, amount, enabled, tendered, onTender, onComplete, remaining = 0 }: { customer: string; amount: number; enabled: boolean; tendered: boolean; onTender: () => void; onComplete: () => void; remaining?: number }) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  return <>
    <section className={`${styles.salePanel} ${styles.salePayment} ${styles.modernPayment}`}>
      <h2 className={styles.modernPanelHeading}>▭ Payment</h2>
      <div className={styles.modernPaymentTotal}><span>Total</span><strong>{money(amount)}</strong></div>
      <button type="button" data-pos-guide-target={enabled && !checkoutOpen ? "true" : undefined} disabled={!enabled} className={enabled ? styles.guidedTarget : undefined} onClick={()=>setCheckoutOpen(true)}>▭ &nbsp; Complete</button>
      {remaining > 0 && <p>{money(remaining)} remains due on the service.</p>}
      <p>{enabled ? "Ready for checkout. No real payment will be taken." : "Add an item or service to get started."}</p><small>Completed this session: 0</small>
    </section>
    {checkoutOpen && <DemoDialog title="Checkout" onClose={()=>setCheckoutOpen(false)}>
      <p>{customer}</p><div className={styles.modernCheckoutGrid}>
        <section><h3>1. Choose payment method</h3><div className={styles.modernMethodTabs}><button type="button" aria-pressed="true">Credit card</button><span>Demo Visa •••• 4242</span></div><h3>2. Payment amount</h3><label>Payment amount<input readOnly value={money(amount)} /></label><p>Sample payment only. This walkthrough does not charge a card.</p><button type="button" className={styles.modernCheckoutPrimary} disabled={tendered} onClick={onTender}>{tendered ? "Payment added" : `Add payment · ${money(amount)}`}</button></section>
        <section className={styles.modernCheckoutSummary}><h3>Sale summary</h3><dl><div><dt>Total</dt><dd>{money(amount)}</dd></div><div><dt>Tendered</dt><dd>{money(tendered ? amount : 0)}</dd></div><div><dt>Balance</dt><dd>{money(tendered ? 0 : amount)}</dd></div></dl>{tendered && <p>✓ Visa •••• 4242 · {money(amount)}</p>}{remaining > 0 && <p>Service balance after deposit: {money(remaining)}</p>}</section>
      </div><footer><button type="button" onClick={()=>setCheckoutOpen(false)}>Back to sale</button><button type="button" data-pos-guide-target={tendered ? "true" : undefined} disabled={!tendered} className={styles.modernCheckoutPrimary} onClick={()=>{setCheckoutOpen(false);onComplete();}}>Complete Sale</button></footer>
    </DemoDialog>}
  </>;
}
