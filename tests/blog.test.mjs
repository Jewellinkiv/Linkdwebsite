import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { isPublished, publishedArticles } from "../app/lib/blog/publishing.mjs";
const dir = new URL("../content/blog/", import.meta.url);
const allArticles = (await Promise.all((await readdir(dir)).filter(file => file.endsWith(".json")).map(async file => JSON.parse(await readFile(new URL(file, dir), "utf8"))))).sort((a,b) => Date.parse(a.publishAt) - Date.parse(b.publishAt));
const articles = allArticles.filter(a=>a.series!=='JewelLink Journal Winter 2027');
const holiday = allArticles.filter(a=>a.series==='JewelLink Journal Winter 2027');
const first = articles[0];

test("editorial series has complete, distinct guides with valid links and Central release times", async () => {
  assert.ok(articles.length >= 30);
  assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
  assert.equal(new Set(articles.map(a=>a.title)).size,articles.length);
  assert.equal(new Set(articles.map(a=>a.body)).size,articles.length);
  for (const article of articles) {
    assert.match(article.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(article.description.length >= 100 && article.description.length <= 220);
    assert.ok(article.body.split(/\s+/).length >= 380, article.slug);
    assert.ok((article.body.match(/^## /gm)||[]).length >= 4);
    assert.ok(!/Sissy|Log Cabin|William Jones|AAMINA|ISRAEL ROMERO/i.test(article.body));
    assert.equal(article.author,"Linkd Editorial Team");
    const local = new Intl.DateTimeFormat("en-US", {timeZone:"America/Chicago",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).format(new Date(article.publishAt));
    const launchWeek = {
      "jewelry-pos-cost-per-location": "Mon",
      "jewelry-pos-demo-checklist": "Wed",
      "switching-jewelry-pos-checklist": "Fri",
    };
    if (launchWeek[article.slug]) assert.match(local, new RegExp(`^${launchWeek[article.slug]},? 09:00$`));
    else assert.match(local,/^(Tue|Thu),? 09:00$/);
    assert.match(article.body,/https:\/\/linkd\.com\//);
    assert.match(article.body,/https:\/\/(?:www\.)?(jewellink|countretail|jewelhire)\.com\//);
    for (const match of article.body.matchAll(/\]\(([^)]+)\)/g)) {
      const destination = match[1];
      if (destination.startsWith("https://www.jewellinkmagazine.com/")) {
        assert.match(destination, /^https:\/\/www\.jewellinkmagazine\.com\/training\/[a-z0-9-]+$/);
      } else {
        assert.match(destination, /^https:\/\/(?:www\.)?(?:linkd|jewellink|countretail|jewelhire)\.com\//);
      }
    }
    assert.ok((await stat(new URL(`../public/assets/blog/${article.slug}.png`,import.meta.url))).size > 1000);
  }
  assert.equal(articles.find(a => a.slug === "connected-jewelry-retail-systems").publishAt,"2027-03-11T09:00:00-06:00");
});

test("release gate excludes drafts, invalid dates, and future posts even if marked published", () => {
  const at = Date.parse(first.publishAt);
  assert.equal(isPublished(first,at-1),false);
  assert.equal(isPublished(first,at),true);
  assert.equal(isPublished({...first,status:"draft"},at+1000),false);
  assert.equal(isPublished({...first,publishAt:"not-a-date"},at),false);
  assert.equal(isPublished({...first,status:"published"},at-1),false);
  assert.equal(publishedArticles(articles,at).length,1);
  assert.equal(publishedArticles(articles,Date.parse(articles[1].publishAt)-1).length,1);
  assert.equal(publishedArticles(articles,Date.parse(articles[1].publishAt)).length,2);
  assert.equal(publishedArticles(articles,Date.parse(articles.at(-1).publishAt)).length,articles.length);
});

const {default:worker} = await import("../dist/server/index.js");
async function request(path) {
  const response = await worker.fetch(new Request(`https://linkd.com${path}`,{headers:{accept:"text/html"}}),{ASSETS:{fetch:async()=>new Response("Not found",{status:404})}},{waitUntil(){},passThroughOnException(){}});
  return {response,text:await response.text()};
}
async function atTime(iso,fn) {
  const RealDate=globalThis.Date, now=RealDate.parse(iso);
  globalThis.Date=class extends RealDate { constructor(...args){if(args.length) super(...args);else super(now);} static now(){return now;} };
  try {await fn();} finally {globalThis.Date=RealDate;}
}

test("same built worker releases articles at request time across pages, homepage, sitemap and RSS", async () => {
  const second=articles[1];
  await atTime("2026-12-01T14:59:59Z", async()=>{
    const hidden=await request(`/blog/${first.slug}`);
    assert.equal(hidden.response.status,404);
    assert.doesNotMatch(hidden.text,new RegExp(first.title.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")));
    assert.match(hidden.response.headers.get("cache-control"),/no-store/);
    assert.doesNotMatch((await request("/blog/feed.xml")).text,/<item>/);
  });
  await atTime("2026-12-01T15:00:00Z",async()=>{
    for(const path of ["/blog","/","/sitemap.xml","/blog/feed.xml"]) {
      const {response,text}=await request(path);
      assert.equal(response.status,200,path);
      assert.ok(text.includes(first.slug),path);
      assert.ok(!text.includes(second.slug),`future content leaked at ${path}`);
      assert.match(response.headers.get("cache-control"),/no-store/,path);
    }
    const {response,text}=await request(`/blog/${first.slug}`);
    assert.equal(response.status,200);
    assert.match(text, /What a connected jewelry POS should bring to every sale/);
    assert.match(text, /"@type":"BlogPosting"/);
    assert.match(text, /"@type":"BreadcrumbList"/);
    assert.match(text, /rel="canonical" href="https:\/\/linkd.com\/blog\/connected-jewelry-pos"/);
    assert.match(text, /property="article:published_time"/);
    assert.match(text, /name="twitter:image"/);
    assert.match(text, /Start with the customer, not an empty cart/);
    assert.equal((await request(`/blog/${second.slug}`)).response.status,404);
    assert.equal((await request("/blog/not-a-real-article")).response.status,404);
  });
  await atTime("2026-12-03T15:00:00Z",async()=>{
    assert.equal((await request(`/blog/${second.slug}`)).response.status,200);
    assert.ok((await request("/sitemap.xml")).text.includes(second.slug));
    assert.ok((await request("/")).text.includes(second.slug));
    assert.ok((await request("/blog")).text.includes(second.slug));
    assert.ok((await request("/blog/feed.xml")).text.includes(second.slug));
    assert.ok((await request("/blog?q=repair")).text.includes(second.title));
    assert.ok(!(await request("/blog?category=Repairs")).text.includes(`/blog/${first.slug}`));
  });
  await atTime(articles.at(-1).publishAt,async()=>{
    assert.equal(((await request("/blog/feed.xml")).text.match(/<item>/g)||[]).length,allArticles.length);
    for(const article of articles) {
      const result=await request(`/blog/${article.slug}`);
      assert.equal(result.response.status,200,article.slug);
      assert.ok(result.text.includes(article.description),article.slug);
    }
    const paged=await request("/blog?page=2");
    assert.match(paged.text,/Page .*2.* of .*4/);
    assert.ok((await request("/blog?q=nonexistentzzz")).text.includes("No articles match"));
  });
});

test("public Pages artifacts contain no future article bodies and sitemap is routed to the worker", async()=>{
  const routes=JSON.parse(await readFile(new URL("../dist/pages/_routes.json",import.meta.url),"utf8"));
  assert.ok(!routes.exclude.includes("/sitemap.xml"));
  async function scan(dir) {
    for(const item of await readdir(dir,{withFileTypes:true})) {
      const path=new URL(item.name+(item.isDirectory()?"/":""),dir);
      if(item.isDirectory()) await scan(path);
      else if(/\.(js|json|html|txt)$/.test(item.name) && item.name!=="_worker.js") {
        const text=await readFile(path,"utf8");
        assert.ok(!text.includes("A repair begins before the jeweler touches the piece"),path.pathname);
      }
    }
  }
  await scan(new URL("../dist/pages/",import.meta.url));
});


test("holiday article keeps the Journal photo, source credit, checklist and discovery links",async()=>{
 assert.equal(holiday.length,2);assert.equal(new Set(allArticles.map(a=>a.slug)).size,allArticles.length);
 for(const a of holiday){
  assert.equal(a.status,'published');assert.ok(a.journalPhoto);assert.ok(a.body.split(/\s+/).length>=600);
  assert.doesNotMatch(a.body,/Sissy|Log Cabin|AAMINA|ISRAEL ROMERO|Lorem ipsum/i);
  assert.match(a.sourceCredit,/William Jones IV/);assert.ok(a.body.includes(a.sourceCredit));
  assert.ok((await stat(new URL(`../public${a.image}`,import.meta.url))).size>1000);
  await atTime(a.publishAt,async()=>{
   const {response,text}=await request('/blog/'+a.slug);assert.equal(response.status,200);assert.ok(text.includes(a.image));assert.ok(text.includes(a.imageAlt));assert.ok(text.includes(a.slug==='jewelry-checkout-customer-follow-up'?'Check every holiday promise':'Run a five-minute handoff'));assert.ok(text.includes('request-journal'));
   for(const path of ['/sitemap.xml','/blog/feed.xml'])assert.ok((await request(path)).text.includes(a.slug));
  });
 }
});

test("the serialized inventory guide links directly to the public Academy exercise", async () => {
  await atTime("2026-12-12T18:00:00Z", async () => {
    const { response, text } = await request("/blog/serialized-jewelry-inventory");
    assert.equal(response.status, 200);
    assert.ok(text.includes('href="https://www.jewellinkmagazine.com/training/review-a-bridal-price"'));
    assert.doesNotMatch(text, /jewellinkmagazine[.]com[/]preview/);
  });
});
