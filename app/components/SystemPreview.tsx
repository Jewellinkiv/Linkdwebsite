import CrmPreview from "./CrmPreview";
import Image from "next/image";
import styles from "./SystemPreview.module.css";

export type PreviewWorkflow = "pos" | "crm" | "clients" | "inventory" | "repairs" | "service-intake" | "service-pickup" | "inbox" | "webchat" | "timepieces";

// Read-only marketing scenes. Navigation follows Linkd's navCatalog; every record is fictional.
const navigation = {
  crm: ["Clients", "Client analytics", "Duplicate Review", "Client Reports", "Inbox", "Messages", "Text to pay", "Follow-ups & appointments", "Opportunities", "Forms", "New form", "Reporting", "Follow-up"],
  inventory: ["Items", "Inventory", "Add Inventory Item", "Categories", "Vendors", "Receive Vendor Invoice", "Receive Special Orders", "Purchase Orders", "Operations", "Count Schedules", "Transfers", "Tags", "RFID", "Item security", "Locations", "Case scans and counts", "Audit trail"],
  repairs: ["Overview", "Services", "Repairs", "Custom", "Watch Repairs", "Clean & Check", "Appraisals", "Job statuses", "Intake Queue", "Bench Work", "Ready for Pickup", "QC Review", "Needs Approval", "Catalog", "Service SKUs"],
};
const groupLabels = new Set(["Client analytics", "Inbox", "Opportunities", "Inventory", "Operations", "Tags", "Item security", "Services", "Job statuses", "Catalog"]);
const clients = [
  ["EP", "Emma Parker", "(202) 555-0142", "Bridal appointment", "Downtown", "$7,240"],
  ["JL", "Jordan Lee", "(202) 555-0143", "Anniversary pendant", "Downtown", "$2,560"],
  ["TR", "Taylor Reed", "(202) 555-0144", "Repair pickup", "Uptown", "$1,180"],
  ["CB", "Casey Blake", "(202) 555-0145", "Timepiece wishlist", "Uptown", "$12,900"],
  ["NP", "Noah Parker", "(202) 555-0188", "Wedding bands", "Downtown", "$980"],
  ["MC", "Mia Chen", "(202) 555-0146", "Diamond earrings", "Uptown", "$4,440"],
];
const items = [
  ["RNG-4821", "Oval diamond solitaire · 1.20 ct", "14K yellow gold", "Bridal Case 3", "In stock", "$12,400"],
  ["EAR-2290", "Diamond stud earrings · 0.75 ctw", "14K white gold", "Diamond Case 1", "In stock", "$3,850"],
  ["BRC-1742", "Sapphire tennis bracelet", "14K white gold", "Color Case 2", "In stock", "$6,450"],
  ["WAT-0087", "Steel automatic timepiece", "Stainless steel", "Watch Case 1", "Reserved", "$4,150"],
  ["NKC-1205", "Diamond pendant · 0.50 ct", "18K yellow gold", "Diamond Case 2", "In stock", "$2,850"],
  ["RNG-4930", "Halo engagement setting", "Platinum", "Bridal Case 1", "On memo", "$3,800"],
];

