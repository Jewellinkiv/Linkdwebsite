// First-party aggregate diagnostics. No identities, cookies, raw URLs or headers are stored.
const pages = new Set(['/', '/guided-demo', '/schedule-demo', '/pricing', '/cfo', '/suite-demo', '/jewelry-pos', '/inventory', '/repairs', '/payments', '/accounting', '/integrations', '/ecosystem', '/multi-store', '/security']);
const sources = new Set(['facebook', 'instagram', 'other']);
const campaigns = new Set(['carousel_dec2026', 'internal_qa', 'other']);
const clientMetrics = new Set(['loaded_pending', 'loaded_allowed', 'loaded_declined', 'loaded_privacy_blocked', 'loaded_storage_unavailable', 'choice_allow', 'choice_decline']);
const metaMetrics = new Set(['meta_page_accepted', 'meta_page_failed', 'meta_page_skipped', 'meta_page_unmatched', 'meta_page_invalid']);
export function dimensions(value) {
  try {
    const u = new URL(value);
    const page = u.pathname.replace(/\/$/, '') || '/';
    if (!['https://linkd.com', 'https://www.linkd.com'].includes(u.origin) || !pages.has(page)) return null;
    const source = ({fb:'facebook', facebook:'facebook', ig:'instagram', instagram:'instagram'})[u.searchParams.get('utm_source')?.toLowerCase()] || 'other';
    const label = u.searchParams.get('utm_campaign') || '';
    const campaign = label === 'linkd_carousel_dec2026' ? 'carousel_dec2026' : label.startsWith('internal_tracking_qa_') ? 'internal_qa' : 'other';
    return {page, source, campaign};
  } catch { return null; }
}
export async function recordMeasurement(env, dimensions, metric) {
  if (!env.SITE_MEASUREMENT || !dimensions || !pages.has(dimensions.page) || !sources.has(dimensions.source) || !campaigns.has(dimensions.campaign) || ![...clientMetrics, ...metaMetrics, 'document'].includes(metric)) return false;
  try {
    await env.SITE_MEASUREMENT.prepare(`INSERT INTO daily_counts (day,page,source,campaign,metric,total) VALUES (?,?,?,?,?,1) ON CONFLICT(day,page,source,campaign,metric) DO UPDATE SET total=total+1`).bind(new Date().toISOString().slice(0,10), dimensions.page, dimensions.source, dimensions.campaign, metric).run();
    return true;
  } catch { console.warn('site_measurement_write_failed'); return false; }
}
export function documentDimensions(request, response) {
  if (request.method !== 'GET' || response.status !== 200 || !response.headers.get('content-type')?.includes('text/html') || request.headers.has('rsc') || /prefetch|prerender/i.test((request.headers.get('purpose') || '') + (request.headers.get('sec-purpose') || '')) || /bot|crawler|spider|facebookexternalhit|facebot|headless/i.test(request.headers.get('user-agent') || '')) return null;
  return dimensions(request.url);
}
export async function measurementRequest(request, env) {
  const headers = {'Cache-Control':'no-store'};
  const origin = new URL(request.url).origin;
  if (request.method !== 'POST' || !['https://linkd.com', 'https://www.linkd.com'].includes(origin) || request.headers.get('origin') !== origin || request.headers.get('sec-fetch-site') === 'cross-site') return new Response(null,{status:403,headers});
  if (!request.headers.get('content-type')?.startsWith('application/json')) return new Response(null,{status:415,headers});
  let data;
  try {
    const reader = request.body?.getReader(); let size=0, text=''; const decoder=new TextDecoder();
    if (reader) while (true) { const {done,value}=await reader.read(); if(done)break; size+=value.byteLength; if(size>512){void reader.cancel();return new Response(null,{status:413,headers});} text+=decoder.decode(value,{stream:true}); }
    data=JSON.parse(text+decoder.decode());
  } catch { return new Response(null,{status:400,headers}); }
  if (!data || Object.keys(data).sort().join(',') !== 'campaign,metric,page,source' || !clientMetrics.has(data.metric) || !pages.has(data.page) || !sources.has(data.source) || !campaigns.has(data.campaign)) return new Response(null,{status:400,headers});
  const ok=await recordMeasurement(env,data,data.metric);
  return new Response(null,{status:ok?204:503,headers});
}
