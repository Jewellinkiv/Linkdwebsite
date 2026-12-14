import { deliverIntake } from './sales-force.mjs';

const encoder = new TextEncoder();
const id = value => typeof value === 'string' && /^\d{5,30}$/.test(value);
const clean = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const reply = (status, message) => new Response(message, { status, headers: { 'cache-control': 'no-store', 'content-type': 'text/plain' } });

// Match the reviewed, published form exactly; older inquiries must not inherit this offer.
const januaryDemoForms = new Map([
  ['1859760935074361', 'Linkd | January 2027 Demo | $750 Migration Waived'],
  ['1841682293751699', 'Linkd | January 2027 Demo | Reel Boost | $750 Migration Waived'],
]);
const januaryDemoOffer = 'Book a demo for January 2027 and we will waive our $750 data migration fee when you move to Linkd.';
const contactNames = new Set(['full_name', 'first_name', 'last_name', 'email', 'phone_number', 'company_name']);

export async function boundedBody(request) {
  const reader = request.body?.getReader();
  let raw = '', size = 0;
  const decoder = new TextDecoder();
  if (reader) {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 64000) { await reader.cancel(); throw new Error('oversize'); }
      raw += decoder.decode(value, { stream: true });
    }
  }
  return raw + decoder.decode();
}

export async function signed(raw, signature, secret) {
  if (!/^sha256=[a-f0-9]{64}$/.test(signature || '')) return false;
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const bytes = Uint8Array.from(signature.slice(7).match(/../g), hex => parseInt(hex, 16));
  return crypto.subtle.verify('HMAC', key, bytes, encoder.encode(raw));
}

export async function deliverMetaLead(event, env, dependencies = {}) {
  const send = dependencies.fetch || fetch;
  const deliver = dependencies.deliver || deliverIntake;
  const url = new URL(`https://graph.facebook.com/v27.0/${event.leadgen_id}`);
  url.searchParams.set('fields', 'id,created_time,form_id,ad_id,field_data');
  let result;
  try {
    result = await send(url.href, { headers: { authorization: `Bearer ${env.META_LEADS_PAGE_TOKEN}` }, redirect: 'manual', signal: AbortSignal.timeout(15000) });
  } catch {
    throw Object.assign(new Error('Meta request failed'), { stage: 'meta_fetch' });
  }
  if (!result.ok) {
    let code;
    try { const data = await result.json(); if (Number.isInteger(data?.error?.code)) code = data.error.code; } catch {}
    throw Object.assign(new Error('Meta retrieval failed'), { stage: 'meta_retrieval', status: result.status, code });
  }
  let payload;
  try { payload = normalizeMetaLead(await result.json(), event, env.META_LEADS_FORM_NAME); }
  catch (error) {
    const knownReasons = new Set(['Invalid lead response', 'Invalid lead answer', 'Lead has no contact information', 'Invalid lead timestamp']);
    throw Object.assign(new Error('Meta lead validation failed'), { stage: 'meta_validation', reason: knownReasons.has(error.message) ? error.message : undefined });
  }
  try {
    const delivery = await deliver(env, 'linkd', payload);
    if (!delivery?.enabled) throw new Error('disabled');
  } catch { throw Object.assign(new Error('Intake delivery failed'), { stage: 'intake_delivery' }); }
}

export function normalizeMetaLead(lead, event, formName) {
  if (!lead || lead.id !== event.leadgen_id || lead.form_id !== event.form_id || !Array.isArray(lead.field_data) || lead.field_data.length > 40) throw new Error('Invalid lead response');
  const answers = Object.create(null);
  const boostQuestions = event.form_id === '1841682293751699' ? {'0':'jewelry_store_role','1':'current_pos'} : {};
  for (const item of lead.field_data) {
    if (typeof item?.name !== 'string') throw new Error('Invalid lead answer');
    // Meta may omit values for unanswered optional questions. The contact
    // requirement below still rejects records with no usable email or phone.
    if (item.values == null) continue;
    if (!Array.isArray(item.values)) throw new Error('Invalid lead answer');
    const originalName = clean(item.name, 90);
    const lowerName = originalName.toLowerCase();
    const name = boostQuestions[originalName] || (lowerName === 'phone' ? 'phone_number' : contactNames.has(lowerName) ? lowerName : originalName);
    answers[name] = clean(item.values.filter(v => typeof v === 'string').join('; '), 4000);
  }
  const email = clean(answers.email, 254).toLowerCase();
  const phone = clean(answers.phone_number, 80);
  if (!email && !phone) throw new Error('Lead has no contact information');
  const created = new Date(lead.created_time);
  if (!Number.isFinite(created.getTime())) throw new Error('Invalid lead timestamp');
  const fields = {
    source: 'Meta Instant Form',
    metaLeadId: event.leadgen_id,
    metaFormId: event.form_id,
    metaPageId: event.page_id,
  };
  const januaryDemo = januaryDemoForms.has(event.form_id);
  if (januaryDemo) {
    fields.offer = januaryDemoOffer;
    fields.requestedDemoMonth = 'January 2027';
    fields.bookingStatus = 'Requested - Dillan to confirm date and time';
  }
  const adId = id(lead.ad_id) ? lead.ad_id : id(event.ad_id) ? event.ad_id : '';
  if (adId) fields.metaAdId = adId;
  for (const [name, value] of Object.entries(answers)) {
    if (!contactNames.has(name) && Object.keys(fields).length < 40) fields[`answer:${name}`] = value;
  }
  return {
    submissionId: `meta:${event.leadgen_id}`,
    form: januaryDemo ? januaryDemoForms.get(event.form_id) : clean(formName, 150) || 'Facebook lead form',
    name: clean(answers.full_name || [answers.first_name, answers.last_name].filter(Boolean).join(' '), 150) || 'Meta inquiry',
    email, phone,
    company: clean(answers.company_name, 180),
    message: januaryDemo ? `January 2027 demo requested. Dillan to confirm date and time. Offer: ${januaryDemoOffer}` : 'Inquiry submitted through the Linkd Facebook / Instagram lead form.',
    pageUrl: 'https://linkd.com/',
    submittedAt: created.toISOString(),
    fields,
    tracking: { utm_source: 'meta', utm_medium: 'lead_form', utm_campaign: januaryDemo ? 'linkd_january2027_migration' : 'linkd_instant_forms_dec2026', ...(adId ? { utm_content: adId } : {}) },
  };
}

