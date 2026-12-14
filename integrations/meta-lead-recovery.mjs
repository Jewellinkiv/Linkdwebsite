import { boundedBody, signed, deliverMetaLead } from './meta-leads.mjs';

const validId = value => typeof value === 'string' && /^\d{5,30}$/.test(value);
const reply = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

// Operations-only replay. Reuse the existing brand intake credential, with a
// separate signature context and five-minute expiry. Never return lead PII.
export async function recoverMetaLeads(request, env, dependencies = {}) {
  if (request.method !== 'POST') return reply(405, { error: 'Method not allowed' });
  if (env.META_LEADS_ENABLED !== 'true' || env.SALES_FORCE_ENABLED !== 'true' || !env.META_LEADS_PAGE_TOKEN || !validId(env.META_LEADS_PAGE_ID) || typeof env.SALES_FORCE_SIGNING_KEY !== 'string' || env.SALES_FORCE_SIGNING_KEY.length < 24) return reply(503, { error: 'Integration unavailable' });
  const timestamp = request.headers.get('x-linkd-recovery-timestamp') || '';
  if (!/^\d{10}$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return reply(401, { error: 'Invalid authentication' });
  let raw;
  try { raw = await boundedBody(request); } catch { return reply(413, { error: 'Payload too large' }); }
  if (!await signed(`meta-lead-recovery/v1:${timestamp}:${raw}`, request.headers.get('x-linkd-recovery-signature'), env.SALES_FORCE_SIGNING_KEY)) return reply(401, { error: 'Invalid authentication' });
  let body;
  try { body = JSON.parse(raw); } catch { return reply(400, { error: 'Invalid JSON' }); }
  const forms = String(env.META_LEADS_FORM_IDS || '').split(',').map(s => s.trim()).filter(validId);
  if (!forms.includes(body?.formId) || !Array.isArray(body.leadIds) || body.leadIds.length < 1 || body.leadIds.length > 20 || !body.leadIds.every(validId)) return reply(400, { error: 'Invalid or unapproved form/lead identifiers' });
  const results = [];
  for (const leadId of new Set(body.leadIds)) {
    try {
      await deliverMetaLead({ leadgen_id: leadId, form_id: body.formId, page_id: env.META_LEADS_PAGE_ID }, env, dependencies);
      results.push({ leadId, delivered: true });
    } catch (error) {
      results.push({ leadId, delivered: false, stage: error.stage || 'unknown', ...(Number.isInteger(error.status) ? { status: error.status } : {}), ...(Number.isInteger(error.code) ? { code: error.code } : {}) });
    }
  }
  return reply(results.every(result => result.delivered) ? 200 : 503, { results });
}