export default function SystemPreview({ workflow }: { workflow: PreviewWorkflow }) {
  if (workflow === "inbox" || workflow === "webchat" || workflow === "timepieces") return <CrmPreview scene={workflow} />;
  const service = workflow === "repairs" || workflow.startsWith("service-");
  const area = workflow === "pos" ? "POS" : workflow === "inventory" ? "Inventory" : service ? "Services" : "CRM";
  const nav = workflow === "pos" ? [] : navigation[service ? "repairs" : workflow === "inventory" ? "inventory" : "crm"];
  return <div className={styles.screen} role="img" aria-label={`Linkd ${area} preview with fictional Hawthorne Jewelers demo data`}>
    <div className={styles.canvas} aria-hidden="true">
      <div className={styles.topbar}>
        <strong className={styles.logo}><span className={styles.logoCrop}><Image src="/assets/brand/linkd-logo-main.webp" alt="" width={1200} height={721} unoptimized /></span></strong>
        <div className={styles.topnav}>{["POS", "CRM", "Services", "Inventory", "Accounting", "Reports", "Office", "Settings"].map(label => <span className={label === area ? styles.selected : ""} key={label}>{label}</span>)}</div>
        {workflow === "pos" && <span className={styles.posHoldResume} data-pos-hold-resume><svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true"><rect x="1" y="1" width="4" height="14" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="9" y="1" width="4" height="14" rx="1" stroke="currentColor" strokeWidth="1.3"/></svg>Hold / Resume <b>0</b></span>}
        <div className={styles.store}><small>HAWTHORNE JEWELERS</small><b>Downtown</b></div><span className={styles.avatar}>AB</span>
      </div>
      <div className={styles.workspace}>
        {nav.length > 0 && <div className={styles.sidebar}><small>{area.toUpperCase()}</small>{nav.map((label, i) => <div key={label} className={groupLabels.has(label) ? styles.group : i === 0 ? styles.activeNav : ""}>{label}</div>)}<span className={styles.demo}>Demo data</span></div>}
        <div className={`${styles.main} ${workflow === "pos" ? styles.posMain : ""}`}>
          {workflow === "pos" ? <Pos /> : workflow === "crm" || workflow === "clients" ? <Customers /> : workflow === "inventory" ? <Inventory /> : workflow === "service-intake" ? <ServiceIntake /> : workflow === "service-pickup" ? <ServicePickup /> : <Repairs />}
        </div>
      </div>
      {workflow === "crm" && <CustomerProfile />}
      {workflow === "inventory" && <InventoryDetails />}
      {workflow === "repairs" && <RepairDetails />}
    </div>
  </div>;
}

function CustomerProfile() {
  const kpis = [
    ["purchase", "LAST PURCHASE", "Nov 18, 2026", "6 purchases · 0 returns", "▣"],
    ["spend", "NET SPEND", "$7,240.00", "Before tax · All locations", "◇"],
    ["services", "OPEN SERVICES", "2", "Prong rebuild · Chain repair", "⚒"],
    ["layaway", "LAYAWAYS", "1", "$1,250.00 remaining", "♧"],
    ["appointments", "OPEN APPOINTMENTS", "1", "Bridal · Saturday at 2:30 p.m.", "▦"],
    ["account", "HOUSE ACCOUNT", "$420.00", "Current balance · In good standing", "▤"],
  ];
  return <div className={styles.profileOverlay} data-client-profile="emma-parker"><div className={styles.profileWindow}>
    <div className={styles.profileHeader}><span className={styles.profileAvatar}>EP</span><div><div className={styles.profileName}><strong>Emma Parker</strong><span>Edit profile</span><b>Active</b></div><p>(202) 555-0142 · emma.parker@example.com</p><p>⌖ 84 Willow Lane, Fairview</p><small>$7,240.00 net spend · Customer since May 2024</small></div><span className={styles.profileClose}>×</span></div>
    <div className={styles.profileTabs}>{["Overview", "Contact", "Activity", "Services", "Wishlist", "Opportunities", "Appointments", "Balances", "Payment methods", "Notes & Alerts", "Messages", "Settings"].map((tab,i)=><span key={tab} className={i===0?styles.profileTabActive:""}>{tab}</span>)}</div>
    <div className={styles.profileBody}><div className={styles.profileIntro}><div><small>CUSTOMER OVERVIEW</small><strong>Relationship at a glance</strong></div><span>Home store: Downtown</span></div>
      <div className={styles.profileKpis}>{kpis.map(([tone,label,value,detail,icon])=><div className={`${styles.profileKpi} ${styles[tone]}`} key={label}><span className={styles.kpiIcon}>{icon}</span><div><small>{label}</small><strong>{value}</strong><p>{detail}</p></div></div>)}</div>
      <div className={styles.profileDetails}><section className={styles.profileInfo}><div className={styles.profileCardTitle}><strong>General information</strong><span>Edit contact details</span></div>{[["Email","emma.parker@example.com"],["Texting number","(202) 555-0142 · Opted in"],["Phone","(202) 555-0142"],["Location","84 Willow Lane, Fairview"]].map(([label,value])=><div className={styles.profileInfoRow} key={label}><span>{label}</span><b>{value}</b></div>)}</section>
      <div className={styles.profileSide}><section className={styles.profileInfo}><div className={styles.profileCardTitle}><strong>About this customer</strong><span>Add a note</span></div><p>Prefers yellow gold and oval diamonds. Bridal budget: $6,000–$8,000. Ring size 6.5. Avery is preparing a selection for Saturday.</p></section><section className={styles.profileInfo}><div className={styles.profileCardTitle}><strong>Life events</strong></div><p><b>Anniversary · December 12</b><br/>Celebrate with Noah Parker · Wedding bands saved to wishlist.</p></section></div></div>
      <div className={styles.profileFoot}><span>Assigned associate: Avery Brooks</span><span>3 wishlist items · 1 open opportunity</span></div>
    </div>
  </div></div>;
}

function Title({ title, subtitle, action }: { title: string; subtitle: string; action: string }) {
  return <div className={styles.title}><div><strong>{title}</strong><p>{subtitle}</p></div><span className={styles.primary}>{action}</span></div>;
}
function Stats({ entries }: { entries: [string,string][] }) {
  return <div className={styles.stats}>{entries.map(([label,value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>;
}
function Customers() {
  return <><Title title="Clients" subtitle="Every customer. One connected relationship." action="+ Add Client" />
    <div className={styles.toolbar}><span>Home store · All home stores</span><span>All non-merged (6)</span><span>Saved Searches</span></div>
    <div className={styles.search}>⌕ &nbsp; Search by name, phone, email, or address…</div>
    <div className={styles.panel}><table><thead><tr>{["Name", "Phone", "Next conversation", "Home store", "Net spend"].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{clients.map(([initials,name,phone,interest,store,spend])=><tr key={name}><td><span className={styles.miniAvatar}>{initials}</span><b>{name}</b></td><td>{phone}</td><td>{interest}</td><td>{store}</td><td><b>{spend}</b></td></tr>)}</tbody></table><div className={styles.tableFoot}>Showing 6 of 6 clients <span>Fictional demo records</span></div></div>
    <div className={styles.connection}><b>Ready for the next conversation</b><span>Purchase history</span><span>Bridal preferences</span><span>Timepiece wishlists</span><span>Follow-ups</span></div>
  </>;
}
function InventoryDetails() {
  return <div className={styles.inventoryOverlay} data-inventory-details="EAR-2290"><div className={styles.inventoryWindow}>
    <div className={styles.inventoryHeader}><div><strong>Diamond stud earrings</strong><p>0.75 ctw · 14K white gold · SKU EAR-2290</p></div><span className={styles.inventoryAvailable}>In stock</span><span className={styles.profileClose}>×</span></div>
    <div className={styles.inventoryBody}>
      <div className={styles.inventorySummary}>
        <div className={styles.inventoryPhoto}><span className={`${styles.jewel} ${styles.jewelryPhoto}`} style={{backgroundPosition:"-259px -208px"}} /><small>Item photo</small></div>
        <div className={styles.inventoryStock}><small>AVAILABILITY</small><strong>Ready to sell</strong><p>In stock since Nov 12</p><span>Verified Nov 28</span></div>
        <div><small>RETAIL PRICE</small><strong>$3,850.00</strong><p>Current selling price</p></div>
        <div><small>LOCATION</small><strong>Downtown</strong><p>Diamond Case 1</p></div>
        <div><small>ON HAND</small><strong>1 pair</strong><p>Owned inventory</p></div>
      </div>
      <div className={styles.inventoryFacts}><div><small>CATEGORY</small><strong>Diamond earrings</strong><p>Stud earrings · Natural diamonds</p></div><div><small>VENDOR</small><strong>Northstar Diamonds</strong><p>Invoice INV-1048 · Received Nov 12</p></div><div><small>ITEM DETAILS</small><strong>Round brilliant · 0.75 ctw</strong><p>14K white gold · Friction backs</p></div></div>
      <section className={styles.inventoryHistory}><div className={styles.inventorySectionTitle}><strong>Item history</strong><span>3 recent events</span></div>
        <div className={styles.inventoryEvent}><span className={styles.inventoryEventDot} /><div><strong>Inventory verified</strong><p>Downtown · Diamond Case 1 · Avery Brooks</p></div><time>Nov 28, 2026</time></div>
        <div className={styles.inventoryEvent}><span className={styles.inventoryEventDot} /><div><strong>Placed in showcase</strong><p>Moved from receiving to Diamond Case 1</p></div><time>Nov 13, 2026</time></div>
        <div className={styles.inventoryEvent}><span className={styles.inventoryEventDot} /><div><strong>Received from vendor</strong><p>Northstar Diamonds · Invoice INV-1048</p></div><time>Nov 12, 2026</time></div>
      </section>
      <section className={styles.inventoryNote}><div className={styles.inventorySectionTitle}><strong>Vendor item note</strong><span>Saved by Avery Brooks</span></div><p>Matched pair checked at receiving. Posts and backs secure. Display with the white-gold diamond collection.</p></section>
      <div className={styles.inventoryFoot}><span>Fictional demo item · Hawthorne Jewelers</span><span className={styles.outline}>View full item history →</span></div>
    </div>
  </div></div>;
}

function Inventory() {
  return <><Title title="Inventory" subtitle="Search, receive, and manage every serialized piece." action="+ Add Inventory" />
    <div className={styles.search}>⌕ &nbsp; Search by item number, description, vendor, or serial…</div>
    <div className={styles.toolbar}>{["All items", "In stock", "Reserved", "On memo", "All stores", "Advanced filters"].map((t,i)=><span className={!i?styles.selected:""} key={t}>{t}</span>)}</div>
    <div className={styles.panel}><table><thead><tr>{["Item", "Description", "Location", "Status", "Retail"].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{items.map(([sku,name,metal,location,status,price])=><tr key={sku}><td><b>{sku}</b></td><td><b>{name}</b><small>{metal}</small></td><td>{location}</td><td><span className={styles.status}>{status}</span></td><td><b>{price}</b></td></tr>)}</tbody></table><div className={styles.tableFoot}>6 demo items <span>Location and movement history stay with the piece</span></div></div>
    <div className={styles.connection}><b>Inventory operations</b><span>Receiving</span><span>Transfers</span><span>Case scans & counts</span><span>Audit trail</span></div>
  </>;
}
function RepairDetails() {
  return <div className={styles.repairOverlay} data-repair-details="R-2041"><div className={styles.repairWindow}>
    <div className={styles.repairHeader}><div><strong>Repair — Emma Parker</strong><p>R-2041 · Oval diamond solitaire · 14K yellow gold</p></div><div className={styles.repairBalance}><small>Balance due · Before tax</small><b>$300.00</b><small>Tax calculated in POS</small></div><div className={styles.repairContact}><b>(202) 555-0142</b><span>Text updates enabled</span></div><span className={styles.outline}>SMS client</span><span className={styles.profileClose}>×</span></div>
    <div className={styles.repairToolbar}><span className={styles.outline}>Alex Morgan ⌄</span><b className={styles.repairProgress}>In progress</b><span className={styles.outline}>Promised &nbsp; Dec 2, 2026</span><span className={styles.outline}>Location: Downtown · Bench 2</span><span className={styles.repairToolbarSpacer}/><span className={styles.outline}>Print job envelope</span><span className={styles.primary}>Complete work</span></div>
    <div className={styles.repairTabs}>{["Work","Estimate","Vendor","Documents","Notes","Activity","Alerts"].map((label,i)=><span key={label} className={i===0?styles.repairTabActive:""}>{label}</span>)}</div>
    <div className={styles.repairBody}>
      <div className={styles.repairMain}>
        <section className={styles.repairCard}><div className={styles.repairCardTitle}><strong>◇ &nbsp; Photos & requested work</strong><span>2 intake photos</span></div><div className={styles.repairWorkOverview}><div className={styles.repairPhotos}><figure><div className={styles.repairPhotoImage}/><figcaption>Intake · Front view</figcaption></figure><figure><div className={`${styles.repairPhotoImage} ${styles.repairPhotoSide}`}/><figcaption>Setting & prongs</figcaption></figure></div><div className={styles.repairRequest}><small>CUSTOMER REQUEST</small><strong>Rebuild two worn prongs and polish the ring.</strong><p>Check the oval diamond’s security. Preserve the existing setting and finish.</p><p><b>Declared value:</b> $8,500.00</p><span>Edit requested work →</span></div></div></section>
        <section className={styles.repairCard}><div className={styles.repairTaskTabs}><span className={styles.primary}>Work Tasks</span><span className={styles.outline}>Parts</span><span className={styles.outline}>Production Time</span></div><div className={styles.repairTaskBody}><div className={styles.repairTaskHeading}><span className={styles.outline}>+ Add task</span><small>Assigned to Alex Morgan</small></div><table><thead><tr><th>Task</th><th>Status</th><th>Price</th></tr></thead><tbody><tr><td><b>Inspect setting & stone security</b><small>Intake check recorded</small></td><td><span className={styles.status}>Done</span></td><td>Included</td></tr><tr><td><b>Rebuild two prongs</b><small>Match existing 14K yellow gold setting</small></td><td><span className={styles.repairProgress}>In progress</span></td><td>$350.00</td></tr><tr><td><b>Polish & final inspection</b><small>Verify stone security before pickup</small></td><td><span className={styles.repairQueued}>Queued</span></td><td>$75.00</td></tr></tbody></table></div></section>
      </div>
      <aside className={styles.repairRail}>
        <section className={styles.repairCard}><div className={styles.repairCardTitle}><strong>Pricing summary</strong></div><div className={styles.repairPricing}><div><span>Current price</span><b>$425.00</b></div><div><span>Amount paid</span><b>$125.00</b></div><div><span>Balance before tax</span><b>$300.00</b></div><p>Payments and tax are handled in POS.</p></div></section>
        <section className={`${styles.repairCard} ${styles.repairJobFacts}`}><div><small>PROMISED DATE</small><b>Dec 2, 2026</b></div><div><small>PRIORITY</small><b>Normal</b></div><div><small>CURRENT CUSTODY</small><b>Downtown · Bench 2</b></div><div><small>ASSIGNED TO</small><b>Alex Morgan</b></div><span>Edit promised date →</span></section>
        <section className={`${styles.repairCard} ${styles.repairUpdate}`}><strong>Latest update</strong><p>Estimate approved. Prong work started; polish and inspection are next.</p><small>Nov 28 · 10:30 a.m. · Alex Morgan</small></section>
      </aside>
    </div>
    <div className={styles.repairFooter}><span>Intake recorded Nov 24, 2026 · Fictional demo job</span><span className={styles.outline}>Close</span></div>
  </div></div>;
}

function Repairs() {
  const jobs = [
    ["R-2041", "Emma Parker", "Prong rebuild & polish", "Oval diamond solitaire", "At bench", "Dec 02", "$425"],
    ["R-2044", "Jordan Lee", "Clasp replacement", "Diamond tennis bracelet", "Awaiting approval", "Dec 03", "$180"],
    ["R-2047", "Taylor Reed", "Ring sizing · 6 to 6.5", "Yellow gold wedding band", "Ready for pickup", "Nov 28", "$85"],
    ["W-1038", "Casey Blake", "Automatic watch service", "Steel dress watch", "In progress", "Dec 08", "$650"],
    ["R-2052", "Mia Chen", "Pearl restringing", "Akoya pearl necklace", "Intake", "Dec 05", "$145"],
  ];
  return <><Title title="Repairs & Services" subtitle="Intake, bench work, and pickup—connected to the customer." action="+ New Service" />
    <Stats entries={[["OPEN JOBS","24"],["AT BENCH","9"],["READY FOR PICKUP","6"],["DUE THIS WEEK","11"]]} />
    <div className={styles.toolbar}><span className={styles.selected}>All jobs</span><span>Repairs</span><span>Custom</span><span>Watch repairs</span><span>My work</span></div>
    <div className={styles.panel}><table><thead><tr>{["Job / Customer", "Service", "Status", "Due", "Estimate"].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{jobs.map(([id,client,job,item,status,due,price])=><tr key={id}><td><b>{id}</b><small>{client}</small></td><td><b>{job}</b><small>{item}</small></td><td><span className={styles.status}>{status}</span></td><td>{due}</td><td>{price}</td></tr>)}</tbody></table></div>
    <div className={styles.connection}><b>Every detail stays together</b><span>Intake photos</span><span>Deposits</span><span>Bench ownership</span><span>Pickup history</span></div>
  </>;
}
function Pos() {
  return <div className={styles.posGrid}>
    <div className={`${styles.panel} ${styles.posCustomer}`} data-pos-customer="matthew-jones">
      <div className={styles.posPanelHeading}><span><svg width="21" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.6"/><path d="M4 22v-3a8 8 0 0 1 16 0v3" stroke="currentColor" strokeWidth="1.6"/></svg></span><strong>Customer</strong></div>
      <div className={styles.posCustomerBody}>
        <div className={styles.posCustomerName}><span className={styles.avatar}>MJ</span><strong>Matthew Jones</strong></div>
        <div className={styles.posProfileActions}><span className={styles.primary}>CRM</span><span className={styles.outline}>Profile</span><span className={styles.outline}>···</span></div>
        <div className={styles.posContact}><p>☎ &nbsp; (202) 555-0174</p><p>⌖ &nbsp; 24 Linden Lane<br /><span>Fairview, IL 60000</span></p></div>
        <div className={styles.posCustomerCounts}><span>Wishlist <b>2</b></span><span>Services <b>1</b></span><span>Pickup <b>1</b></span></div>
        <div className={`${styles.posCustomerSection} ${styles.posServiceSection}`}><div><strong>Services & pickup</strong><small>1 ready · 1 total job</small></div><span>⌄</span></div>
        <div className={`${styles.posCustomerSection} ${styles.posNoteSection}`}><div><strong>Notes</strong><small>Anniversary · February 14</small></div><span>⌄</span></div>
        <div className={`${styles.posCustomerSection} ${styles.posWishlistSection}`}><div><strong>Wishlist</strong><small>Oval solitaire · Wedding band</small></div><span>⌄</span></div>
        <div className={styles.posCustomerBalances}>{[["House account","$0.00"],["Layaway","$0.00"],["Store credit","$250.00"]].map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b></div>)}</div>
      </div>
    </div>
    <div className={`${styles.panel} ${styles.posCart}`}>
      <div className={styles.posCartHeading}><strong>▣ &nbsp; Cart</strong><span className={styles.primary}>+ Add Item</span><span className={styles.outline}>Add Service</span><span className={styles.outline}>⌫</span></div>
      <div className={styles.posCartColumns}><span>LINE</span><span>QTY</span><span>TOTAL</span></div>
      {[["Oval diamond solitaire · 1.20 ct","DEMO-RNG-4821","$12,400.00"],["Diamond stud earrings · 0.75 ctw","DEMO-EAR-2290","$3,850.00"],["Sapphire tennis bracelet","DEMO-BRC-1742","$6,450.00"],["Ring sizing · Service","DEMO-SVC-118","$85.00"]].map(([name,sku,price], index)=><div className={styles.posCartLine} key={sku}><span className={`${styles.jewel} ${styles.jewelryPhoto}`} style={{backgroundPosition:`-259px -${[130,208,280,356][index]}px`}} /><div><b>{name}</b><small>{sku}</small></div><span>1</span><b>{price}</b></div>)}
      <div className={styles.posCartFooter}><div className={styles.posSalesCredit}><small>Sales credit</small><b>Avery Brooks 100%</b></div><div className={styles.posCartTotals}><div><span>Subtotal</span><b>$22,785.00</b></div><div><span>Tax · 8.25%</span><b>$1,879.76</b></div><div><strong>Total</strong><strong>$24,664.76</strong></div></div></div>
    </div>
    <div className={styles.posRightRail}>
      <div className={styles.panel}><div className={styles.posPanelHeading}><span>ϟ</span><strong>Quick Actions</strong></div><div className={styles.posQuickActions}>{[["⇄","Trade / Buy"],["♡","Add to Wishlist"],["⌑","Pickup"],["⇧","Ship to Customer"],["⚖","Make Payment"],["+","More actions"]].map(([icon,label])=><span key={label}><i>{icon}</i><b>{label}</b></span>)}</div></div>
      <div className={`${styles.panel} ${styles.posPayment}`}><div className={styles.posPanelHeading}><span>▤</span><strong>Payment</strong></div><div className={styles.posPaymentBody}><div className={styles.posPaymentTotal}><span>Total</span><strong>$24,664.76</strong></div><div className={styles.posComplete} data-pos-complete><svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true"><rect x="1" y="1" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M2 5h16" stroke="currentColor" strokeWidth="1.5"/></svg>Complete</div><small>Completed this session: 3</small></div></div>
    </div>
  </div>;
}

function ServiceIntake() {
  return <><Title title="Repair intake" subtitle="Emma Parker · Downtown · R-2041" action="Save intake" />
    <div className={styles.toolbar}><span className={styles.selected}>The customer’s piece</span><span>Repair work</span><span>Pricing & promise</span><span>Customer updates</span></div>
    <div className={styles.intakeGrid}>
      <section className={styles.intakeCard}><h3>The customer’s piece</h3><div className={styles.intakePhoto}><span className={styles.intakeRingPhoto} /><div><b>Oval diamond solitaire</b><small>14K yellow gold · Ring size 6.5</small></div></div><dl><dt>Description</dt><dd>Oval center stone with four-prong setting</dd><dt>Condition at intake</dt><dd>Two worn prongs. Light surface scratches on shank.</dd><dt>Customer request</dt><dd>Rebuild worn prongs, check stone security, and polish.</dd></dl><div className={styles.intakeNotice}>Intake image attached · Customer property recorded</div></section>
      <div><section className={styles.intakeCard}><h3>Add repair work</h3><div className={styles.serviceLine}><span>Rebuild two prongs</span><b>$350.00</b></div><div className={styles.serviceLine}><span>Polish & finish</span><b>$75.00</b></div><span className={styles.outline}>+ Add repair task</span></section><section className={styles.intakeCard}><h3>Pricing & promise</h3><div className={styles.serviceLine}><span>Estimate · Before tax</span><b>$425.00</b></div><div className={styles.serviceLine}><span>Promise date</span><b>December 2, 2026</b></div><div className={styles.serviceLine}><span>Assigned jeweler</span><b>Alex Morgan</b></div></section></div>
    </div><section className={styles.intakeUpdates}><div><b>Job options & customer updates</b><p>Text Emma when the repair is ready · (202) 555-0142 · Opted in</p></div><span className={styles.status}>Customer approval recorded</span></section>
  </>;
}
function ServicePickup() {
  return <><Title title="Service job · R-2047" subtitle="Taylor Reed · Ring sizing · Downtown" action="Start pickup" />
    <Stats entries={[["STATUS","Ready"],["PROMISE DATE","Nov 28"],["SERVICE TOTAL","$85.00"],["DEPOSIT","$40.00"]]} />
    <div className={styles.intakeGrid}><section className={styles.intakeCard}><h3>Service summary</h3><dl><dt>Customer’s piece</dt><dd>14K yellow gold wedding band</dd><dt>Completed work</dt><dd>Size ring from 6 to 6.5. Refinish and polish.</dd><dt>Quality check</dt><dd>Size verified · Finish inspected · Alex Morgan</dd><dt>Pickup location</dt><dd>Downtown · Service tray 4</dd></dl><div className={styles.intakeNotice}>Ready for customer pickup</div></section><section className={styles.intakeCard}><h3>Customer updates</h3><div className={styles.jobTimeline}><p><b>Intake recorded</b><small>Nov 24 · Avery Brooks</small></p><p><b>Bench work completed</b><small>Nov 27 · Alex Morgan</small></p><p><b>Quality check passed</b><small>Nov 28 · 9:15 a.m.</small></p><p><b>Pickup notification delivered</b><small>Nov 28 · 9:20 a.m. · Text message</small></p></div><div className={styles.serviceLine}><span>Service balance · Before tax</span><b>$45.00</b></div></section></div>
    <div className={styles.connection}><b>The service stays with the customer</b><span>Intake details</span><span>Work history</span><span>Notifications</span><span>Pickup record</span></div>
  </>;
}