/** Meta retries failed deliveries; Salesforce's meta:<lead-id> key deduplicates them. */
export async function metaLeadRequest(request, env, dependencies = {}) {
  if (env.META_LEADS_ENABLED !== 'true') return reply(503, 'Lead integration is not enabled');
  const verifyToken = env.META_LEADS_VERIFY_TOKEN;
  if (typeof verifyToken !== 'string' || verifyToken.length < 32) return reply(503, 'Lead integration is not configured');
  if (request.method === 'GET') {
    const url = new URL(request.url);
    const challenge = url.searchParams.get('hub.challenge');
    if (url.searchParams.get('hub.mode') !== 'subscribe' || url.searchParams.get('hub.verify_token') !== verifyToken || !/^\d{1,100}$/.test(challenge || '')) return reply(403, 'Verification failed');
    return reply(200, challenge);
  }
  if (request.method !== 'POST') return reply(405, 'Method not allowed');
  const forms = String(env.META_LEADS_FORM_IDS || '').split(',').map(s => s.trim()).filter(id);
  if (!id(env.META_LEADS_PAGE_ID) || !forms.length || typeof env.META_LEADS_APP_SECRET !== 'string' || env.META_LEADS_APP_SECRET.length < 24 || !env.META_LEADS_PAGE_TOKEN || env.SALES_FORCE_ENABLED !== 'true' || !env.SALES_FORCE_SIGNING_KEY) return reply(503, 'Lead integration is not configured');
  let raw;
  try { raw = await boundedBody(request); } catch { return reply(413, 'Payload too large'); }
  if (!await signed(raw, request.headers.get('x-hub-signature-256'), env.META_LEADS_APP_SECRET)) return reply(401, 'Invalid signature');
  let payload;
  try { payload = JSON.parse(raw); } catch { return reply(400, 'Invalid payload'); }
  if (payload?.object !== 'page' || !Array.isArray(payload.entry) || payload.entry.length > 20) return reply(400, 'Invalid payload');
  const events = [];
  for (const entry of payload.entry) {
    if (!Array.isArray(entry.changes) || entry.changes.length > 20) return reply(400, 'Invalid changes');
    for (const change of entry.changes) {
      if (change.field !== 'leadgen') continue;
      const event = change.value;
      // A shared Meta app may receive unrelated Pages/forms. Never retrieve them.
      if (entry.id !== env.META_LEADS_PAGE_ID || event?.page_id !== env.META_LEADS_PAGE_ID || !forms.includes(event.form_id)) continue;
      if (!id(event.leadgen_id)) return reply(400, 'Invalid lead identifier');
      events.push(event);
    }
  }
  if (events.length > 20) return reply(400, 'Too many leads');
  try {
    // Bounded concurrency; no acknowledgement until every accepted lead is persisted.
    for (let start = 0; start < events.length; start += 4) {
      await Promise.all(events.slice(start, start + 4).map(event => deliverMetaLead(event, env, dependencies)));
    }
    return reply(200, 'EVENT_RECEIVED');
  } catch (error) {
    // Deliberately omit names, contact details, API responses, and credentials from logs.
    console.error('Meta lead intake could not confirm delivery; provider retry required', { stage: error.stage, status: error.status, code: error.code, reason: error.reason });
    return reply(503, 'Lead delivery not confirmed');
  }
}
