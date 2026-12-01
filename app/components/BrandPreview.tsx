import styles from "./BrandPreview.module.css";

export type BrandPreviewKind = "jewelhire" | "countretail" | "reporting";
const applicants = [
  ["EL", "Elena Wren", "Sales Associate", "Applied", "Not sent", "—", "Nov 28"],
  ["OR", "Owen Vale", "Sales Associate", "JewelCert", "Sent", "—", "Nov 28"],
  ["MN", "Mira North", "Sales Associate", "Interview", "Completed", "Luxury Advisor", "Nov 27"],
  ["TB", "Theo Birch", "Bench Jeweler", "JewelCert profile", "Completed", "Master Craftsman", "Nov 27"],
  ["IH", "Iris Hale", "Store Manager", "Hired", "Completed", "Team Leader", "Nov 26"],
  ["LF", "Leo Finch", "Sales Associate", "Review complete", "Completed", "Client Specialist", "Nov 25"],
];

export default function BrandPreview({ kind }: { kind: BrandPreviewKind }) {
  const hiring = kind === "jewelhire";
  const reporting = kind === "reporting";
  const brand = hiring ? "JewelHire" : reporting ? "Linkd" : "COUNT RETAIL AI";
  const nav = hiring ? ["HIRING", "Dashboard", "Pipeline", "Applicants", "Jobs", "Public page", "Interviews", "Cert invitations", "JEWELCERT", "Sent & results", "Team map", "Assessments", "Courses", "TEAM", "Team", "Roster", "Training Center"] : reporting ? ["REPORTS", "Overview", "Sales", "Customers", "Inventory", "Services", "Balances", "Locations"] : ["Dashboard", "Traffic", "Feed performance", "Associates", "Audience", "Reports", "Settings", "Support"];
  return <div className={styles.screen} role="img" aria-label={`${brand} ${hiring ? "hiring pipeline" : reporting ? "reporting" : "traffic dashboard"} with fictional Hawthorne Jewelers demo data`} data-fictional-preview={kind}>
    <div className={styles.canvas} aria-hidden="true">
      <header className={styles.header}><strong className={styles.brand}>◇ {brand}</strong><b>Hawthorne Jewelers · Downtown ⌄</b><span className={styles.demo}>Fictional demo data</span><span className={styles.avatar}>AB</span><span>Avery Brooks</span></header>
      <aside className={styles.sidebar}>{nav.map(label=><div key={label} className={label === (hiring ? "Pipeline" : reporting ? "Overview" : "Traffic") ? styles.active : label === label.toUpperCase() ? styles.group : ""}>{label}</div>)}</aside>
      <div className={styles.main}>
        <div className={styles.title}><div><h2>{hiring ? "Pipeline" : reporting ? "Store performance" : "Traffic overview"}</h2><p>{hiring ? "Your store’s applicants — follow each next step, assessment, and interview." : "One connected view across your demo locations."}</p></div><span className={styles.primary}>{hiring ? "↗ Send JewelCert" : "All locations ⌄"}</span></div>
        {hiring ? <>
          <div className={styles.filters}>{["All 6", "Applied 1", "JewelCert 1", "Profile 1", "Interview 1", "Hired 1"].map(t=><span key={t}>{t}</span>)}</div>
          <div className={styles.search}>⌕ Search applicants… <span>JewelCert: all ⌄ &nbsp; Fit: all ⌄</span></div>
          <div className={styles.table}><table><thead><tr>{["Applicant", "Role", "Stage", "JewelCert", "Profile", "Last activity"].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{applicants.map(([initials,name,role,stage,cert,profile,date])=><tr key={name}><td><div className={styles.person}><i>{initials}</i><div><b>{name}</b><small>Demo applicant</small></div></div></td><td>{role}</td><td><span className={styles.tag}>{stage}</span></td><td><span className={cert === "Completed" ? styles.complete : styles.tag}>{cert}</span></td><td>{profile}</td><td>{date} &nbsp; ›</td></tr>)}</tbody></table><footer>6 fictional applicants · Illustrative hiring data only</footer></div>
        </> : <>
          <div className={styles.kpis}>{(reporting ? [["Net sales", "$42,680"], ["Transactions", "28"], ["Average ticket", "$1,524"], ["Open repairs", "16"]] : [["Store visits", "1,284"], ["Conversion", "24.8%"], ["Average visit", "12m 36s"], ["Locations", "3"]]).map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong><span>Sample data · This week</span></div>)}</div>
          <div className={styles.chart}><div><h3>{reporting ? "Sales by day" : "Store traffic by day"}</h3><span>This week · Demo activity</span></div><div className={styles.bars}>{[42,66,55,84,72,96,62].map((h,i)=><div key={i}><i style={{height:`${h}%`}}/><span>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>)}</div></div>
          <div className={styles.table}><table><thead><tr><th>Location</th><th>Visits</th><th>Transactions</th><th>Conversion</th><th>Sales</th></tr></thead><tbody>{[["Downtown","528","131","24.8%","$18,640"],["Lakeside","412","106","25.7%","$14,820"],["Uptown","344","81","23.5%","$9,220"]].map(row=><tr key={row[0]}>{row.map(cell=><td key={cell}>{cell}</td>)}</tr>)}</tbody></table><footer>Hawthorne Jewelers · Fictional stores and illustrative metrics</footer></div>
        </>}
      </div>
    </div>
  </div>;
}
