const KEY = 'linkd-campaign-attribution-v1';
const FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

export function campaignFields(value) {
  return Object.fromEntries(FIELDS.flatMap(key => {
    const field = value?.[key];
    return typeof field === 'string' && field.trim() ? [[key, field.trim().slice(0, 500)]] : [];
  }));
}

// Keep only campaign labels for this tab's visit. Never persist form values,
// account tokens, passwords, or arbitrary URL parameters.
export function captureAttribution(url, storage) {
  const current = campaignFields(Object.fromEntries(new URL(url).searchParams));
  if (Object.keys(current).length) {
    try { storage?.setItem(KEY, JSON.stringify(current)); } catch {}
    return current;
  }
  try { return campaignFields(JSON.parse(storage?.getItem(KEY) || '{}')); }
  catch { return {}; }
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  let storage;
  try { storage = window.sessionStorage; } catch {}
  return captureAttribution(window.location.href, storage);
}
