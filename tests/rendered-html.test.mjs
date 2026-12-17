import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  return request(path, {
    headers: { accept: "text/html" },
  });
}

async function request(path = "/", init = {}, runtimeEnv = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(path.startsWith("https://") ? path : `http://localhost${path}`, init),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
      ...runtimeEnv,
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function pngSize(path) {
  const buffer = await readFile(new URL(path, import.meta.url));
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

test("server-renders the Linkd landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Luxury jewelry POS software/i);
  assert.match(html, /href="#main-content"/i);
  assert.match(html, /id="main-content"/i);
  assert.match(html, /tabindex="-1"/i);
  assert.match(html, /Skip to content/i);
  assert.match(html, /Book a Demo/i);
  assert.match(html, /jewelry-specific POS and store-management software/i);
  assert.match(html, /JewelLink CRM/i);
  assert.match(html, /linkd-pos-cart-demo-v2\.webp/i);
  assert.match(html, /Linkd POS showing Matthew Jones, four jewelry and service lines/i);
  assert.match(html, /Run the whole store\. Keep every/i);
  assert.match(html, /one operating system from the counter through the back office/i);
  assert.match(html, /href="\/suite-demo"/i);
  assert.match(html, /Explore Linkd with sample data/i);
  assert.match(html, /href="\/suite-demo"[^>]*>\s*See the System/i);
  assert.match(html, /See Linkd in action/i);
  assert.match(html, /One connected system/i);
  assert.match(html, /Care for every piece/i);
  assert.match(html, /Receivables/i);
  assert.match(html, /Service workflows/i);
  assert.match(html, /Inventory movement/i);
  assert.match(html, /Every part of your store, connected/i);
  assert.match(html, /Clienteling, conversations, notifications, Google reviews/i);
  assert.match(html, /Payments/i);
  assert.match(html, /Service bench/i);
  assert.match(html, /Give your team a shared view of the customer/i);
  assert.match(html, /Linkd POS preview with fictional Hawthorne Jewelers demo data/i);
  assert.match(html, /Linkd Inventory preview with fictional Hawthorne Jewelers demo data/i);
  assert.match(html, /Linkd Services preview with fictional Hawthorne Jewelers demo data/i);
  assert.match(html, /CountRetail/i);
  assert.doesNotMatch(html, /Connect the tools your jewelry store uses/i);
  assert.match(html, /Buyers Intelligence Group/i);
  assert.match(html, /Linkd \+ CountRetail/i);
  assert.match(html, /Linkd \+ JewelLink/i);
  assert.match(html, /People · JewelHire/i);
  assert.match(html, /data-fictional-preview="jewelhire"/);
  assert.match(html, /href="https:\/\/www\.jewellink\.com\/"/i);
  assert.match(html, /href="https:\/\/www\.countretail\.com\/"/i);
  assert.match(html, /href="https:\/\/jewelhire\.com\/"/i);
  assert.doesNotMatch(html, /jewelhire\.ai/i);
  assert.doesNotMatch(html, /POS, services, inventory, and accounts\./i);
  assert.match(html, /Explore the JewelLink System/i);
  assert.match(html, /QuickBooks/i);
  assert.match(html, /Sage/i);
  assert.match(html, /Open API/i);
  assert.match(html, /Start with the essentials/i);
  assert.doesNotMatch(html, /A guided move from your current system|Best practices\. Built into the day|Built for the way luxury jewelry actually moves/i);
  assert.match(html, /We confirm your launch date after reviewing your source system and data/i);
  const sections = ["film", "integrations", "platform", "product", "services", "pricing", "ecosystem", "faq", "early-access"];
  const positions = sections.map(id => html.indexOf(`id="${id}"`));
  assert.ok(positions.every((position, i) => position >= 0 && (i === 0 || position > positions[i - 1])), "Homepage follows the consolidated walkthrough order");
  assert.equal((html.match(/class="trial-pricing-card"/g) ?? []).length, 1);
  assert.equal((html.match(/class="integration-brands"/g) ?? []).length, 1);
  assert.equal((html.match(/<details class="faq-item"/g) ?? []).length, 7);
  assert.doesNotMatch(html, /<details[^>]*class="faq-item"[^>]*open/);
  assert.match(html, /Frequently asked questions/);
  assert.match(html, /How is Linkd different from JewelLink/i);
  assert.match(html, /A full library of training videos/i);
  assert.equal((html.match(/id="migration"/g) || []).length, 1);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /SoftwareApplication/i);
  assert.match(html, /isRelatedTo/i);
  assert.match(html, /knowsAbout/i);
  assert.match(html, /CRM software for clienteling/i);
  assert.match(html, /Store analytics software for traffic/i);
  assert.match(html, /Jewelry point of sale/i);
  assert.match(html, /Linkd product and ecosystem pages/i);
  assert.match(html, /https:\/\/linkd\.com\/#feature-jewelry-pos/i);
  assert.match(html, /https:\/\/linkd\.com\/repairs/i);
  assert.match(html, /https:\/\/linkd\.com\/#feature-jewelry-pos/i);
  assert.match(html, /https:\/\/linkd\.com\/#feature-inventory/i);
  assert.match(html, /https:\/\/linkd\.com\/#ecosystem/i);
  assert.match(html, /ItemList/i);
  assert.match(html, /SiteNavigationElement/i);
  assert.match(html, /Linkd product and workflow navigation/i);
  assert.match(html, /Repair, appraisal, and service workflows/i);
  assert.match(html, /Multi-store transfer controls/i);
  assert.match(html, /Jewelry POS integrations/i);
  assert.match(html, /site\.webmanifest/i);
  assert.match(html, /icon-512\.png/i);
  assert.match(html, /max-image-preview:large/i);
  assert.match(html, /FAQPage/i);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview/i);
});

test("buyer pages render at their canonical URLs and the public demo offers ungated access", async () => {
  for (const slug of ["jewelry-pos", "repairs", "switching", "integrations"]) {
    const response = await render(`/${slug}`);
    assert.equal(response.status, 200, slug);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="https://linkd.com/${slug}"`), slug);
    assert.match(html, /href="\/guided-demo"/);
  }
  const tour = await (await render("/suite-demo")).text();
  assert.doesNotMatch(tour, /one short form|enter once/i);
  for (const url of ["/", "/suite-demo"]) {
    const html = await (await render(url)).text();
    const visibleText = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<[^>]*>/g, "");
    assert.match(visibleText, /\$499 per month per location/i, url);
    assert.match(visibleText, /No signup, contact details, or credit card required/i, url);
    assert.match(html, /href="\/pricing"/, url);
    assert.match(html, /href="\/guided-demo"/, url);
  }
});

test("previous product URLs open the matching homepage feature", async () => {
  for (const slug of ["inventory", "payments", "accounting", "multi-store", "security", "ecosystem"]) {
    const response = await render(`/${slug}`);
    assert.equal(response.status, 307, slug);
    const aliases = { payments: "feature-jewelry-pos", accounting: "feature-jewelry-pos", "multi-store": "feature-inventory", security: "feature-jewelry-pos", integrations: "ecosystem", ecosystem: "ecosystem" };
    const destination = `/#${aliases[slug] ?? `feature-${slug}`}`;
    assert.equal(new URL(response.headers.get("location"), "http://localhost").href, `http://localhost${destination}`, slug);
  }
});

test("renders a branded not-found page", async () => {
  const response = await render("/missing-launch-page");
  assert.equal(response.status, 404);

  const html = await response.text();
  assert.match(html, /Let’s get you back to Linkd/i);
  assert.match(html, /Return to Linkd/i);
});

test("keeps utility pages out of the ranked SEO surface", async () => {
  const response = await render("/login");
  assert.equal(response.status, 200);

  const html = await response.text();
  const sitemap = await readFile(
    new URL("../content/site-sitemap.xml", import.meta.url),
    "utf8",
  );

  assert.match(html, /Linkd POS Login/i);
  assert.match(html, /noindex/i);
  assert.doesNotMatch(sitemap, /\/login/);
});

test("server-renders the guided Linkd workflow chooser", async () => {
  const response = await render("/guided-demo");
  assert.equal(response.status, 200);

  const html = await response.text();
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const sitemap = await readFile(
    new URL("../content/site-sitemap.xml", import.meta.url),
    "utf8",
  );

  assert.match(html, /Guided Demo/i);
  assert.doesNotMatch(html, /aria-modal="true"|Create your demo store/i);
  assert.match(html, /No signup needed/i);
  assert.match(html, /Sample data/i);
  assert.match(html, /Make a sale/i);
  assert.match(html, /Repair intake/i);
  assert.match(html, /Custom intake/i);
  assert.match(html, /AI invoice import/i);
  assert.match(html, /Inventory entry/i);
  assert.match(html, /Know the customer/i);
  assert.match(html, /Run the day as an owner/i);
  assert.match(html, /security exception/i);
  assert.doesNotMatch(html, /name="name"/i);
  assert.doesNotMatch(html, /name="storeName"/i);
  assert.doesNotMatch(html, /name="email"/i);
  assert.doesNotMatch(html, /name="phone"|name="locations"/i);
  assert.doesNotMatch(html, /Open with sample demo details/i);
  assert.match(chooser, /linkd-guided-demo-progress-v1/);
  assert.match(chooser, /window\.localStorage\.setItem/);
  assert.match(chooser, /Continue guided tour/);
  assert.match(chooser, /Review guided tour/);
  assert.match(chooser, /In progress/);
  assert.match(chooser, /exploredIds\.length\} \/ \{workflows\.length/);
  assert.match(html, /noindex/i);
  assert.doesNotMatch(sitemap, /\/guided-demo/);
});

test("validates guided-demo access without caching responses", async () => {
  const response = await request("/api/demo-access", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Alex Morgan",
      storeName: "Demo Jewelers",
      email: "invalid",
    }),
  });

  assert.equal(response.status, 400);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/i);
  const result = await response.json();
  assert.match(result.message, /valid email/i);
});

