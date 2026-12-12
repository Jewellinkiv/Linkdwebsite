"use client";
import { advertisingAllowed, trackEngagement } from "../../integrations/meta-pixel.mjs";


import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import CustomStory from "./CustomStory";
import CustomerStory from "./CustomerStory";
import InvoiceAiStory from "./InvoiceAiStory";
import InventoryManagementStory from "./InventoryManagementStory";
import InventorySecurityStory from "./InventorySecurityStory";
import MakeSaleStory from "./MakeSaleStory";
import OwnerStory from "./OwnerStory";
import RepairStory from "./RepairStory";
import styles from "./guided-demo.module.css";

type DemoProfile = {
  name: string;
  storeName: string;
  email?: string;
};

type GuidedDemoChooserProps = {
  initialWorkflow?: string;
  initialProfile?: DemoProfile | null;
  suiteAccess?: boolean;
};

type Workflow = {
  id: string;
  code: string;
  area: string;
  title: string;
  description: string;
  duration: string;
  steps: number;
  tone: "blue" | "violet" | "aqua" | "gold" | "navy" | "rose";
  recommended?: boolean;
};

const workflows: Workflow[] = [
  {
    id: "make-a-sale",
    code: "POS",
    area: "Sales",
    title: "Make a sale",
    description:
      "Select a client, add a serialized item, tender payment, and review the receipt.",
    duration: "3 min",
    steps: 5,
    tone: "blue",
    recommended: true,
  },
  {
    id: "repair-management",
    code: "SVC",
    area: "Services",
    title: "Repair intake & management",
    description:
      "Document the piece, collect a deposit and move the job toward pickup.",
    duration: "4 min",
    steps: 8,
    tone: "violet",
  },
  {
    id: "custom-management",
    code: "CST",
    area: "Services",
    title: "Custom intake & management",
    description:
      "Capture the idea, budget, approvals and milestones for a custom project.",
    duration: "4 min",
    steps: 8,
    tone: "rose",
  },
  {
    id: "invoice-ai",
    code: "AI",
    area: "Inventory entry",
    title: "AI invoice import",
    description:
      "Upload a vendor invoice and review the item drafts created by Vision AI.",
    duration: "3 min",
    steps: 6,
    tone: "aqua",
  },
  {
    id: "inventory-management",
    code: "INV",
    area: "Inventory",
    title: "Inventory entry & management",
    description:
      "Receive, serialize, price, tag, locate and manage jewelry inventory.",
    duration: "4 min",
    steps: 7,
    tone: "navy",
  },
  {
    id: "customer-story",
    code: "CRM",
    area: "CRM",
    title: "Know the customer",
    description:
      "See purchases, services, wishlist, balances and follow-up opportunities.",
    duration: "3 min",
    steps: 6,
    tone: "blue",
  },
  {
    id: "owner-story",
    code: "OWN",
    area: "Owner view",
    title: "Run the day as an owner",
    description:
      "Review Office closeout, sales, benchmarking, service workload, and inventory aging.",
    duration: "4 min",
    steps: 7,
    tone: "gold",
  },
  {
    id: "inventory-security",
    code: "SEC",
    area: "Security",
    title: "Resolve a security exception",
    description:
      "Open a scheduled case count, investigate a missing piece, and physically verify its return.",
    duration: "4 min",
    steps: 8,
    tone: "navy",
  },
];

const navItems = [
  "POS",
  "CRM",
  "Services",
  "Inventory",
  "Accounting",
  "Reports",
  "Finance",
  "Office",
  "Settings",
  "Help",
];

const liveWorkflowIds = new Set([
  "make-a-sale",
  "repair-management",
  "custom-management",
  "invoice-ai",
  "inventory-management",
  "inventory-security",
  "customer-story",
  "owner-story",
]);

const PROGRESS_STORAGE_KEY = "linkd-guided-demo-progress-v1";

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}

