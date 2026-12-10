import { OperatingMarginDemo } from "../cfo/CfoDemo";
import Link from "next/link";
import styles from "../cfo/cfo.module.css";

export default function CfoSection() {
  return <section className={styles.homeSection} id="linkd-cfo" aria-labelledby="cfo-home-title">
    <div className={styles.homeInner}>
      <div className={styles.homeCopy}>
        <p className={styles.eyebrow}>The Owner’s Box · Linkd CFO</p>
        <h2 id="cfo-home-title">Manage profitability.<br /><em>All year long.</em></h2>
        <p>Move beyond maximizing inventory. Bring your latest available financial information into focus with break-even analysis, sales associate ROI, operating-margin trends, and expense management.</p>
        <ul className={styles.homeHighlights}><li>Break-even analysis</li><li>Associate ROI</li><li>Operating margin</li></ul>
        <Link className={styles.primaryButton} href="/cfo">Explore Linkd CFO</Link>
      </div>
      <figure className={styles.homeFigure}>
        <OperatingMarginDemo />
        <figcaption>Illustrative operating margin · Generated fictional data</figcaption>
      </figure>
    </div>
  </section>;
}
