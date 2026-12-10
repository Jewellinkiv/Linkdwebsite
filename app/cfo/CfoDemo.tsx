"use client";
import { useId, useState, type CSSProperties } from "react";
import { associateTotals, calculateBreakEven, contributionMargin, demoCompact, demoMoney, monthlyFixedCosts, sampleAssociates, sampleMonths } from "./demo-data";
import styles from "./CfoDemo.module.css";

type DemoKind = "break-even" | "associate-roi" | "operating-margin";
const percent = (value: number) => `${value.toFixed(1)}%`;

function DemoHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <header className={styles.heading}><div><h3>{title}</h3><p>{subtitle}</p></div><span className={styles.badge}>Demo data</span></header>;
}
function Metric({ label, value, negative = false }: { label: string; value: string; negative?: boolean }) {
  return <div className={styles.metric}><dt>{label}</dt><dd className={negative ? styles.negative : undefined}>{value}</dd></div>;
}

export function OperatingMarginDemo() {
  const [selected, setSelected] = useState(9);
  const [measure, setMeasure] = useState<"margin" | "profit">("margin");
  const chartId = useId();
  const current = sampleMonths[selected];
  const isMargin = measure === "margin";
  const min = isMargin ? -15 : -40_000;
  const max = isMargin ? 25 : 140_000;
  const ticks = isMargin ? [25, 15, 5, -5, -15] : [140_000, 100_000, 50_000, 0, -40_000];
  const y = (value: number) => (max - value) / (max - min) * 210;
  const x = (index: number) => 12 + index / 11 * 576;
  const values = sampleMonths.map(row => isMargin ? row.margin : row.operatingProfit);
  const points = values.map((value, index) => `${x(index)},${y(value)}`).join(" ");
  return <section className={styles.demo} aria-label="Operating margin illustration">
    <DemoHeading title="Monthly operating performance" subtitle="An illustrative year · Fictional store" />
    <dl className={styles.metrics}><Metric label={`${current.month} net sales`} value={demoCompact(current.sales)} /><Metric label="Operating profit" value={demoCompact(current.operatingProfit)} negative={current.operatingProfit < 0} /><Metric label="Operating margin" value={percent(current.margin)} negative={current.margin < 0} /></dl>
    <div className={styles.chartControls}><div className={styles.toggle} role="group" aria-label="Chart measure"><button type="button" aria-pressed={isMargin} onClick={() => setMeasure("margin")}>Margin %</button><button type="button" aria-pressed={!isMargin} onClick={() => setMeasure("profit")}>Profit $</button></div><label className={styles.monthPicker}><span>Month</span><select aria-label="Select demo month" value={selected} onChange={event => setSelected(Number(event.target.value))}>{sampleMonths.map((row, index) => <option key={row.month} value={index}>{row.month}</option>)}</select></label></div>
    <div className={styles.chart}>
      <div className={styles.plot}>
        <div className={styles.lossArea} style={{ top: `${y(0) / 210 * 100}%` }} />
        {ticks.map(tick => <div className={styles.gridLine} key={tick} style={{ top: `${y(tick) / 210 * 100}%` }}><span>{isMargin ? `${tick}%` : tick === 0 ? "$0" : demoCompact(tick)}</span></div>)}
        <div className={styles.zeroLine} style={{ top: `${y(0) / 210 * 100}%` }}><span>Break-even</span></div>
        <svg viewBox="0 0 600 210" preserveAspectRatio="none" role="img" aria-label={`Monthly operating ${isMargin ? "margin" : "profit"}, fictional data.`}>
          <title>{`${isMargin ? "Operating margin" : "Operating profit"} through an illustrative year`}</title>
          <polyline points={points} fill="none" stroke="#2a63a0" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        {values.map((value, index) => <button key={sampleMonths[index].month} type="button" className={styles.point} style={{ left: `${x(index) / 600 * 100}%`, top: `${y(value) / 210 * 100}%`, "--point-color": value < 0 ? "#b33c49" : "#14826a" } as CSSProperties} aria-label={`${sampleMonths[index].month}: ${isMargin ? percent(value) : demoMoney(value)}`} aria-pressed={selected === index} onClick={() => setSelected(index)} />)}
        <div className={styles.monthLabels}>{sampleMonths.map((row, index) => <span key={row.month} className={index % 2 ? styles.alternateMonth : undefined} style={{ left: `${x(index) / 600 * 100}%` }}>{row.month.slice(0, 3)}</span>)}</div>
      </div>
    </div>
    <p className={styles.chartSummary} aria-live="polite"><strong>{current.month}:</strong> {demoMoney(current.grossProfit)} gross profit − {demoMoney(monthlyFixedCosts)} operating expenses = <strong>{demoMoney(current.operatingProfit)} operating {current.operatingProfit < 0 ? "loss" : "profit"}</strong>.</p>
    <details className={styles.dataDetails}><summary>View generated monthly data</summary><div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Generated monthly financial data"><table id={chartId}><caption>Fictional store · Illustrative year</caption><thead><tr><th scope="col">Month</th><th scope="col">Sales</th><th scope="col">Operating profit</th><th scope="col">Margin</th></tr></thead><tbody>{sampleMonths.map(row => <tr key={row.month}><th scope="row">{row.month}</th><td>{demoMoney(row.sales)}</td><td>{demoMoney(row.operatingProfit)}</td><td>{percent(row.margin)}</td></tr>)}</tbody></table></div></details>
  </section>;
}