export default function GuidedDemoChooser({
  initialWorkflow,
  initialProfile = null,
}: GuidedDemoChooserProps) {
  const profile = initialProfile;
  const [selectedId, setSelectedId] = useState(workflows.find((workflow) => workflow.id === initialWorkflow)?.id ?? workflows[0].id);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [activeWorkflow, setActiveWorkflow] = useState<string | null>(initialWorkflow && liveWorkflowIds.has(initialWorkflow) ? initialWorkflow : null);
  const [serviceWorkspaceActive, setServiceWorkspaceActive] = useState(false);
  const [ownerArea, setOwnerArea] = useState<"Office" | "Reports">("Reports");
  const [exploredIds, setExploredIds] = useState<string[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [progressLoaded, setProgressLoaded] = useState(false);

  const selectedWorkflow = useMemo(
    () => workflows.find((workflow) => workflow.id === selectedId) ?? workflows[0],
    [selectedId],
  );
  const activeNavItem = activeWorkflow === "owner-story"
    ? ownerArea
    : activeWorkflow === "customer-story"
    ? "CRM"
    : activeWorkflow === "invoice-ai"
    || activeWorkflow === "inventory-management"
    || activeWorkflow === "inventory-security"
    ? "Inventory"
    : serviceWorkspaceActive
      ? "Services"
      : "POS";

  useEffect(() => {
    const restoreProgress = window.setTimeout(() => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) || "{}") as {
          exploredIds?: unknown;
          completedIds?: unknown;
        };
        const validIds = new Set(workflows.map((workflow) => workflow.id));
        const readIds = (value: unknown) => Array.isArray(value)
          ? value.filter((id): id is string => typeof id === "string" && validIds.has(id))
          : [];
        setExploredIds(readIds(saved.exploredIds));
        setCompletedIds(readIds(saved.completedIds));
      } catch {
        window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
      } finally {
        setProgressLoaded(true);
      }
    }, 0);

    return () => window.clearTimeout(restoreProgress);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({ exploredIds, completedIds }),
    );
  }, [completedIds, exploredIds, progressLoaded]);

  useEffect(() => {
    if (!activeWorkflow) return;
    let visibleSeconds = 0;
    let interacted = false;
    const interaction = (event: Event) => {
      if (advertisingAllowed() && event.target instanceof Element &&
          event.target.closest('[data-guided-workflow] button, [data-guided-workflow] input, [data-guided-workflow] select')) {
        interacted = true;
      }
    };
    const timer = window.setInterval(() => {
      if (!advertisingAllowed()) { visibleSeconds = 0; interacted = false; return; }
      if (!document.hidden && document.hasFocus()) visibleSeconds++;
      if (visibleSeconds >= 30 && interacted) trackEngagement("LinkdDemoEngaged", activeWorkflow);
    }, 1000);
    document.addEventListener("click", interaction);
    document.addEventListener("input", interaction);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("click", interaction);
      document.removeEventListener("input", interaction);
    };
  }, [activeWorkflow]);

  function markExplored(workflowId: string) {
    trackEngagement("ViewContent", workflowId);
    setExploredIds((current) => current.includes(workflowId) ? current : [...current, workflowId]);
  }

  function selectWorkflow(workflow: Workflow) {
    setSelectedId(workflow.id);
    setConfirmedId(null);

    if (liveWorkflowIds.has(workflow.id)) {
      markExplored(workflow.id);
      if (workflow.area === "Services") setServiceWorkspaceActive(false);
      setActiveWorkflow(workflow.id);
    }
  }

  function launchSelectedWorkflow() {
    if (liveWorkflowIds.has(selectedWorkflow.id)) {
      markExplored(selectedWorkflow.id);
      if (selectedWorkflow.area === "Services") setServiceWorkspaceActive(false);
      setActiveWorkflow(selectedWorkflow.id);
      return;
    }

    setConfirmedId(selectedWorkflow.id);
  }

  function completeWorkflow(workflowId: string) {
    trackEngagement("LinkdDemoEngaged", workflowId);
    trackEngagement("LinkdDemoComplete", workflowId);
    markExplored(workflowId);
    setCompletedIds((current) =>
      current.includes(workflowId) ? current : [...current, workflowId],
    );
  }

  function exitWorkflow() {
    setActiveWorkflow(null);
    setServiceWorkspaceActive(false);
    setOwnerArea("Reports");
  }

  return (
    <main className={styles.demoPage} data-guided-workflow-active={Boolean(activeWorkflow)}>
      <header className={styles.posHeader}>
        <Link className={styles.logo} href="/" aria-label="Linkd home">
          <span className={styles.logoCrop}>
            <Image
              src="/assets/brand/linkd-logo-main.webp"
              alt="Linkd"
              width={1200}
              height={721}
              priority
              unoptimized
            />
          </span>
        </Link>

        <nav className={styles.posNav} aria-label="Linkd demo navigation">
          {navItems.map((item) => (
            <span
              className={
                item === activeNavItem
                  ? styles.activeNav
                  : undefined
              }
              key={item}
            >
              {item}
            </span>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <span className={styles.demoPill}>
            {activeWorkflow ? (
              serviceWorkspaceActive
                || activeWorkflow === "invoice-ai"
                || activeWorkflow === "inventory-management"
                || activeWorkflow === "inventory-security" ? (
                <>Park / Resume <em>0</em></>
              ) : (
                <><b aria-hidden="true">Ⅱ</b> Park / Resume <em>0</em></>
              )
            ) : (
              <><i aria-hidden="true" /> Guided Demo</>
            )}
          </span>
          <span className={styles.headerIdentity}>
            <small>DEMO STORE</small>
            <strong>{profile?.storeName || "Hawthorne Jewelers"}</strong>
          </span>
          <span className={styles.headerIdentity}>
            <small>MY PORTAL</small>
            <strong>{profile?.name || "Avery Brooks"}</strong>
          </span>
          <Link className={styles.exitButton} href="/">
            Exit demo
          </Link>
        </div>
      </header>

      <div className={styles.mobileHeaderNote}>
        <span>Guided Demo</span>
        <strong>{profile?.storeName || "Hawthorne Jewelers"}</strong>
      </div>

      <div data-guided-workflow={activeWorkflow || undefined}>
      {activeWorkflow === "make-a-sale" ? (
        <MakeSaleStory
          storeName={profile?.storeName || "Hawthorne Jewelers"}
          associateName={profile?.name || "Avery Brooks"}
          onComplete={() => completeWorkflow("make-a-sale")}
          onExit={exitWorkflow}
        />
      ) : activeWorkflow === "repair-management" ? (
        <RepairStory
          onComplete={() => completeWorkflow("repair-management")}
          onBenchChange={setServiceWorkspaceActive}
          onExit={exitWorkflow}
        />
      ) : activeWorkflow === "custom-management" ? (
        <CustomStory
          onComplete={() => completeWorkflow("custom-management")}
          onExit={exitWorkflow}
          onWorkspaceChange={setServiceWorkspaceActive}
        />
      ) : activeWorkflow === "invoice-ai" ? (
        <InvoiceAiStory
          onComplete={() => completeWorkflow("invoice-ai")}
          onExit={exitWorkflow}
        />
      ) : activeWorkflow === "inventory-management" ? (
        <InventoryManagementStory
          onComplete={() => completeWorkflow("inventory-management")}
          onExit={exitWorkflow}
        />
      ) : activeWorkflow === "inventory-security" ? (
        <InventorySecurityStory
          onComplete={() => completeWorkflow("inventory-security")}
          onExit={exitWorkflow}
        />
      ) : activeWorkflow === "customer-story" ? (
        <CustomerStory
          onComplete={() => completeWorkflow("customer-story")}
          onExit={exitWorkflow}
        />
      ) : activeWorkflow === "owner-story" ? (
        <OwnerStory
          onAreaChange={setOwnerArea}
          onComplete={() => completeWorkflow("owner-story")}
          onExit={exitWorkflow}
        />
      ) : (
      <div className={styles.workspace}>
        <aside className={styles.sideColumn} aria-label="Your demo information">
          <section className={styles.panel}>
            <p className={styles.panelLabel}>YOUR DEMO</p>
            <div className={styles.profileCard}>
              <span className={styles.avatar} aria-hidden="true">
                {profile?.name.slice(0, 1).toUpperCase() || "L"}
              </span>
              <div>
                <strong>
                  {profile ? `Welcome, ${firstName(profile.name)}` : "Welcome to Linkd"}
                </strong>
                <span>{profile?.storeName || "Interactive product tour"}</span>
              </div>
            </div>
            <p>No signup needed. Explore with sample data.</p>
            <Link className={styles.outlineButton} href="/schedule-demo">
              Talk through your store with us
            </Link>
            <Link className={styles.outlineButton} href="/suite-demo#tour-heading" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">
              Explore all product tours
            </Link>
            <div className={styles.divider} />
            <div className={styles.progressHeading}>
              <span>WORKFLOWS EXPLORED</span>
              <strong>{exploredIds.length} / {workflows.length}</strong>
            </div>
            <div
              className={styles.progressTrack}
              aria-label={`${exploredIds.length} workflows explored`}
            >
              <span style={{ width: `${Math.max(4, (exploredIds.length / workflows.length) * 100)}%` }} />
            </div>
          </section>

          <section className={`${styles.panel} ${styles.guidePanel}`}>
            <p className={styles.panelLabel}>HOW IT WORKS</p>
            <ol>
              <li>
                <span>1</span>
                <p><strong>Choose a workflow</strong>Start with what matters to your store.</p>
              </li>
              <li>
                <span>2</span>
                <p><strong>Follow the guide</strong>Complete each step with sample data.</p>
              </li>
              <li>
                <span>3</span>
                <p><strong>See the connection</strong>Watch Linkd update the whole record.</p>
              </li>
            </ol>
          </section>
        </aside>

        <section className={`${styles.panel} ${styles.workflowPanel}`}>
          <div className={styles.workflowHeader}>
            <div>
              <p className={styles.panelLabel}>GUIDED WORKFLOWS</p>
              <h1>What would you like to do?</h1>
              <p>Choose a real jewelry-store workflow. You can explore the others anytime.</p>
            </div>
            <span className={styles.sampleBadge}>Sample data only</span>
          </div>

          <div className={styles.workflowGrid}>
            {workflows.map((workflow) => (
              <button
                aria-pressed={selectedId === workflow.id}
                className={`${styles.workflowCard} ${styles[workflow.tone]}`}
                key={workflow.id}
                onClick={() => selectWorkflow(workflow)}
                type="button"
              >
                <span className={styles.workflowTopline}>
                  <span className={styles.workflowCode}>{workflow.code}</span>
                  <span>{workflow.area}</span>
                  {workflow.recommended ? (
                    <span className={styles.recommendedTag}>Recommended</span>
                  ) : null}
                  {completedIds.includes(workflow.id) ? (
                    <span className={styles.completedTag}>Completed</span>
                  ) : exploredIds.includes(workflow.id) ? (
                    <span className={styles.startedTag}>In progress</span>
                  ) : null}
                </span>
                <strong>{workflow.title}</strong>
                <p>{workflow.description}</p>
                <span className={styles.workflowMeta}>
                  <span>{workflow.duration}</span>
                  <span>{workflow.steps} guided steps</span>
                  <i aria-hidden="true">→</i>
                </span>
              </button>
            ))}
          </div>
        </section>

        <aside className={styles.sideColumn} aria-label="Selected workflow">
          <section className={`${styles.panel} ${styles.selectedPanel}`}>
            <p className={styles.panelLabel}>SELECTED WORKFLOW</p>
            <span className={`${styles.selectedCode} ${styles[selectedWorkflow.tone]}`}>
              {selectedWorkflow.code}
            </span>
            <h2>{selectedWorkflow.title}</h2>
            <p>{selectedWorkflow.description}</p>
            <dl>
              <div>
                <dt>ESTIMATED TIME</dt>
                <dd>{selectedWorkflow.duration}</dd>
              </div>
              <div>
                <dt>GUIDED STEPS</dt>
                <dd>{selectedWorkflow.steps}</dd>
              </div>
            </dl>
            <button
              className={styles.primaryButton}
              type="button"
              onClick={launchSelectedWorkflow}
            >
              {completedIds.includes(selectedWorkflow.id)
                ? "Review guided tour"
                : exploredIds.includes(selectedWorkflow.id)
                  ? "Continue guided tour"
                : selectedWorkflow.id === "make-a-sale"
                ? "Start guided sale"
                : selectedWorkflow.id === "repair-management"
                  ? "Start guided repair"
                : selectedWorkflow.id === "custom-management"
                  ? "Start guided custom job"
                : selectedWorkflow.id === "invoice-ai"
                  ? "Start guided invoice import"
                : selectedWorkflow.id === "inventory-management"
                  ? "Start guided inventory entry"
                : selectedWorkflow.id === "inventory-security"
                  ? "Start guided case count"
                : selectedWorkflow.id === "customer-story"
                  ? "Start customer story"
                : selectedWorkflow.id === "owner-story"
                  ? "Start owner review"
                : confirmedId === selectedWorkflow.id
                  ? "Workflow selected"
                  : "Choose this workflow"}
              <span aria-hidden="true">→</span>
            </button>
            <p className={styles.selectedNote} aria-live="polite">
              {selectedWorkflow.id === "make-a-sale"
                ? "Opens the guided Linkd sale workspace."
                : selectedWorkflow.id === "repair-management"
                  ? "Opens the guided Linkd repair intake and service bench."
                : selectedWorkflow.id === "custom-management"
                  ? "Opens the guided Linkd custom intake, approval, and production handoff."
                : selectedWorkflow.id === "invoice-ai"
                  ? "Opens the guided Linkd invoice upload, AI review, and inventory handoff."
                : selectedWorkflow.id === "inventory-management"
                  ? "Opens the guided Linkd item entry, tagging, placement, and movement history."
                : selectedWorkflow.id === "inventory-security"
                  ? "Opens the guided Linkd case scan, variance review, and audit resolution."
                : selectedWorkflow.id === "customer-story"
                  ? "Opens the guided Linkd customer profile, connected history, wishlist, and follow-up opportunity."
                : selectedWorkflow.id === "owner-story"
                  ? "Opens the guided Linkd Office closeout and Reports review across sales, stores, services, and inventory."
                : confirmedId === selectedWorkflow.id
                ? `${selectedWorkflow.title} is ready. Its guided steps are coming next.`
                : "You can change workflows at any time."}
            </p>
          </section>

          <section className={`${styles.panel} ${styles.quickPanel}`}>
            <p className={styles.panelLabel}>QUICK START</p>
            {workflows.slice(0, 3).map((workflow) => (
              <button
                key={workflow.id}
                onClick={() => selectWorkflow(workflow)}
                type="button"
              >
                <span className={`${styles.miniCode} ${styles[workflow.tone]}`}>
                  {workflow.code}
                </span>
                <span>{workflow.title}</span>
                <i aria-hidden="true">›</i>
              </button>
            ))}
          </section>
        </aside>
      </div>
      )}

      </div>
    </main>
  );
}
