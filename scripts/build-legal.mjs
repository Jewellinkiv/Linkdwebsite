import { build } from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'dist/legal');
const bundle = await build({ entryPoints: [resolve(root, 'app/legal/content.ts')], bundle: true, write: false, platform: 'node', format: 'esm' });
const { legalDocuments, legalOrigin, legalVersion } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
const esc = (value) => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const href = (value) => value.startsWith('/') ? `https://linkd.com${value}` : value;
const links = (items) => items.map(link => `<a href="${esc(href(link.href))}">${esc(link.label)}</a>`).join('');
const ids = new Set();
for (const doc of legalDocuments) {
  for (const id of [doc.id, ...doc.sections.map(section => section.id).filter(Boolean)]) {
    if (ids.has(id)) throw new Error(`Duplicate legal anchor: ${id}`);
    ids.add(id);
  }
}
for (const doc of legalDocuments) for (const section of doc.sections) for (const link of section.links ?? []) {
  if (link.href.startsWith('#') && !ids.has(link.href.slice(1))) throw new Error(`Missing legal link target: ${link.href}`);
}

const documents = legalDocuments.map(doc => `<article class="document" id="${esc(doc.id)}" aria-labelledby="${esc(doc.id)}-title">
  <div class="documentTop"><span>Linkd legal</span><span>Version ${esc(legalVersion)}</span></div>
  <h2 id="${esc(doc.id)}-title">${esc(doc.title)}</h2><p class="description">${esc(doc.description)}</p>
  ${doc.sections.map(section => `<section${section.id ? ` id="${esc(section.id)}"` : ''} class="provision${section.emphasis ? ' emphasis' : ''}"><h3>${esc(section.title)}</h3>${(section.paragraphs ?? []).map(text => `<p>${esc(text)}</p>`).join('')}${section.items ? `<ul>${section.items.map(text => `<li>${esc(text)}</li>`).join('')}</ul>` : ''}${section.links ? `<div class="relatedLinks">${links(section.links)}</div>` : ''}</section>`).join('')}
  <a class="backToDocuments" href="#legal-title">Back to documents</a></article>`).join('');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linkd POS &amp; CFO Legal Center</title>
<meta name="description" content="Linkd POS and CFO terms, financial verification, forecasts, tax and accounting responsibilities, privacy, data processing, and security policies."><link rel="canonical" href="${legalOrigin}/"><meta property="og:title" content="Linkd POS &amp; CFO Legal Center"><meta property="og:description" content="Legal terms and financial responsibilities for Linkd POS and CFO."><meta property="og:type" content="website"><meta property="og:url" content="${legalOrigin}/"><link rel="stylesheet" href="/styles.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml"></head>
<body class="page"><a class="skipLink" href="#legal-title">Skip to legal documents</a>
<header class="siteHeader"><a class="brand" href="https://linkd.com" aria-label="Linkd home"><span class="brandCrop"><img src="/assets/linkd-logo.webp" alt="Linkd" width="1200" height="721"></span><span class="brandLabel">Legal center</span></a><nav aria-label="Legal navigation"><a href="#terms">Terms</a><a href="#pos-responsibilities">POS responsibilities</a><a href="#cfo-responsibilities">CFO terms</a><a href="#privacy">Privacy</a><a href="#contact">Contact</a></nav></header>
<main><section class="hero" aria-labelledby="legal-title"><div class="heroInner"><p class="eyebrow">Linkd POS and CFO legal center</p><h1 id="legal-title">Legal terms for<br>your retail business.</h1><p class="intro">Agreements, retailer responsibilities, privacy practices, and data protection resources for Linkd point of sale, CFO financial intelligence, and store management. Linkd is a service of JewelLink LLC.</p><div class="heroMeta"><span>Published ${esc(legalVersion)}</span><a href="#pos-responsibilities">Accuracy, taxes, and accounting</a><a href="#cfo-responsibilities">CFO and forecasts</a><a href="#retailer-hold-harmless">Hold-harmless terms</a></div></div></section>
<div class="shell"><aside class="sidebar"><nav class="documentNav" aria-label="Legal documents"><p>Find a document</p>${legalDocuments.map(doc => `<a href="#${esc(doc.id)}">${esc(doc.label)}</a>`).join('')}</nav><p class="sidebarNote">Your signed agreement may contain additional or different terms for your service.</p></aside><div class="documents">${documents}</div></div></main>
<footer class="siteFooter"><div><strong>Linkd</strong><p>Jewelry POS and store-management software.<br>A service of JewelLink LLC.</p></div><nav aria-label="Footer navigation"><a href="https://linkd.com">Back to Linkd</a><a href="https://pos.linkd.com">Sign in to POS</a><a href="https://cfo.linkd.com/retail">Open Linkd CFO</a><a href="mailto:support@jewellink.com">Contact support</a><a href="#legal-title">Back to documents</a></nav><p class="copyright">© 2026 Linkd. All rights reserved.</p></footer></body></html>`;

await rm(out, { recursive: true, force: true });
await mkdir(resolve(out, 'assets'), { recursive: true });
await writeFile(resolve(out, 'index.html'), html);
await cp(resolve(root, 'public/assets/brand/linkd-logo-main.webp'), resolve(out, 'assets/linkd-logo.webp'));
const sharedCSS = await readFile(resolve(root, 'app/legal/page.module.css'), 'utf8');
const standaloneCSS = await readFile(resolve(root, 'legal-site/styles.css'), 'utf8');
await writeFile(resolve(out, 'styles.css'), `${sharedCSS}\n${standaloneCSS}`);
await cp(resolve(root, 'legal-site/_headers'), resolve(out, '_headers'));
await cp(resolve(root, 'legal-site/favicon.svg'), resolve(out, 'favicon.svg'));
await writeFile(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${legalOrigin}/sitemap.xml\n`);
await writeFile(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${legalOrigin}/</loc><lastmod>2026-12-10</lastmod></url></urlset>\n`);
await writeFile(resolve(out, '404.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Linkd Legal</title></head><body><h1>Page not found</h1><p><a href="/">Open the Linkd Legal Center</a></p></body></html>');
console.log(`Built Linkd legal center: ${legalDocuments.length} documents from the shared legal source in dist/legal.`);
