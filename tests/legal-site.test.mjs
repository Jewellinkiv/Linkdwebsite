import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';

const root = resolve('dist/legal');
const html = await readFile(resolve(root, 'index.html'), 'utf8');

test('standalone legal publication has all documents and working internal links', async () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'IDs must be unique');
  assert.equal((html.match(/<article\b/g) ?? []).length, 13);
  for (const [, href] of html.matchAll(/\bhref="#([^"]+)"/g)) assert.ok(ids.includes(href), `Missing target ${href}`);
  for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"#]*)"/g)) assert.ok((await stat(resolve(root, `.${path}`))).isFile(), `Missing asset ${path}`);
  assert.match(html, /<link rel="canonical" href="https:\/\/legal.linkd.com\/">/);
  assert.match(html, /href="https:\/\/linkd.com\/login"/);
  assert.doesNotMatch(html, /href="\/login"|Draft customer-facing|mock legal center|<script\b/);
});

test('published POS responsibilities retain the verification and risk allocation provisions', () => {
  for (const id of ['verify-your-numbers', 'retailer-tax-responsibility', 'retailer-accounting-responsibility', 'retailer-hold-harmless', 'indemnity-and-liability']) assert.ok(html.includes(`id="${id}"`));
  assert.match(html, /RETAILER IS RESPONSIBLE FOR INDEPENDENTLY VERIFYING/);
  assert.match(html, /defend, indemnify, and hold harmless/);
  assert.match(html, /gross negligence, fraud, or willful misconduct/);
  assert.match(html, /Publication alone does not retroactively amend an existing agreement/);
});
test('CFO responsibilities and protected section links are published', () => {
  for (const id of ['cfo-responsibilities', 'cfo-not-professional-advice', 'cfo-financial-verification', 'cfo-forecast-limitations', 'cfo-ai-review', 'cfo-actions-and-delivery', 'cfo-report-sharing', 'cfo-hold-harmless']) assert.ok(html.includes(`id="${id}"`));
  assert.match(html, /THE NAME CFO DOES NOT APPOINT LINKD AS YOUR CHIEF FINANCIAL OFFICER/);
  assert.match(html, /including POS and CFO/);
  assert.match(html, /Mandatory consumer rights, where applicable, are not waived/);
  assert.match(html, /December 10, 2026 \(revision 2\)/);
});
