// Server only. Never import this module from a client component.
import { dimensions, recordMeasurement } from './site-measurement.mjs';
import { engagementData, ENGAGEMENT_EVENTS } from './engagement-events.mjs';
import { PIXEL_ID, CONSENT_KEY, safePixelPage } from './meta-pixel.mjs';

function cookie(request, name) {
  return request.headers.get('cookie')?.split(';').map(v => v.trim())
    .find(v => v.startsWith(`${name}=`))?.slice(name.length + 1) || '';
}

export function serverAdvertisingAllowed(request) {
  return cookie(request, CONSENT_KEY) === 'allow'
    && request.headers.get('sec-gpc') !== '1'
    && request.headers.get('dnt') !== '1';
}

export async function sendMetaEvent(request, env, event, send = fetch) {
  if (!env.META_CONVERSIONS_ACCESS_TOKEN || !serverAdvertisingAllowed(request)) return { status: 'skipped' };
  if (!['PageView', 'Lead', ...ENGAGEMENT_EVENTS].includes(event.name) || !/^[a-zA-Z0-9:-]{1,200}$/.test(event.id || '')) return { status: 'invalid' };
  const customData = ENGAGEMENT_EVENTS.includes(event.name) ? engagementData(event.name, event.content) : {};
  if (!customData) return { status: 'invalid' };
  let url;
  try { url = new URL(event.url); } catch { return { status: 'invalid' }; }
  // The signup event is supplied only by the validated server signup handler.
  // Send a fixed path, never credentials, query strings, form data, or hashes.
  if (!safePixelPage(url.href) && !(event.name === 'Lead' && url.href === 'https://linkd.com/start')) return { status: 'invalid' };
  const userData = {};
  const ua = request.headers.get('user-agent');
  const ip = request.headers.get('cf-connecting-ip');
  if (ua) userData.client_user_agent = ua.slice(0, 1000);
  if (ip && /^[a-fA-F0-9:.]{3,45}$/.test(ip)) userData.client_ip_address = ip;
  for (const key of ['fbp', 'fbc']) {
    const value = cookie(request, `_${key}`);
    if (/^fb\.\d\.\d{10,16}\.[A-Za-z0-9_-]{1,500}$/.test(value)) userData[key] = value;
  }
  // Meta needs enough information to match an event. Do not invent identifiers.
  if (!ua || !(userData.client_ip_address || userData.fbp || userData.fbc)) return { status: 'unmatched' };
  const payload = { data: [{ event_name: event.name, event_id: event.id,
    event_time: Math.floor(Date.now() / 1000), action_source: 'website',
    event_source_url: url.origin + url.pathname, user_data: userData,
    ...(Object.keys(customData).length ? { custom_data: customData } : {}) }] };
  try {
    const response = await send(`https://graph.facebook.com/v25.0/${PIXEL_ID}/events`, {
      method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(4000),
      headers: { 'content-type': 'application/json', authorization: `Bearer ${env.META_CONVERSIONS_ACCESS_TOKEN}` },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok || result.events_received !== 1) throw new Error('Event not acknowledged');
    console.info('meta_conversion', JSON.stringify({ event: event.name, status: 'accepted' }));
    return { status: 'accepted' };
  } catch {
    // Advertising delivery must never turn an accepted lead into a form failure.
    // No token, URL, contact information, or identifiers go into application logs.
    console.warn('meta_conversion', JSON.stringify({ event: event.name, status: 'failed' }));
    return { status: 'failed' };
  }
}

async function publicEventRequest(request, env, send, engagement = false) {
  const origin = new URL(request.url).origin;
  const headers = { 'Cache-Control': 'no-store' };
  if (request.method !== 'POST' || !['https://linkd.com', 'https://www.linkd.com'].includes(origin)
      || request.headers.get('origin') !== origin || request.headers.get('sec-fetch-site') === 'cross-site')
    return new Response(null, { status: 403, headers });
  if (!serverAdvertisingAllowed(request)) return new Response(null, { status: 204, headers: {...headers, 'X-Linkd-Meta-Status': 'skipped'} });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return new Response(null, { status: 415, headers });
  let data;
  try {
    const reader = request.body?.getReader();
    let text = '', size = 0;
    const decoder = new TextDecoder();
    if (reader) while (true) {
      const { done, value } = await reader.read(); if (done) break;
      size += value.byteLength;
      if (size > 2048) { void reader.cancel(); return new Response(null, { status: 413, headers }); }
      text += decoder.decode(value, { stream: true });
    }
    data = JSON.parse(text + decoder.decode());
  } catch { return new Response(null, { status: 400, headers }); }
  if (engagement && !engagementData(data?.name, data?.content)) return new Response(null, { status: 400, headers });
  const result = await sendMetaEvent(request, env, { name: engagement ? data.name : 'PageView', id: data?.id, url: data?.url, ...(engagement ? {content: data.content} : {}) }, send);
  if (!engagement) await recordMeasurement(env, dimensions(data?.url), `meta_page_${result.status}`);
  return new Response(null, { status: result.status === 'invalid' ? 400 : result.status === 'failed' ? 502 : 204, headers: {...headers, 'X-Linkd-Meta-Status': result.status} });
}

export function pageViewRequest(request, env, send = fetch) { return publicEventRequest(request, env, send); }
export function engagementRequest(request, env, send = fetch) { return publicEventRequest(request, env, send, true); }
