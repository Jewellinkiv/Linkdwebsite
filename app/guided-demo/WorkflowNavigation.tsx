import { Fragment } from "react";
import styles from "./guided-demo.module.css";

// Labels and groups verified against NextJsConversion main 35e719976 (2026-12-12).
// Only the demonstrated workflow is interactive. This menu provides product context.
const navigation = {
  crm: [
    ["", "Clients"],
    ["Client analytics", "Duplicate Review"],
    ["Client analytics", "Client Reports"],
    ["Inbox", "Inbox"],
    ["Inbox", "Text to pay"],
    ["Inbox", "Follow-ups & appointments"],
    ["Inbox settings", "Webchat"],
    ["Inbox settings", "Templates"],
    ["Inbox settings", "Inbox reports"],
    ["Inbox settings", "Automated messages"],
    ["Opportunities", "Forms"],
    ["Opportunities", "New form"],
    ["Opportunities", "Reporting"],
    ["Opportunities", "Follow-up"]
  ],
  inventory: [
    ["", "Items"],
    ["Inventory", "Add Inventory Item"],
    ["Inventory", "Categories"],
    ["Inventory", "Vendors"],
    ["Inventory", "Receive Vendor Invoice"],
    ["Inventory", "Receive Special Orders"],
    ["Inventory", "Vendor Returns"],
    ["Inventory", "Purchase Orders"],
    ["Inventory", "Website feed"],
    ["Operations", "Count Schedules"],
    ["Operations", "Transfers"],
    ["Operations", "Trade-In Management"],
    ["Tags", "Tags"],
    ["Tags", "Waiting to print"],
    ["Tags", "Printer and tag setup"],
    ["Tags", "RFID"],
    ["Item security", "Locations"],
    ["Item security", "Case scans and counts"],
    ["Item security", "Case scan history"],
    ["Item security", "Missing"],
    ["Item security", "Audit trail"]
  ],
  services: [
    ["", "Overview"],
    ["", "Sent invoices & estimates"],
    ["", "Repairs"],
    ["", "Custom"],
    ["", "Watch Repairs"],
    ["", "Clean & Check"],
    ["", "On Hold Records"],
    ["", "Special Orders"],
    ["", "Appraisals"],
    ["Job statuses", "Overdue"],
    ["Job statuses", "Intake Queue"],
    ["Job statuses", "Bench Work"],
    ["Job statuses", "Ready for Pickup"],
    ["Job statuses", "QC Review"],
    ["Job statuses", "Bulk Custody"],
    ["Job statuses", "Needs Approval"],
    ["Job statuses", "In Progress"],
    ["Catalog", "Service SKUs"]
  ],
  office: [
    ["", "Today"],
    ["Operations", "Store Activity"],
    ["Transactions", "Receipts"],
    ["Transactions", "Commission Management"],
    ["Transactions", "Transaction Management"],
    ["Transactions", "Transactions"],
    ["Finance", "House Accounts"],
    ["Finance", "Installment Loans"],
    ["Finance", "Layaways"],
    ["Finance", "Messages"],
    ["Finance", "Accounting"],
    ["Finance", "Cash Balancing"],
    ["Finance", "Front Control Center"],
    ["Finance", "Front Audit Ledger"],
    ["Finance", "Front Control Policy"],
    ["Cash Office", "Daily Front"],
    ["Cash Office", "Cash Counts"],
    ["Cash Office", "Closeout"],
    ["Recovery", "Recovery Queue"]
  ],
  reports: [
    ["", "All reports"],
    ["Sales", "Sales summary"],
    ["Sales", "End of day"],
    ["Sales", "Sales comparison"],
    ["Sales", "Sales tax"],
    ["Sales", "Shipping"],
    ["Inventory", "Inventory"],
    ["Inventory", "Aged inventory"],
    ["Inventory", "Sales by item"],
    ["Inventory", "Quick turns"],
    ["Inventory", "Transfer movement"],
    ["Services", "Service workload"],
    ["Services", "Job P&L"],
    ["Services", "Special orders"],
    ["Services", "Appraisal activity"],
    ["Services", "Trade activity"],
    ["Services", "Memo payables"],
    ["Customers & marketing", "Customer reports"],
    ["Customers & marketing", "Customer audiences"],
    ["Administration", "Commissions"],
    ["Administration", "Time clock"],
    ["Administration", "Finance exposure"],
    ["Administration", "Deposit liability"],
    ["Administration", "Stored value ledger"],
    ["Administration", "Returns"],
    ["Administration", "Voided sales"],
    ["Administration", "Discounts & overrides"],
    ["More", "Dashboard"],
    ["More", "Store comparison"],
    ["More", "Specialist reports"]
  ]
} as const;

export default function WorkflowNavigation({ area, active }: { area: keyof typeof navigation; active: string }) {
  const entries = navigation[area];
  return <aside className={styles.repairServicesNav}>
    <strong>{area === "crm" ? "CRM" : area.toUpperCase()}</strong>
    <nav aria-label={`${area === "crm" ? "CRM" : area[0].toUpperCase() + area.slice(1)} workspace`}>
      {entries.map(([group, label], index) => <Fragment key={label}>
        {group && group !== entries[index - 1]?.[0] && <small>{group}</small>}
        <span className={label === active ? styles.repairServiceNavActive : undefined} aria-current={label === active ? "page" : undefined}>{label}</span>
      </Fragment>)}
    </nav>
  </aside>;
}