test("opens every suite tour without requesting contact information", async () => {
  const response = await render("/suite-demo");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Choose the product you want to see/i);
  assert.match(html, /No signup, contact details, or credit card required for the demo/i);
  assert.doesNotMatch(html, /<form|name="email"|Enter details to start/i);
  assert.match(html, /href="\/guided-demo"/);
  for (const target of ["jewellink", "countretail", "jewelhire"]) {
    assert.ok(html.includes(`/api/suite-demo-launch?target=${target}`));
  }
  assert.match(html, /Talk with our team/);
  const launch = await request("/api/suite-demo-launch?target=linkd");
  assert.equal(launch.status, 303);
  assert.equal(new URL(launch.headers.get("location")).pathname, "/guided-demo");
});

test("validates suite-demo leads and keeps responses uncached", async () => {
  const response = await request("/api/suite-demo-access", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Matthew Jones",
      storeName: "Linkd Demo Jewelers",
      email: "invalid",
    }),
  });
  assert.equal(response.status, 400);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/i);
  const result = await response.json();
  assert.equal(result.ok, false);
  assert.match(result.message, /valid work email/i);
});

test("one suite submission launches and verifies every product without PII in URLs", async () => {
  const originalFetch = globalThis.fetch;
  let postmarkMessage;
  globalThis.fetch = async (input, init) => {
    if (String(input) !== "https://api.postmarkapp.com/email") {
      return originalFetch(input, init);
    }
    postmarkMessage = JSON.parse(init.body);
    return Response.json({ MessageID: "test-message" });
  };

  const env = {
    POSTMARK_SERVER_TOKEN: "test-postmark-token",
    POSTMARK_FROM_EMAIL: "Linkd <no-reply@linkd.com>",
    POSTMARK_MESSAGE_STREAM: "outbound",
    SUITE_DEMO_SIGNING_SECRET: "linkd-suite-test-secret-that-is-long-enough-for-aes",
  };
  const previousEnv = Object.fromEntries(
    Object.keys(env).map((key) => [key, process.env[key]]),
  );
  Object.assign(process.env, env);

  try {
    const access = await request("/api/suite-demo-access", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Matthew Jones",
        storeName: "Linkd Demo Jewelers",
        email: "val@example.com",
        sourcePath: "/suite-demo",
      }),
    }, env);

    assert.equal(access.status, 200);
    const accessResult = await access.json();
    assert.equal(accessResult.ok, true);
    assert.equal(accessResult.profile.email, "val@example.com");
    assert.ok(accessResult.resumeToken);
    assert.match(postmarkMessage.Subject, /Linkd \+ JewelLink System guided demos: Linkd Demo Jewelers/);
    assert.equal(postmarkMessage.To, "support@jewellink.com");
    const cookie = access.headers.get("set-cookie");
    assert.match(cookie, /linkd_suite_demo_access=/);
    assert.match(cookie, /HttpOnly/i);
    assert.match(cookie, /SameSite=Lax/i);
    const cookiePair = cookie.split(";", 1)[0];

    const restored = await request("/api/suite-demo-session", {
      headers: { cookie: cookiePair },
    }, env);
    assert.deepEqual(await restored.json(), {
      ok: true,
      profile: { name: "Matthew Jones", storeName: "Linkd Demo Jewelers", email: "val@example.com" },
    });

    const resumed = await request("/api/suite-demo-session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ resumeToken: accessResult.resumeToken }),
    }, env);
    assert.equal(resumed.status, 200);
    assert.match(resumed.headers.get("set-cookie") ?? "", /linkd_suite_demo_access=/);
    assert.deepEqual(await resumed.json(), {
      ok: true,
      profile: { name: "Matthew Jones", storeName: "Linkd Demo Jewelers", email: "val@example.com" },
    });

    const direct = await request("/api/suite-demo-launch?target=linkd", {
      headers: { cookie: cookiePair },
      redirect: "manual",
    }, env);
    assert.equal(direct.status, 303);
    assert.match(direct.headers.get("location"), /\/guided-demo$/);

    for (const target of ["jewellink", "countretail", "jewelhire"]) {
      const guest = await request(`/api/suite-demo-launch?target=${target}`, { redirect: "manual" }, env);
      assert.equal(guest.status, 303);
      const guestPass = new URL(guest.headers.get("location")).searchParams.get("pass");
      const guestVerification = await request("/api/suite-demo-verify", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ pass: guestPass, target }),
      }, env);
      assert.deepEqual(await guestVerification.json(), {
        ok: true, profile: { name: "Guest", storeName: "Your Jewelry Store" },
      });
      const launch = await request(`/api/suite-demo-launch?target=${target}`, {
        headers: { cookie: cookiePair },
        redirect: "manual",
      }, env);
      assert.equal(launch.status, 303);
      const location = new URL(launch.headers.get("location"));
      assert.equal(location.searchParams.has("name"), false);
      assert.equal(location.searchParams.has("storeName"), false);
      assert.equal(location.searchParams.has("email"), false);
      const pass = location.searchParams.get("pass");
      assert.ok(pass);

      const verification = await request("/api/suite-demo-verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ pass, target }),
      }, env);
      assert.equal(verification.status, 200);
      assert.deepEqual(await verification.json(), {
        ok: true,
        profile: { name: "Matthew Jones", storeName: "Linkd Demo Jewelers" },
      });
    }
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previousEnv)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("keeps the guided sale deterministic and connected", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const saleStory = await readFile(
    new URL("../app/guided-demo/MakeSaleStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /setActiveWorkflow\(workflow\.id\)/);
  assert.match(chooser, /Start guided sale/i);
  assert.match(saleStory, /STEP \$\{step \+ 1\} OF 5/);
  assert.match(saleStory, /Emma Parker/);
  assert.match(saleStory, /LNK-004821/);
  assert.match(saleStory, /ITEM_PRICE = 495_000/);
  assert.doesNotMatch(saleStory, /SERVICE_PRICE/);
  assert.match(saleStory, /TAX_RATE_BPS = 825/);
  assert.match(saleStory, /Sale S-10428/);
  assert.match(saleStory, /SALE RECEIPT/);
  assert.match(saleStory, /Receipt R-10428/);
  assert.match(saleStory, /setPostingSummaryOpen\(true\)/);
  assert.doesNotMatch(saleStory, /Service created/);
  assert.match(saleStory, /Visa •••• 4242/);
  assert.match(saleStory, /onComplete\(\)/);
  assert.match(saleStory, /Choose another workflow/);
});

test("keeps the guided repair deterministic, documented, and reviewable", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const repairStory = await readFile(
    new URL("../app/guided-demo/RepairStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"repair-management"/);
  assert.match(chooser, /<RepairStory/);
  assert.match(chooser, /Start guided repair/i);
  assert.match(repairStory, /STEP \$\{step \+ 1\} OF 8/);
  assert.match(repairStory, /Maya Thompson/);
  assert.match(repairStory, /REP-ITEM-00972/);
  assert.match(repairStory, /R-0317/);
  assert.match(repairStory, /DEPOSIT = 25_000/);
  assert.match(repairStory, /TAX_RATE_BPS = 825/);
  assert.match(repairStory, /RP-PRONG-02/);
  assert.match(repairStory, /CLN-POLISH-01/);
  assert.match(repairStory, /Repair Intake/);
  assert.match(repairStory, /Watch Repair/);
  assert.match(repairStory, /Custom Job/);
  assert.match(repairStory, /Special Order/);
  assert.match(repairStory, /Add Photos/);
  assert.match(repairStory, /Add Suggested SKUs/);
  assert.match(repairStory, /Add Media References/);
  assert.match(repairStory, /SIMULATED AI SUGGEST/);
  assert.match(repairStory, /Review the suggested result before saving/);
  assert.match(repairStory, /skuDecisions/);
  assert.match(repairStory, /"included" \| "excluded"/);
  assert.match(repairStory, /Include/);
  assert.match(repairStory, /Exclude/);
  assert.match(repairStory, /REPAIR ITEM AND PROMISE/);
  assert.match(repairStory, /INTAKE EVIDENCE/);
  assert.match(repairStory, /Declared Value/);
  assert.match(repairStory, /In store custody/);
  assert.match(repairStory, /Service Location/);
  assert.match(repairStory, /REPAIR TASKS/);
  assert.match(repairStory, /READY NOTIFICATION/);
  assert.match(repairStory, /Add to Sale/);
  assert.match(repairStory, /Tender/);
  assert.match(repairStory, /GuidedPayment/);
  assert.match(repairStory, /onComplete=\{onCompleteSale\}/);
  assert.match(repairStory, /SIMULATED UPDATE/);
  assert.match(repairStory, /Mark Ready for Pickup/);
  assert.match(repairStory, /No message has been sent/);
  assert.match(repairStory, /onBenchChange\(true\)/);
  assert.match(repairStory, /useDialogFocusTrap/);
  assert.match(repairStory, /data-repair-guide-target/);
  assert.match(repairStory, /onComplete\(\)/);
  assert.doesNotMatch(repairStory, /fetch\(|Math\.random|new Date/);

  const sourceNumber = (name) => {
    const match = repairStory.match(new RegExp(`const ${name} = ([\\d_]+);`));
    assert.ok(match, `${name} should be a fixed integer`);
    return Number(match[1].replaceAll("_", ""));
  };
  const skuPrices = [...repairStory.matchAll(/price: ([\d_]+),/g)]
    .map((match) => Number(match[1].replaceAll("_", "")));
  const taxRateBps = sourceNumber("TAX_RATE_BPS");
  const deposit = sourceNumber("DEPOSIT");
  assert.equal(skuPrices.length, 2);
  const subtotal = skuPrices.reduce((sum, price) => sum + price, 0);
  const tax = Math.round((subtotal * taxRateBps) / 10_000);

  assert.equal(subtotal, 50_000);
  assert.equal(tax, 4_125);
  assert.equal(subtotal + tax, 54_125);
  assert.equal(subtotal + tax - deposit, 29_125);
});

test("keeps the guided custom job deterministic, reviewable, and connected", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const customStory = await readFile(
    new URL("../app/guided-demo/CustomStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"custom-management"/);
  assert.match(chooser, /<CustomStory/);
  assert.match(chooser, /Start guided custom job/i);
  assert.match(customStory, /STEP \$\{step \+ 1\} OF 8/);
  assert.match(customStory, /Eleanor Price/);
  assert.match(customStory, /C-0428/);
  assert.match(customStory, /CUST-STONE-00428/);
  assert.match(customStory, /DEPOSIT = 150_000/);
  assert.match(customStory, /TAX_RATE_BPS = 825/);
  assert.match(customStory, /CUST-CAD-01/);
  assert.match(customStory, /CUST-FAB-18K/);
  assert.match(customStory, /APP-FINAL-01/);
  assert.match(customStory, /Custom Job Intake/);
  assert.match(customStory, /COPY FROM ACTIVE CUSTOM JOB/);
  assert.match(customStory, /DESIGN REFERENCES &amp; MEDIA/);
  assert.match(customStory, /END PRODUCT &amp; DESIGN BRIEF/);
  assert.match(customStory, /Add Suggested SKUs/);
  assert.match(customStory, /SIMULATED AI SUGGEST/);
  assert.match(customStory, /Include/);
  assert.match(customStory, /Exclude/);
  assert.match(customStory, /CUSTOMER PROPERTY &amp; CUSTODY/);
  assert.match(customStory, /BUILD MATERIAL/);
  assert.match(customStory, /Estimate only/);
  assert.match(customStory, /Needs Approval/);
  assert.match(customStory, /SIMULATED CUSTOMER UPDATE/);
  assert.match(customStory, /Approve Design &amp; Start Production/);
  assert.match(customStory, /No message has been sent/);
  assert.match(customStory, /useDialogFocusTrap/);
  assert.match(customStory, /data-custom-guide-target/);
  assert.match(customStory, /onComplete\(\)/);
  assert.doesNotMatch(customStory, /fetch\(|Math\.random|new Date/);

  const constant = (name) => {
    const match = customStory.match(new RegExp(`const ${name} = ([\\d_]+);`));
    assert.ok(match, `${name} should be a numeric constant`);
    return Number(match[1].replaceAll("_", ""));
  };
  const skuPrices = [...customStory.matchAll(/price: ([\d_]+),/g)]
    .map((match) => Number(match[1].replaceAll("_", "")));
  const subtotal = skuPrices.reduce((sum, price) => sum + price, 0);
  const tax = Math.round((subtotal * constant("TAX_RATE_BPS")) / 10_000);
  const total = subtotal + tax;
  const deposit = Math.min(constant("DEPOSIT"), total);

  assert.equal(subtotal, 337_500);
  assert.equal(tax, 27_844);
  assert.equal(total, 365_344);
  assert.equal(deposit, 150_000);
  assert.equal(total - deposit, 215_344);
});

test("keeps the AI invoice walkthrough deterministic and human-reviewed", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const invoiceStory = await readFile(
    new URL("../app/guided-demo/InvoiceAiStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"invoice-ai"/);
  assert.match(chooser, /<InvoiceAiStory/);
  assert.match(chooser, /Start guided invoice import/i);
  assert.match(invoiceStory, /STEP \$\{step \+ 1\} OF 6/);
  assert.match(invoiceStory, /Stuller Invoice INV-884193\.pdf/);
  assert.match(invoiceStory, /SIMULATED VISION AI/);
  assert.match(invoiceStory, /DRAFTS ONLY/);
  assert.match(invoiceStory, /Human review is required/);
  assert.match(invoiceStory, /Resolve fields/);
  assert.match(invoiceStory, /Approve draft/);
  assert.match(invoiceStory, /Create 4 Inventory Items/);
  assert.match(invoiceStory, /LNK-006814/);
  assert.match(invoiceStory, /LNK-006817/);
  assert.match(invoiceStory, /Corporate Inventory Intake/);
  assert.match(invoiceStory, /WorkflowNavigation area="inventory" active="Receive Vendor Invoice"/);
  assert.match(invoiceStory, /Read 1 invoice \(AI\)/);
  assert.match(invoiceStory, /FREIGHT = 7_500/);
  assert.match(invoiceStory, /data-invoice-guide-target/);
  assert.match(invoiceStory, /onComplete\(\)/);
  assert.doesNotMatch(invoiceStory, /fetch\(|Math\.random|new Date/);

  const costs = [...invoiceStory.matchAll(/unitCost: ([\d_]+),/g)]
    .map((match) => Number(match[1].replaceAll("_", "")));
  const quantities = [...invoiceStory.matchAll(/quantity: (\d+),/g)]
    .map((match) => Number(match[1]));
  const merchandise = costs.reduce(
    (sum, cost, index) => sum + cost * quantities[index],
    0,
  );

  assert.deepEqual(costs, [82_000, 145_000, 18_500]);
  assert.deepEqual(quantities, [1, 1, 2]);
  assert.equal(merchandise, 264_000);
  assert.equal(merchandise + 7_500, 271_500);
});

test("keeps the inventory management walkthrough serialized and traceable", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const inventoryStory = await readFile(
    new URL("../app/guided-demo/InventoryManagementStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"inventory-management"/);
  assert.match(chooser, /<InventoryManagementStory/);
  assert.match(chooser, /Start guided inventory entry/i);
  assert.match(inventoryStory, /STEP \$\{step \+ 1\} OF 7/);
  assert.match(inventoryStory, /Simon G\./);
  assert.match(inventoryStory, /MR2362-W/);
  assert.match(inventoryStory, /ITEM_COST = 745_000/);
  assert.match(inventoryStory, /ITEM_RETAIL = 1_499_500/);
  assert.match(inventoryStory, /LNK-006818/);
  assert.match(inventoryStory, /SG-88421-26/);
  assert.match(inventoryStory, /3034A7B21C0098/);
  assert.match(inventoryStory, /GIA 7482193401/);
  assert.match(inventoryStory, /Manual item entry/);
  assert.match(inventoryStory, /Assign Item Number &amp; Serial/);
  assert.match(inventoryStory, /Generate Barcode \/ RFID Tag/);
  assert.match(inventoryStory, /Corporate Inventory Intake/);
  assert.match(inventoryStory, /Bridal Case 3/);
  assert.match(inventoryStory, /MOVEMENT &amp; MANAGEMENT HISTORY/);
  assert.match(inventoryStory, /POS ready/);
  assert.match(inventoryStory, /Scan ready/);
  assert.match(inventoryStory, /Count ready/);
  assert.match(inventoryStory, /Transfer ready/);
  assert.match(inventoryStory, /No live inventory location is changed/);
  assert.match(inventoryStory, /data-inventory-guide-target/);
  assert.match(inventoryStory, /onComplete\(\)/);
  assert.doesNotMatch(inventoryStory, /fetch\(|Math\.random|new Date/);
});

test("keeps the inventory security walkthrough immutable and accountable", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const securityStory = await readFile(
    new URL("../app/guided-demo/InventorySecurityStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"inventory-security"/);
  assert.match(chooser, /<InventorySecurityStory/);
  assert.match(chooser, /Start guided case count/i);
  assert.match(securityStory, /STEP \$\{step \+ 1\} OF 8/);
  assert.match(securityStory, /CNT-20260828-0031/);
  assert.match(securityStory, /EXPECTED_ITEMS = 12/);
  assert.match(securityStory, /SCANNED_ITEMS = 11/);
  assert.match(securityStory, /EXPECTED_VALUE = 8_624_000/);
  assert.match(securityStory, /MISSING_ITEM_VALUE = 1_499_500/);
  assert.match(securityStory, /LNK-006818/);
  assert.match(securityStory, /Count Schedules/);
  assert.match(securityStory, /Scheduled counts/);
  assert.match(securityStory, /Bridal Case 3/);
  assert.match(securityStory, /Scan Case with RFID/);
  assert.match(securityStory, /Barcode scan/);
  assert.match(securityStory, /Entered by hand/);
  assert.match(securityStory, /RFID read/);
  assert.match(securityStory, /Legacy scan/);
  assert.match(securityStory, /Starting freezes the expected population/);
  assert.match(securityStory, /authorized POS viewing checkout/i);
  assert.match(securityStory, /POS Viewing Tray 1/);
  assert.match(securityStory, /Missing — Count Exception/);
  assert.match(securityStory, /Security Log/);
  assert.match(securityStory, /Physical re-scan matched/);
  assert.match(securityStory, /Audit evidence alone cannot perform this step/);
  assert.match(securityStory, /No automatic inventory adjustment/);
  assert.match(securityStory, /immutable audit record created/i);
  assert.match(securityStory, /Jordan Lee/);
  assert.match(securityStory, /data-security-guide-target/);
  assert.match(securityStory, /onComplete\(\)/);
  assert.doesNotMatch(securityStory, /fetch\(|Math\.random|new Date/);
});

test("keeps the customer walkthrough connected and staff-reviewed", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const customerStory = await readFile(
    new URL("../app/guided-demo/CustomerStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"customer-story"/);
  assert.match(chooser, /<CustomerStory/);
  assert.match(chooser, /Start customer story/i);
  assert.match(customerStory, /STEP \$\{step \+ 1\} OF 6/);
  assert.match(customerStory, /Emma Parker/);
  assert.match(customerStory, /C-10491/);
  assert.match(customerStory, /S-10428/);
  assert.match(customerStory, /R-0874/);
  assert.match(customerStory, /LNK-005902/);
  assert.match(customerStory, /September 18/);
  assert.match(customerStory, /Linkd follow-up suggestion/i);
  assert.match(customerStory, /staff member reviews the context/i);
  assert.match(customerStory, /TASK-20841/);
  assert.match(customerStory, /Owner queue updated/);
  assert.match(customerStory, /data-customer-guide-target/);
  assert.match(customerStory, /onComplete\(\)/);
  assert.doesNotMatch(customerStory, /fetch\(|Math\.random|new Date/);
});

test("keeps the owner walkthrough aligned with Linkd Office and Reports", async () => {
  const chooser = await readFile(
    new URL("../app/guided-demo/GuidedDemoChooser.tsx", import.meta.url),
    "utf8",
  );
  const ownerStory = await readFile(
    new URL("../app/guided-demo/OwnerStory.tsx", import.meta.url),
    "utf8",
  );

  assert.match(chooser, /"owner-story"/);
  assert.match(chooser, /<OwnerStory/);
  assert.match(chooser, /Start owner review/i);
  assert.match(ownerStory, /STEP \$\{step \+ 1\} OF 7/);
  assert.match(ownerStory, /Office Today/);
  assert.match(ownerStory, /Closeout Control Record/);
  assert.match(ownerStory, /Daily Closeout Register/);
  assert.match(ownerStory, /Exception Follow-up Queue/);
  assert.match(ownerStory, /Business Day Summary/);
  assert.match(ownerStory, /Four-Plane Money Story/);
  assert.match(ownerStory, /Dashboard/);
  assert.match(ownerStory, /Revenue, transaction, margin, and tender mix overview/);
  assert.match(ownerStory, /Store comparison/);
  assert.match(ownerStory, /Service workload/);
  assert.match(ownerStory, /Inventory/);
  assert.match(ownerStory, /Aging Reference/);
  assert.match(ownerStory, /does not create or approve a live closeout/i);
  assert.match(ownerStory, /data-owner-guide-target/);
  assert.match(ownerStory, /onComplete\(\)/);
  assert.doesNotMatch(ownerStory, /fetch\(|Math\.random|new Date/);
});

test("gives every guided action a visible purple focus ring", async () => {
  const demoCss = await readFile(
    new URL("../app/guided-demo/guided-demo.module.css", import.meta.url),
    "utf8",
  );

  assert.match(demoCss, /\.guidedTarget\s*\{/);
  assert.match(demoCss, /outline: 2px solid #8b5cf6/i);
  assert.match(demoCss, /rgba\(139, 92, 246, 0\.9\)/i);
  assert.match(demoCss, /rgba\(124, 58, 237, 0\.42\)/i);
  assert.match(demoCss, /@keyframes guidedPulse/);
});

test("keeps every guided workflow touch-friendly on phones", async () => {
  const demoCss = await readFile(
    new URL("../app/guided-demo/guided-demo.module.css", import.meta.url),
    "utf8",
  );

  assert.match(demoCss, /Mobile guided workflows: readable cards and touch-first controls/);
  assert.match(demoCss, /@media \(max-width: 760px\)/);
  assert.match(demoCss, /\.repairServicesWorkspace,[\s\S]*?\.securityLanding\s*\{[\s\S]*?min-width: 0;[\s\S]*?width: 100%/);
  assert.match(demoCss, /\.repairServicesMain > \*,[\s\S]*?\.customerMain > \*\s*\{[\s\S]*?max-width: 100%;[\s\S]*?min-width: 0/);
  assert.match(demoCss, /\.repairServicesWorkspace,[\s\S]*?\.repairServicesMain\s*\{[\s\S]*?overflow-x: clip/);
  assert.match(demoCss, /\.saleGuide\s*\{[\s\S]*?bottom: 0;[\s\S]*?position: fixed;[\s\S]*?z-index: 60/);
  assert.match(demoCss, /padding-bottom: calc\(168px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(demoCss, /\.salePostingBackdrop\s*\{[\s\S]*?position: fixed;[\s\S]*?z-index: 80/);
  assert.match(demoCss, /\.invoiceInventoryRow\.invoiceTableLabels\s*\{[\s\S]*display: none/);
  assert.match(demoCss, /\.invoiceInventoryRow\s*\{[\s\S]*min-width: 0/);
  assert.match(demoCss, /\.invoiceDraftMain\s*\{[\s\S]*grid-template-columns: 1fr/);
  assert.match(demoCss, /\.repairIntakeModal\s*\{[\s\S]*height: 100dvh/);
  assert.match(demoCss, /\.repairSuggestedTask\s*\{[\s\S]*grid-template-columns: 1fr/);
  assert.match(demoCss, /\.securityScanList > div\s*\{[\s\S]*min-width: 0/);
  assert.match(demoCss, /\.customerTimeline > div\s*\{[\s\S]*min-width: 0/);
  assert.match(demoCss, /min-height: 44px/);
  assert.match(demoCss, /@media \(max-width: 430px\)/);
});

test("keeps Postmark configuration documented in code", async () => {
  const route = await readFile(
    new URL("../app/api/inquiry/route.ts", import.meta.url),
    "utf8",
  );
  const envExample = await readFile(
    new URL("../.env.example", import.meta.url),
    "utf8",
  );

  assert.match(route, /POSTMARK_SERVER_TOKEN/);
  assert.match(route, /POSTMARK_FROM_EMAIL/);
  assert.match(route, /support@jewellink\.com/);
  assert.match(route, /x-postmark-server-token/i);
  assert.match(route, /Demo focus/);
  assert.match(route, /sourcePath/);
  assert.match(route, /sourceUrl/);
  assert.match(route, /referrer/);
  assert.match(route, /Source page/);
  assert.match(route, /Source URL/);
  assert.match(route, /Referrer/);
  assert.match(route, /request\.headers\.get\("referer"\)/);
  assert.match(envExample, /^POSTMARK_SERVER_TOKEN=/m);
  assert.match(envExample, /^POSTMARK_FROM_EMAIL=/m);
  assert.doesNotMatch(envExample, /^LINKD_ALERT_TO_EMAIL=/m);
  assert.match(envExample, /^POSTMARK_MESSAGE_STREAM=outbound/m);
  assert.match(envExample, /^SUITE_DEMO_SIGNING_SECRET=/m);
});

test("keeps inquiry API responses uncached", async () => {
  const response = await request("/api/inquiry", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  });

  assert.equal(response.status, 400);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/i);

  const result = await response.json();
  assert.match(result.message, /required/i);
});

test("keeps the early-access form accessible and mobile-friendly", async () => {
  const form = await readFile(
    new URL("../app/components/InquiryForm.tsx", import.meta.url),
    "utf8",
  );

  assert.match(form, /aria-busy=\{submitState === "submitting"\}/);
  assert.match(form, /aria-describedby="inquiry-form-intro inquiry-form-status"/);
  assert.match(form, /id="inquiry-form-intro"/);
  assert.match(form, /id="inquiry-form-status"/);
  assert.match(form, /statusCopy \? "" : "is-empty"/);
  assert.match(form, /useEffect/);
  assert.match(form, /window\.location\.pathname/);
  assert.match(form, /window\.location\.search/);
  assert.match(form, /window\.location\.href/);
  assert.match(form, /document\.referrer/);
  assert.match(form, /name="sourcePath"/);
  assert.match(form, /name="sourceUrl"/);
  assert.match(form, /name="referrer"/);
  assert.match(form, /function setSourcePath/);
  assert.match(form, /form\.reset\(\);\s*setDemoMonth\(initialDemoMonth\);\s*setSourcePath\(\);/);
  assert.match(form, /inputMode="email"/);
  assert.match(form, /inputMode="tel"/);
  assert.match(form, /name="interests"/);
  assert.match(form, /Required field/);
  assert.equal((form.match(/className="required-mark" aria-hidden="true"/g) ?? []).length, 5);
  assert.match(form, /role=\{submitState === "error" \? "alert" : "status"\}/);
});

test("ships mobile app metadata for richer link and phone presentation", async () => {
  const manifest = JSON.parse(
    await readFile(new URL("../public/site.webmanifest", import.meta.url), "utf8"),
  );

  assert.equal(manifest.name, "Linkd Jewelry POS");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.theme_color, "#17213a");
  assert.deepEqual(
    manifest.icons
      .filter((icon) => icon.type === "image/png")
      .map((icon) => [icon.src, icon.sizes]),
    [
      ["/icon-192.png", "192x192"],
      ["/icon-512.png", "512x512"],
    ],
  );
  assert.deepEqual(await pngSize("../public/icon-192.png"), {
    width: 192,
    height: 192,
  });
  assert.deepEqual(await pngSize("../public/icon-512.png"), {
    width: 512,
    height: 512,
  });
  assert.deepEqual(
    manifest.shortcuts.map((shortcut) => shortcut.url),
    ["/#feature-jewelry-pos", "/#feature-inventory", "/#ecosystem"],
  );
});

test("ships a social card made from real Linkd product assets", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  const generator = await readFile(
    new URL("../scripts/generate-og.mjs", import.meta.url),
    "utf8",
  );
  const ogImage = await readFile(new URL("../public/og.png", import.meta.url));

  assert.equal(packageJson.scripts["generate:og"], "node scripts/generate-og.mjs");
  assert.deepEqual(await pngSize("../public/og.png"), {
    width: 1200,
    height: 630,
  });
  assert.ok(ogImage.byteLength > 250_000);
  assert.match(generator, /linkd-logo-main\.png/);
  assert.match(generator, /linkd-pos-register-devices\.png/);
  assert.match(generator, /linkd-inventory-search-devices\.png/);
  assert.match(generator, /Jewelry POS/);
  assert.match(generator, /JewelLink and CountRetail ready/);
});

test("serves lighter web visuals for mobile and SEO pages", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  const optimizer = await readFile(
    new URL("../scripts/optimize-assets.mjs", import.meta.url),
    "utf8",
  );
  const marketingFrameGenerator = await readFile(
    new URL("../scripts/generate-marketing-frames.mjs", import.meta.url),
    "utf8",
  );

  assert.equal(packageJson.scripts["optimize:assets"], "node scripts/optimize-assets.mjs");
  assert.equal(
    packageJson.scripts["generate:marketing-frames"],
    "node scripts/generate-marketing-frames.mjs",
  );
  assert.match(optimizer, /webp/);
  assert.match(optimizer, /linkd-pos-register-devices\.png/);
  assert.match(optimizer, /jewellink-logo-main\.png/);
  assert.match(marketingFrameGenerator, /FULL LUXURY JEWELRY MANAGEMENT/);
  assert.match(marketingFrameGenerator, /Linkd \+ JewelLink/);
  assert.match(marketingFrameGenerator, /CountRetail/);
  assert.match(marketingFrameGenerator, /LINKD FEATURE FRAMES/);

  const optimizedAssets = [
    "../public/assets/screenshots/linkd-home-hero-banner.webp",
    "../public/assets/screenshots/linkd-pos-register-devices.webp",
    "../public/assets/screenshots/linkd-inventory-search-devices.webp",
    "../public/assets/screenshots/linkd-customers-crm-devices.webp",
    "../public/assets/screenshots/linkd-reports-home-devices.webp",
    "../public/assets/screenshots/linkd-settings-integrations-devices.webp",
    "../public/assets/brand/linkd-logo-main.webp",
    "../public/assets/brand/jewellink-logo-main.webp",
    "../public/assets/brand/countretail-logo-main.webp",
  ];

  for (const asset of optimizedAssets) {
    const info = await stat(new URL(asset, import.meta.url));
    assert.ok(info.size > 5_000, `${asset} should not be empty`);
    assert.ok(info.size < 70_000, `${asset} should stay lightweight`);
  }

  const sanitizedProductAssets = [
    "../public/assets/screenshots/linkd-pos-cart-demo-v2.webp",
    "../public/assets/screenshots/linkd-pos-cart-demo-card-v2.webp",
    "../public/assets/screenshots/linkd-customer-overview-demo-v2.webp",
  ];

  for (const asset of sanitizedProductAssets) {
    const info = await stat(new URL(asset, import.meta.url));
    assert.ok(info.size > 50_000, `${asset} should retain readable UI detail`);
    assert.ok(info.size < 150_000, `${asset} should remain web-ready`);
  }

  const marketingAssets = [
    "../public/assets/advertising/linkd-luxury-management-stack.webp",
    "../public/assets/advertising/linkd-feature-frames.webp",
  ];

  for (const asset of marketingAssets) {
    const info = await stat(new URL(asset, import.meta.url));
    assert.ok(info.size > 40_000, `${asset} should contain the rendered frame`);
    assert.ok(info.size < 90_000, `${asset} should stay lightweight`);
  }
});

test("product and consolidated workflow explorers preserve accessible feature coverage", async () => {
  const html = await (await render()).text();
  const top = html.slice(html.indexOf('id="top"'), html.indexOf('id="platform"'));
  const crm = html.slice(html.indexOf('id="product"'), html.indexOf('id="services"'));
  assert.match(html, /aria-label="Primary navigation"/);
  assert.doesNotMatch(html, /premier-nav-dropdown|premier-mobile-menu/);
  assert.equal((top.match(/role="tab" /g) ?? []).length, 4);
  assert.doesNotMatch(html, /A closer look at your CRM/);
  assert.equal((crm.match(/aria-roledescription="slide"/g) ?? []).length, 10);
  assert.equal((top.match(/aria-selected="true"/g) ?? []).length, 1);
  assert.equal((crm.match(/aria-current="true"/g) ?? []).length, 1);
  for (const slug of ["jewelry-pos", "crm", "inventory", "repairs"]) {
    assert.match(top, new RegExp(`id="feature-${slug}"[^>]*aria-controls="feature-panel-${slug}"`));
  }
  for (const feature of ["Clienteling", "Web chat", "Conversations &amp; notifications", "Opportunities", "Bridal", "Timepieces", "Google reviews"]) {
    assert.ok(crm.includes(`aria-label="Show ${feature}"`), feature);
  }
  assert.match(top, /aria-label="Next feature"/);
  assert.match(crm, /aria-label="Next connected workflow"/);
  assert.match(top, /device-frame device-mac/);
  assert.match(crm, /device-frame device-ipad/);
  assert.match(crm, /Scrollable iPad product preview/);
  assert.match(html, /href="\/#pricing"/);
});

test("keeps deployable metadata branded and search-current", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  const readme = await readFile(
    new URL("../README.md", import.meta.url),
    "utf8",
  );
  const proxy = await readFile(
    new URL("../proxy.ts", import.meta.url),
    "utf8",
  );
  const worker = await readFile(
    new URL("../worker/index.ts", import.meta.url),
    "utf8",
  );
  const viteConfig = await readFile(
    new URL("../vite.config.ts", import.meta.url),
    "utf8",
  );
  const layout = await readFile(
    new URL("../app/layout.tsx", import.meta.url),
    "utf8",
  );
  const landingData = await readFile(
    new URL("../app/seoLandingPages.ts", import.meta.url),
    "utf8",
  );
  const sitemap = await readFile(
    new URL("../content/site-sitemap.xml", import.meta.url),
    "utf8",
  );
  const robots = await readFile(
    new URL("../public/robots.txt", import.meta.url),
    "utf8",
  );
  const llms = await readFile(
    new URL("../public/llms.txt", import.meta.url),
    "utf8",
  );

  assert.equal(packageJson.name, "linkd-website");
  assert.doesNotMatch(packageJson.name, /starter/i);
  assert.equal(packageJson.scripts["db:generate"], undefined);
  assert.doesNotMatch(JSON.stringify(packageJson), /drizzle/i);
  assert.match(readme, /^# Linkd website/m);
  assert.match(readme, /jewelry POS and operations platform/i);
  assert.match(readme, /single-page product explorer/);
  assert.match(readme, /Previous product URLs redirect/);
  assert.match(readme, /Postmark runtime values/i);
  assert.doesNotMatch(readme, /vinext-starter|loading skeleton|starter/i);
  assert.match(worker, /Linkd marketing site/);
  assert.doesNotMatch(worker, /vinext-starter|starter template/i);
  assert.doesNotMatch(worker, /DB:\s*D1Database/);
  assert.match(viteConfig, /LINKD_LOCAL_PLACEHOLDER_DATABASE_ID/);
  assert.match(viteConfig, /linkd-local-d1/);
  assert.match(viteConfig, /linkd-local-r2/);
  assert.doesNotMatch(viteConfig, /site-creator|SITE_CREATOR/);
  assert.match(layout, /multi-location jewelry POS/);
  assert.match(layout, /jewelry repair management/);
  assert.match(layout, /jewelry appraisal intake/);
  assert.match(layout, /jewelry store accounting/);
  assert.match(layout, /jewelry POS integrations/);
  assert.match(layout, /multi-store jewelry inventory/);
  assert.match(layout, /luxury jewelry management software/);
  assert.match(layout, /JewelLink System integration/);
  assert.match(landingData, /createSeoLandingMetadata/);
  assert.match(landingData, /keywords: page\.keywords/);
  assert.match(landingData, /luxury jewelry point of sale/);
  assert.match(landingData, /jewelry repair intake software/);
  assert.match(landingData, /multi-store jewelry POS/);
  assert.match(landingData, /jewelry POS integrations/);
  assert.match(landingData, /jewelry store payment processing/);
  assert.match(landingData, /Jewelry POS Integrations for Luxury Retail/);
  assert.match(landingData, /Connect Linkd to the tools your store already uses/);
  assert.match(landingData, /Does Linkd replace JewelLink System products/);
  assert.match(proxy, /export function proxy/);
  assert.match(proxy, /NextResponse\.next/);
  assert.match(proxy, /X-Content-Type-Options/);
  assert.match(proxy, /nosniff/);
  assert.match(proxy, /X-Frame-Options/);
  assert.match(proxy, /DENY/);
  assert.match(proxy, /Referrer-Policy/);
  assert.match(proxy, /strict-origin-when-cross-origin/);
  assert.match(proxy, /Permissions-Policy/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, /Sitemap: https:\/\/linkd\.com\/sitemap\.xml/);
  assert.match(robots, /LLMs: https:\/\/linkd\.com\/llms\.txt/);
  assert.match(llms, /^# Linkd/m);
  assert.match(llms, /jewelry-specific POS and store-management software/i);
  assert.match(llms, /Linkd: POS and store management/i);
  assert.match(llms, /JewelLink: CRM software/i);
  assert.match(llms, /CountRetail: store analytics/i);
  assert.match(llms, /JewelHire: hiring, assessment, and onboarding software/i);
  assert.match(llms, /Linkd is a separate POS and ERP product/i);
  assert.match(llms, /https:\/\/linkd\.com\/#feature-jewelry-pos/);
  assert.match(llms, /https:\/\/linkd\.com\/repairs/);
  assert.match(llms, /https:\/\/linkd\.com\/#feature-jewelry-pos/);
  assert.match(llms, /https:\/\/linkd\.com\/#feature-inventory/);
  assert.match(llms, /https:\/\/linkd\.com\/#ecosystem/);
  assert.match(
    sitemap,
    /xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1"/,
  );
  assert.match(sitemap, /<loc>https:\/\/linkd\.com\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/linkd\.com\/pricing<\/loc>/);
  assert.doesNotMatch(sitemap, /<loc>https:\/\/linkd\.com\/(inventory|payments|accounting|multi-store|security|ecosystem)<\/loc>/);
  assert.match(sitemap, /linkd-pos-cart-demo-v2\.webp/);
  assert.match(sitemap, /Linkd jewelry POS register hero banner/);
  assert.match(sitemap, /linkd-pos-cart-demo-card-v2\.webp/);
  assert.match(sitemap, /linkd-customer-overview-demo-v2\.webp/);
  assert.match(sitemap, /linkd-reporting\.webp/);
  assert.match(sitemap, /linkd-integrations\.webp/);
  assert.match(sitemap, /linkd-luxury-management-stack\.webp/);
  assert.match(sitemap, /linkd-feature-frames\.webp/);
  assert.match(sitemap, /jewellink-logo-main\.webp/);
  assert.match(sitemap, /countretail-logo-main\.webp/);
  assert.match(sitemap, /Linkd, JewelLink, and CountRetail full luxury jewelry management stack/);
  assert.match(sitemap, /Linkd product feature frames for jewelry POS advertising/);
  assert.match(sitemap, /Linkd customer context and CRM-ready record/);
  assert.match(sitemap, /Linkd provider and integration control settings/);
  assert.match(sitemap, /Linkd jewelry retail ecosystem preview/);
  assert.match(sitemap, /Linkd jewelry repair bench, intake to pickup/);
  assert.match(sitemap, /Linkd jewelry store finance and accounting review/);
  assert.match(sitemap, /Linkd multi-store jewelry operations and inventory movement/);
  assert.match(sitemap, /<lastmod>2026-11-27<\/lastmod>/);
  assert.doesNotMatch(sitemap, /<loc>https:\/\/linkd\.com\/login<\/loc>/);
});

test("trial pricing and signup preserve the main website brand and approved terms", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-01T12:00:00Z") });
  for (const path of ["/pricing", "/start?locations=2", "/login"]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /linkd-logo-main\.webp/);
    assert.match(html, /premier-header/);
    assert.doesNotMatch(html, /Magnolia Jewelers|jewelry-home/);
    if (path.startsWith("/start")) {
      assert.match(html, /\$998/);
      assert.match(html, /What makes your store special/);
      assert.match(html, /Step 1 of 3/);
      assert.match(html, /Already use Linkd or JewelLink/);
      assert.match(html, /my card will be charged/);
      assert.doesNotMatch(html, /No (credit )?card required|not authorize a charge/);
    }
    if (path === "/pricing") {
      assert.match(html, /\$499/);
      assert.doesNotMatch(html, /JewelLink LLC/);
      assert.match(html, /Card required|Credit card required/);
    }
  }
});

test("unconfigured local trial signup never claims an account was created", async () => {
  const response = await request("/api/trial/signup", {
    method: "POST",
    headers: { origin: "http://localhost", "content-type": "application/json", "idempotency-key": "00000000-0000-4000-8000-000000000000" },
    body: JSON.stringify({ name: "Demo Owner", storeName: "Synthetic Jewelers", email: "owner@example.invalid", password: "synthetic-test-password", locations: 2, acceptRetailerTerms: true, retailerTermsVersion: "2026-12-17-r3", acceptTrialTerms: true }),
  });
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("set-cookie"), null);
  assert.match((await response.json()).message, /signup is being prepared/);
});


test("www preserves signup paths on the canonical billing-session host", async () => {
  const response = await request("https://www.linkd.com/start?locations=2");
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "https://linkd.com/start?locations=2");
});


test("legal center exposes every document and signup links to the published terms", async () => {
  const response = await render("/legal");
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const id of ["terms", "pos-responsibilities", "cfo-responsibilities", "privacy", "dpa", "sms-mms", "acceptable-use", "ai-features", "demo", "google-api-limited-use", "subprocessors", "security", "contact"]) {
    assert.match(html, new RegExp(`id="${id}"`));
    assert.match(html, new RegExp(`href="#${id}"`));
  }
  assert.match(html, /Linkd is a service of JewelLink LLC/);
  assert.match(html, /December 17, 2026/);
  for (const id of ["verify-your-numbers", "retailer-tax-responsibility", "retailer-accounting-responsibility", "retailer-hold-harmless", "indemnity-and-liability", "cfo-hold-harmless", "cfo-forecast-limitations"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /THE NAME CFO DOES NOT APPOINT LINKD AS YOUR CHIEF FINANCIAL OFFICER/);
  assert.match(html, /RETAILER IS RESPONSIBLE FOR INDEPENDENTLY VERIFYING/);
  assert.match(html, /defend, indemnify, and hold harmless/);
  assert.doesNotMatch(html, /for the lifetime of (?:their|your) continuous/);
  const signup = await (await render("/start")).text();
  assert.match(signup, /href="https:\/\/legal\.linkd\.com\/#terms"/);
  assert.match(signup, /href="https:\/\/legal\.linkd\.com\/#privacy"/);
  assert.match(signup, /href="https:\/\/legal\.linkd\.com\/#pos-responsibilities"/);
  assert.match(signup, /href="https:\/\/legal\.linkd\.com\/#cfo-responsibilities"/);
});


test("public previews use fictional identities and the hero badge is shared across slides", async () => {
  for (const path of ["/", "/suite-demo"]) {
    const html = await (await render(path)).text();
    assert.doesNotMatch(html, /Sissy|Log Cabin|Kate Pryor|Bryan Lett|Josh Jones|Val Jones|Matthew Bulthuis/i);
    assert.match(html, /Elena Wren/);
    assert.match(html, /Hawthorne Jewelers/);
    assert.match(html, /Fictional demo data/);
  }
  const html = await (await render()).text();
  const hero = html.slice(html.indexOf('id="top"'), html.indexOf('id="integrations"'));
  assert.equal((hero.match(/100% developed and engineered in the USA/g) ?? []).length, 1);
  assert.match(hero, /hero-usa-badge/);
});

test("demo requests include scheduling and campaign context in support alerts", async () => {
  const originalFetch = globalThis.fetch;
  const env = { POSTMARK_SERVER_TOKEN: "test", POSTMARK_FROM_EMAIL: "Linkd <no-reply@linkd.com>" };
  const previous = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  let delivered;
  globalThis.fetch = async (input, init) => {
    if (String(input) !== "https://api.postmarkapp.com/email") return originalFetch(input, init);
    delivered = JSON.parse(init.body);
    return Response.json({ MessageID: "demo-request-test", ErrorCode: 0 });
  };
  try {
    const response = await request("/api/inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "Demo Reviewer", email: "demo@example.com", phone: "202-555-0123", company: "Demo Jewelers", locations: "1 location", preferredTiming: "Tuesday 2 PM Central", sourceUrl: "https://linkd.com/schedule-demo?utm_campaign=linkd_beta_launch", notes: "<script>test</script>" }) }, env);
    assert.equal(response.status, 200);
    assert.equal(delivered.To, "support@jewellink.com");
    assert.equal(delivered.ReplyTo, "demo@example.com");
    assert.match(delivered.Subject, /Linkd demo request: Demo Jewelers/);
    assert.match(delivered.TextBody, /Tuesday 2 PM Central/);
    assert.match(delivered.TextBody, /utm_campaign=linkd_beta_launch/);
    assert.doesNotMatch(delivered.HtmlBody, /<script>/);
    assert.match((await response.json()).message, /confirm your demo time/);
    globalThis.fetch = async () => { throw new Error("provider unavailable"); };
    const failure = await request("/api/inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "Demo", email: "demo@example.com", phone: "202-555-0123", company: "Demo", locations: "1" }) }, env);
    assert.equal(failure.status, 502);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previous)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; }
  }
});

test("schedule-demo page offers an honest scheduling request", async () => {
  const response = await render("/schedule-demo");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Preferred demo days, times and time zone/);
  assert.match(html, /not a confirmed appointment/);
  assert.match(html, /No credit card/);
  assert.match(html, /https:\/\/linkd.com\/schedule-demo/);
});

test("January reminders and trial demos route distinct follow-up requests without requiring a phone", async () => {
  const originalFetch = globalThis.fetch;
  const env = { POSTMARK_SERVER_TOKEN: "test", POSTMARK_FROM_EMAIL: "Linkd <no-reply@linkd.com>" };
  const previous = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  let delivered;
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), "https://api.postmarkapp.com/email");
    delivered = JSON.parse(init.body);
    return Response.json({ MessageID: "synthetic", ErrorCode: 0 });
  };
  const body = {name: "Synthetic", email: "test@example.invalid", company: "Synthetic Store", preferredTiming: "January 2027"};
  try {
    for (const requestType of ["reminder", "trial-demo", "onboarding"]) {
      const result = await request("/api/inquiry", { method: "POST", headers: {"content-type":"application/json"}, body: JSON.stringify({...body, requestType}) }, env);
      assert.equal(result.status, 200);
      assert.equal(delivered.To, "support@jewellink.com");
      assert.match(delivered.Subject, requestType === "onboarding" ? /priority onboarding request.*migration and start planning/ : requestType === "reminder" ? /reminder request.*email in January/ : /demo request.*checkout not confirmed/);
      assert.match((await result.json()).message, requestType === "onboarding" ? /priority onboarding request.*No trial or subscription/s : requestType === "reminder" ? /email you in January 2027/ : /confirm your demo time/);
    }
    const invalid = await request("/api/inquiry", { method: "POST", headers: {"content-type":"application/json"}, body: JSON.stringify({...body, requestType:"reminder", email:"invalid"}) }, env);
    assert.equal(invalid.status, 400);
    globalThis.fetch = async () => Response.json({Message:"Unavailable"}, {status:503});
    const failed = await request("/api/inquiry", { method: "POST", headers: {"content-type":"application/json"}, body: JSON.stringify({...body, requestType:"reminder"}) }, env);
    assert.equal(failed.status, 502);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previous)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; }
  }
});

test("CFO walkthrough links preserve the intended focus in the request form", async () => {
  const cfo = await render("/cfo");
  assert.equal(cfo.status, 200);
  const page = await cfo.text();
  assert.match(page, /href="\/schedule-demo\?focus=cfo"/);
  assert.match(page, /Demo data/);
  assert.doesNotMatch(page, /src="[^"]*screenshots\/linkd-cfo/);
  const formResponse = await render("/schedule-demo?focus=cfo");
  assert.equal(formResponse.status, 200);
  const html = await formResponse.text();
  assert.match(html, /Request my CFO walkthrough/);
  assert.match(html, /<option[^>]*selected=""[^>]*>Linkd CFO<\/option>/);
  assert.match(html, /<input[^>]*name="interests"[^>]*checked=""[^>]*value="Linkd CFO"/);
  assert.match(html, /name="email"/);
  assert.match(html, /name="phone"/);
  assert.match(html, /name="company"/);
});

test("CFO leads retain their intent and campaign through email and signed CRM acceptance", async () => {
  const originalFetch = globalThis.fetch;
  const env = {
    POSTMARK_SERVER_TOKEN: "cfo-test-only",
    POSTMARK_FROM_EMAIL: "Linkd <no-reply@linkd.com>",
    SALES_FORCE_ENABLED: "true",
    SALES_FORCE_SIGNING_KEY: "cfo-test-signing-key-at-least-32-characters",
  };
  const previous = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  let mail, intake, calls = [], crmAvailable = true, mailAvailable = true;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    calls.push(url);
    if (url === "https://api.postmarkapp.com/email") {
      mail = JSON.parse(init.body);
      return Response.json({ ErrorCode: mailAvailable ? 0 : 10 }, { status: mailAvailable ? 200 : 503 });
    }
    assert.equal(url, "https://sales.linkd.com/api/webhooks/websites/linkd");
    assert.equal(init.redirect, "manual");
    assert.match(init.headers["X-Linkd-Signature"], /^t=\d+,v1=[a-f0-9]{64}$/);
    intake = JSON.parse(init.body);
    return Response.json({ id: "synthetic-cfo-lead" }, { status: crmAvailable ? 200 : 503 });
  };
  const payload = {
    submissionId: "synthetic-cfo-request",
    name: "Fictional Owner", email: "owner@example.invalid", phone: "202-555-0123",
    company: "Fictional Jewelers", locations: "1 location", demoFocus: "Linkd CFO",
    interests: ["Linkd CFO"], preferredTiming: "Tuesday afternoons, Central",
    sourcePath: "/schedule-demo?focus=cfo", sourceUrl: "https://linkd.com/schedule-demo?focus=cfo",
    referrer: "https://linkd.com/cfo", tracking: { utm_source: "instagram", utm_medium: "paid_social", utm_campaign: "cfo-owner-box" },
  };
  const submit = (data = payload) => request("/api/inquiry", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data),
  }, env);
  try {
    const accepted = await submit();
    assert.equal(accepted.status, 200);
    assert.equal(accepted.headers.get("X-Linkd-Lead-ID"), payload.submissionId);
    assert.match(accepted.headers.get("cache-control"), /no-store/);
    assert.match((await accepted.json()).message, /confirm your demo time/);
    assert.equal(mail.To, "support@jewellink.com");
    assert.equal(mail.ReplyTo, payload.email);
    assert.equal(mail.Subject, "Linkd CFO walkthrough request: Fictional Jewelers");
    assert.match(mail.TextBody, /Demo focus: Linkd CFO/);
    assert.match(mail.TextBody, /Tuesday afternoons, Central/);
    assert.equal(intake.form, "Linkd CFO walkthrough request");
    assert.equal(intake.fields.demoFocus, "Linkd CFO");
    assert.equal(intake.fields.interests, "Linkd CFO");
    assert.equal(intake.fields.referrer, "https://linkd.com/cfo");
    assert.equal(intake.tracking.utm_campaign, "cfo-owner-box");
    assert.equal(intake.submissionId, payload.submissionId);
    assert.equal(calls.length, 2);

    calls = [];
    assert.equal((await submit({ ...payload, email: "invalid" })).status, 400);
    assert.equal((await submit({ ...payload, website: "spam" })).headers.get("X-Linkd-Lead-ID"), null);
    assert.equal(calls.length, 0, "Invalid and honeypot submissions never reach delivery providers");

    crmAvailable = false;
    const failedCrm = await submit();
    assert.equal(failedCrm.status, 503);
    assert.equal(failedCrm.headers.get("X-Linkd-Lead-ID"), null);
    crmAvailable = true;
    assert.equal((await submit()).headers.get("X-Linkd-Lead-ID"), payload.submissionId, "Retry preserves the deduplication ID");

    calls = []; mailAvailable = false;
    assert.equal((await submit()).status, 502);
    assert.deepEqual(calls, ["https://api.postmarkapp.com/email"]);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
});


test("interactive demo links preserve the website in a separate tab", async () => {
  for (const path of ["/", "/pricing", "/start", "/switching", "/suite-demo"]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    const links = [...html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag)
      .filter(tag => /href="\/(?:guided-demo|suite-demo|api\/suite-demo-launch)(?:[?/#"])/.test(tag));
    assert.ok(links.length, `demo links on ${path}`);
    for (const link of links) {
      assert.match(link, /target="_blank"/, `${path}: ${link}`);
      assert.match(link, /rel="noopener noreferrer"/, `${path}: ${link}`);
    }
  }
});