export function BreakEvenDemo() {
  const [fixedCosts, setFixedCosts] = useState(monthlyFixedCosts);
  const [margin, setMargin] = useState(contributionMargin * 100);
  const result = calculateBreakEven(fixedCosts, margin);
  const scale = Math.max(result.revenue, result.requiredSales) * 1.1;
  return <section className={styles.demo} aria-label="Break-even illustration">
    <DemoHeading title="Find your break-even point" subtitle="October scenario · Fictional store" />
    <dl className={styles.metrics}><Metric label="Break-even sales" value={demoCompact(result.requiredSales)} /><Metric label="Monthly sales" value={demoCompact(result.revenue)} /><Metric label="Operating profit" value={demoCompact(result.operatingProfit)} negative={result.operatingProfit < 0} /></dl>
    <div className={styles.bars} role="img" aria-label={`Monthly sales ${demoMoney(result.revenue)}, break-even sales ${demoMoney(result.requiredSales)}.`}>
      {[{label:"Monthly sales",value:result.revenue,color:"#2b5493"},{label:"Break-even sales",value:result.requiredSales,color:"#b3975a"}].map(row => <div className={styles.barRow} key={row.label}><div><span>{row.label}</span><strong>{demoMoney(row.value)}</strong></div><div className={styles.barTrack}><span style={{ width: `${row.value / scale * 100}%`, background: row.color }} /></div></div>)}
    </div>
    <p className={`${styles.safety} ${result.safety < 0 ? styles.below : ""}`} aria-live="polite">{result.safety >= 0 ? "Above" : "Below"} break-even by <strong>{demoMoney(Math.abs(result.revenue - result.requiredSales))}</strong><span>Margin of safety: {percent(result.safety)}</span></p>
    <fieldset className={styles.scenario}><legend>Try a different cost picture</legend><label><span>Monthly fixed costs <strong>{demoMoney(fixedCosts)}</strong></span><input type="range" min={60_000} max={132_000} step={3_000} value={fixedCosts} aria-label="Monthly fixed costs" aria-valuetext={demoMoney(fixedCosts)} onChange={event => setFixedCosts(Number(event.target.value))} /></label><label><span>Contribution margin <strong>{margin}%</strong></span><input type="range" min={28} max={56} step={1} value={margin} aria-label="Contribution margin" aria-valuetext={`${margin}%`} onChange={event => setMargin(Number(event.target.value))} /></label></fieldset>
    <p className={styles.modelNote}>Illustrative model: fixed costs ÷ contribution margin. Adjustments affect this example only.</p>
  </section>;
}

export function AssociateRoiDemo() {
  const [selected, setSelected] = useState(0);
  const current = sampleAssociates[selected];
  return <section className={styles.demo} aria-label="Sales associate ROI illustration">
    <DemoHeading title="The contribution behind each sale" subtitle="October · Fictional associates" />
    <dl className={styles.metrics}><Metric label="Team gross profit" value={demoCompact(associateTotals.grossProfit)} /><Metric label="Compensation" value={demoCompact(associateTotals.compensation)} /><Metric label="Team ROI" value={`${(associateTotals.grossProfit / associateTotals.compensation).toFixed(2)}×`} /></dl>
    <p className={styles.chartLabel}>Gross profit per dollar of compensation</p>
    <div className={styles.associates} role="group" aria-label="Choose a fictional associate">{sampleAssociates.map((row, index) => <button key={row.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={styles.associate}><span className={styles.avatar} aria-hidden="true">{row.name.split(" ").map(part=>part[0]).join("")}</span><span className={styles.associateBar}><span>{row.name}</span><span className={styles.barTrack}><span style={{ width: `${row.roi / 6 * 100}%` } as CSSProperties} /></span></span><strong>{row.roi.toFixed(2)}×</strong></button>)}</div>
    <div className={styles.associateDetail} aria-live="polite"><p><strong>{current.name}</strong><span>{demoMoney(current.sales)} net sales</span></p><dl><div><dt>Gross profit</dt><dd>{demoMoney(current.grossProfit)}</dd></div><div><dt>Compensation</dt><dd>{demoMoney(current.compensation)}</dd></div><div><dt>GP after pay</dt><dd>{demoMoney(current.contribution)}</dd></div></dl></div>
    <p className={styles.modelNote}>ROI = gross profit ÷ compensation. Contribution after pay is before other store expenses.</p>
  </section>;
}
export default function CfoDemo({ kind }: { kind: DemoKind }) {
  if (kind === "break-even") return <BreakEvenDemo />;
  if (kind === "associate-roi") return <AssociateRoiDemo />;
  return <OperatingMarginDemo />;
}
