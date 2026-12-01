"use client";

import { useEffect, useRef, useState } from "react";
import { GuidedCustomerPanel, GuidedPayment, GuidedQuickActions } from "./GuidedPosPanels";
import styles from "./guided-demo.module.css";

type MakeSaleStoryProps = {
  onComplete: () => void;
  onExit: () => void;
  storeName: string;
  associateName: string;
};

const ITEM_PRICE = 495_000;
const TAX_RATE_BPS = 825;

const guideSteps = [
  {
    title: "Select the client",
    instruction:
      "Choose Alexus Jones so this purchase is connected to the right customer record.",
  },
  {
    title: "Open inventory",
    instruction:
      "Use Add Item to find the exact serialized piece without leaving the sale.",
  },
  {
    title: "Add the anniversary band",
    instruction:
      "Add serial LNK-004821. Linkd will reserve this exact piece in the sale draft.",
  },
  {
    title: "Tender the balance",
    instruction:
      "Choose Complete to open Checkout, then add the demo Visa payment and bring the balance to zero.",
  },
  {
    title: "Complete the sale",
    instruction:
      "The balance is zero. Complete the sale to post every connected record together.",
  },
];

function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export default function MakeSaleStory({ onComplete, onExit, storeName, associateName }: MakeSaleStoryProps) {
  const [step, setStep] = useState(0);
  const [postingSummaryOpen, setPostingSummaryOpen] = useState(false);
  const postingSummaryRef = useRef<HTMLElement>(null);

  const hasClient = step >= 1;
  const hasItem = step >= 3;
  const isTendered = step >= 4;
  const isReceipt = step >= 5;
  const subtotal = hasItem ? ITEM_PRICE : 0;
  const tax = Math.round((subtotal * TAX_RATE_BPS) / 10_000);
  const total = subtotal + tax;
  const currentGuide = guideSteps[Math.min(step, guideSteps.length - 1)];

  useEffect(() => {
    if (!isReceipt) return;

    const timer = window.setTimeout(() => setPostingSummaryOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, [isReceipt]);

  useEffect(() => {
    if (postingSummaryOpen) postingSummaryRef.current?.focus();
  }, [postingSummaryOpen]);

  function finishSale() {
    if (step !== 4) return;
    setPostingSummaryOpen(false);
    setStep(5);
    onComplete();
  }

  function restartSale() {
    setPostingSummaryOpen(false);
    setStep(0);
  }

  return (
    <section className={styles.saleStory} aria-label="Guided Make a Sale workflow">
      <div className={styles.saleGuide} aria-live="polite">
        <div className={styles.saleGuideProgress}>
          <span>{isReceipt ? "STORY COMPLETE" : `STEP ${step + 1} OF 5`}</span>
          <div><i style={{ width: `${(Math.min(step, 5) / 5) * 100}%` }} /></div>
        </div>
        <div className={styles.saleGuideCopy}>
          <strong>{isReceipt ? "Receipt created" : currentGuide.title}</strong>
          <p>
            {isReceipt
              ? "Sale S-10428 is complete. Your receipt is ready and the connected records have posted."
              : currentGuide.instruction}
          </p>
        </div>
        <div className={styles.saleGuideActions}>
          <span>Guided Demo · Sample Data</span>
          <button type="button" onClick={onExit}>Choose workflows</button>
          <button type="button" onClick={restartSale}>Restart</button>
        </div>
      </div>

      {isReceipt ? (
        <SaleReceipt
          storeName={storeName}
          associateName={associateName}
          onChooseWorkflow={onExit}
          postingSummaryOpen={postingSummaryOpen}
          postingSummaryRef={postingSummaryRef}
          total={total}
        />
      ) : (
      <div className={styles.saleWorkspace}>
      <GuidedCustomerPanel name="Alexus Jones" phone="(202) 555-0142" selected={hasClient} notes="Anniversary in December. Prefers white gold and understated settings." wishlist="Diamond anniversary band" />

        <section className={`${styles.salePanel} ${styles.saleCartPanel}`}>
          <header className={styles.saleCartHeader}>
            <div>

              <h1>Cart</h1>
            </div>
            <div>
              <button
                className={step === 1 ? styles.guidedTarget : ""}
                disabled={step !== 1}
                onClick={() => setStep(2)}
                type="button"
              >
                <span aria-hidden="true">＋</span> Add Item
              </button>
              <button
                disabled
                type="button"
              >
                <span aria-hidden="true">⌁</span> Add Service
              </button>
            </div>
          </header>

          <div className={styles.saleCartBody}>
            {hasItem ? (
              <div className={styles.saleLines}>
                <article>
                  <span className={styles.saleLineThumb}>AB</span>
                  <div>
                    <small>ANNIVERSARY BANDS</small>
                    <strong>14K White Gold Diamond Anniversary Band</strong>
                    <p>Style AB-750-WG · Serial LNK-004821 · Size 7 · 0.75 ctw</p>
                    <span className={styles.reservedTag}>Reserved in draft</span>
                  </div>
                  <strong>{money(ITEM_PRICE)}</strong>
                </article>
              </div>
            ) : (
              <div className={styles.saleEmptyCart}>
                <span aria-hidden="true">▢</span>
                <strong>Cart is empty</strong>
                <p>Add items or services to get started.</p>
              </div>
            )}
          </div>

          <footer className={styles.saleTotals}>
            <dl>
              <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
              <div><dt>Tax</dt><dd>{money(tax)}</dd></div>
              <div><dt>Total</dt><dd>{money(total)}</dd></div>
            </dl>
          </footer>
        </section>

        <aside className={styles.saleRightColumn}>
          <GuidedQuickActions />

          <GuidedPayment customer="Alexus Jones" amount={total} enabled={hasItem} tendered={isTendered} onTender={() => setStep(4)} onComplete={finishSale} />
        </aside>
      </div>
      )}

      {step === 0 ? (
        <PickerDialog
          eyebrow="CLIENT SEARCH"
          title="Select Client"
          search="Alexus Jones"
          onClose={onExit}
        >
          <button autoFocus className={styles.salePickerResult} onClick={() => setStep(1)} type="button">
            <span>AJ</span>
            <p><strong>Alexus Jones</strong><small>C-10491 · (202) 555-0142 · Returning customer</small></p>
            <i>Choose →</i>
          </button>
        </PickerDialog>
      ) : null}

      {step === 2 ? (
        <PickerDialog
          eyebrow="INVENTORY SEARCH"
          title="Add Item"
          search="LNK-004821"
          onClose={() => setStep(1)}
        >
          <button autoFocus className={styles.salePickerResult} onClick={() => setStep(3)} type="button">
            <span>AB</span>
            <p>
              <strong>14K White Gold Diamond Anniversary Band</strong>
              <small>Serial LNK-004821 · Bridal Case 02 · Available</small>
            </p>
            <i>{money(ITEM_PRICE)} &nbsp; Add →</i>
          </button>
        </PickerDialog>
      ) : null}

    </section>
  );
}

function SaleReceipt({
  storeName,
  associateName,
  onChooseWorkflow,
  postingSummaryOpen,
  postingSummaryRef,
  total,
}: {
  storeName: string;
  associateName: string;
  onChooseWorkflow: () => void;
  postingSummaryOpen: boolean;
  postingSummaryRef: React.RefObject<HTMLElement | null>;
  total: number;
}) {
  return (
    <div className={styles.saleReceiptStage}>
      <article className={styles.saleReceipt} aria-label="Sale S-10428 receipt">
        <header>
          <div><span aria-hidden="true">L</span><strong>Linkd</strong></div>
          <p>SALE RECEIPT</p>
          <small>{storeName} · Demo store</small>
        </header>
        <div className={styles.saleReceiptMeta}>
          <p><span>Sale</span><strong>S-10428</strong></p>
          <p><span>Date</span><strong>August 28, 2026 · 3:42 PM</strong></p>
          <p><span>Associate</span><strong>{associateName}</strong></p>
          <p><span>Customer</span><strong>Alexus Jones · C-10491</strong></p>
        </div>
        <div className={styles.saleReceiptLine}>
          <div>
            <strong>14K White Gold Diamond Anniversary Band</strong>
            <span>Style AB-750-WG · Serial LNK-004821 · Qty 1</span>
          </div>
          <strong>{money(ITEM_PRICE)}</strong>
        </div>
        <dl className={styles.saleReceiptTotals}>
          <div><dt>Subtotal</dt><dd>{money(ITEM_PRICE)}</dd></div>
          <div><dt>Tax · 8.25%</dt><dd>{money(total - ITEM_PRICE)}</dd></div>
          <div><dt>Total</dt><dd>{money(total)}</dd></div>
          <div><dt>Visa •••• 4242</dt><dd>{money(total)}</dd></div>
          <div><dt>Balance</dt><dd>$0.00</dd></div>
        </dl>
        <footer>
          <strong>Thank you, Alexus.</strong>
          <p>Sale complete · Receipt R-10428</p>
          <div><button type="button">Print receipt</button><button type="button">Email receipt</button></div>
        </footer>
      </article>

      {!postingSummaryOpen ? (
        <p className={styles.salePostingStatus} aria-live="polite">Posting connected records…</p>
      ) : (
        <div className={styles.salePostingBackdrop}>
          <section
            aria-labelledby="sale-posted-title"
            aria-modal="true"
            className={styles.salePostingModal}
            ref={postingSummaryRef}
            role="dialog"
            tabIndex={-1}
          >
            <span className={styles.saleCompleteMark} aria-hidden="true">✓</span>
            <p>SALE COMPLETE</p>
            <h2 id="sale-posted-title">Everything posted together.</h2>
            <strong>Sale S-10428 · {money(total)} · Visa •••• 4242</strong>
            <ul>
              <li><span>✓</span><p><strong>Customer updated</strong>Purchase added to Alexus Jones’s history.</p></li>
              <li><span>✓</span><p><strong>Inventory updated</strong>Serial LNK-004821 changed from reserved to sold.</p></li>
              <li><span>✓</span><p><strong>Payment recorded</strong>{money(total)} added to today’s Visa reconciliation.</p></li>
              <li><span>✓</span><p><strong>Owner reporting updated</strong>Daily sales increased by {money(total)}.</p></li>
            </ul>
            <button autoFocus type="button" onClick={onChooseWorkflow}>Choose another workflow</button>
          </section>
        </div>
      )}
    </div>
  );
}

function PickerDialog({
  eyebrow,
  title,
  search,
  onClose,
  children,
}: {
  eyebrow: string;
  title: string;
  search: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.salePickerBackdrop}>
      <section aria-label={title} aria-modal="true" className={styles.salePicker} role="dialog">
        <header>
          <div><p>{eyebrow}</p><h2>{title}</h2></div>
          <button aria-label={`Close ${title}`} onClick={onClose} type="button">×</button>
        </header>
        <label>
          Search
          <input readOnly value={search} />
        </label>
        <div className={styles.salePickerResults}>{children}</div>
      </section>
    </div>
  );
}
