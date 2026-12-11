import { engagementData } from './engagement-events.mjs';
export const PIXEL_ID = '1129846359674735';
export const CONSENT_KEY = 'linkd-advertising-choice-v1';
const publicPaths = /^\/(?:$|pricing\/?$|cfo\/?$|schedule-demo\/?$|guided-demo\/?$|suite-demo\/?$|jewelry-pos\/?$|inventory\/?$|repairs\/?$|payments\/?$|accounting\/?$|integrations\/?$|ecosystem\/?$|multi-store\/?$|security\/?$|blog(?:\/[-a-z0-9]+)?\/?$)/;
export function safePixelPage(value) {
  try { const u=new URL(value); return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&['linkd.com','www.linkd.com'].includes(u.hostname)&&publicPaths.test(u.pathname)&&(!u.hash||/^#(capabilities|top|main-content|tour-heading|suite-access|early-access|pricing|product|platform|integrations|ecosystem|services|journal|faq|film|feature-(jewelry-pos|crm|inventory|repairs))$/.test(u.hash))&&[...u.searchParams.entries()].every(([k,v])=>/^utm_(source|medium|campaign|content|term)$/.test(k)||k==='fbclid'||(k==='intent'&&v==='onboarding')||(k==='demo_month'&&/^202[67]-(0[1-9]|1[0-2])$/.test(v))); } catch { return false; }
}
export function advertisingAllowed() {
  if(typeof window==='undefined'||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return false;
  try{return localStorage.getItem(CONSENT_KEY)==='allow';}catch{return false;}
}
export function safePixelReferrer(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    // External link shims can contain our URL in their query. Compare the
    // hostname, not the whole string, while retaining private-page protection.
    return !['linkd.com', 'www.linkd.com'].includes(url.hostname) || safePixelPage(value);
  } catch { return false; }
}
function eligible(){return advertisingAllowed()&&safePixelPage(window.location.href)&&safePixelReferrer(document.referrer);}
function pixel(){
  if(!eligible())return null;
  if(!window.fbq){
    const q=function(){if(q.callMethod)q.callMethod.apply(q,arguments);else q.queue.push(arguments)};
    q.queue=[];q.loaded=true;q.version='2.0';q.push=q;
    window.fbq=q;window._fbq=q;
    q('set','autoConfig',false,PIXEL_ID);
    q('init',PIXEL_ID);
    const script=document.createElement('script');script.async=true;script.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(script);
  }
  return window.fbq;
}
function syncAdvertisingCookies() {
  // The same explicit choice gates server events, including signup pages where
  // we deliberately do not load third-party JavaScript.
  document.cookie=`${CONSENT_KEY}=allow; Max-Age=31536000; path=/; SameSite=Lax; Secure`;
  const click = new URL(window.location.href).searchParams.get('fbclid');
  if (click && /^[A-Za-z0-9_-]{1,500}$/.test(click)) {
    const current = document.cookie.split(';').map(v=>v.trim()).find(v=>v.startsWith('_fbc='));
    if (!current?.endsWith('.'+click)) document.cookie=`_fbc=fb.1.${Date.now()}.${click}; Max-Age=7776000; path=/; SameSite=Lax; Secure`;
  }
}
// A bounded retry reuses the event ID, so Meta can deduplicate a late acknowledgement.
export async function deliverBrowserEvent(path, event) {
  for (let attempt = 0; attempt < 2; attempt++) {
    if (!advertisingAllowed()) return;
    try {
      const response = await fetch(path, { method:'POST', credentials:'same-origin', keepalive:true,
        headers:{'content-type':'application/json'}, body:JSON.stringify(event) });
      if (response.ok || (response.status < 500 && response.status !== 429)) return;
    } catch { /* Retry transient delivery once without blocking the page. */ }
  }
}
let lastPage='';
export function trackPage(){
  if (!eligible()) return;
  const href=window.location.href;
  const page=new URL(href); page.hash='';
  if(lastPage===page.href)return;
  syncAdvertisingCookies();
  const id=crypto.randomUUID();
  void deliverBrowserEvent('/api/meta/page-view', {id,url:href});
  try { const q=pixel(); if(q){q('consent','grant');q('trackSingle',PIXEL_ID,'PageView',{}, {eventID:id});} } catch {}
  lastPage=page.href;
}
const engagementSent=new Set();
export function trackEngagement(name, content) {
  if (!eligible()) return;
  const data=engagementData(name,content);
  if(!data)return;
  const key=`${new URL(window.location.href).pathname}:${name}:${content || ''}`;
  if(engagementSent.has(key))return;
  syncAdvertisingCookies();
  const id=crypto.randomUUID();
  void deliverBrowserEvent('/api/meta/engagement', {id,url:window.location.href,name,content});
  try { const q=pixel(); if(q)q(name==='ViewContent'?'trackSingle':'trackSingleCustom',PIXEL_ID,name,data,{eventID:id}); } catch {}
  engagementSent.add(key);
}
const sent=new Set();
export function trackAcceptedLead(response){
  // The server supplies this only after Sales Force has acknowledged the lead.
  const id=response?.headers?.get('X-Linkd-Lead-ID');
  if(!response?.ok||!id||sent.has(id))return;
  try { const q=pixel();if(!q)return;
    q('trackSingle',PIXEL_ID,'Lead',{}, {eventID:id});sent.add(id);
  } catch { /* An advertising SDK failure must not break a successful form. */ }
}
export function chooseAdvertising(choice){
  try{localStorage.setItem(CONSENT_KEY,choice);}catch{}
  try { window.dispatchEvent(new CustomEvent('linkd-advertising-choice', {detail:choice})); } catch {}
  if(choice==='allow')trackPage();
  else {
    try { window.fbq?.('consent','revoke'); } catch {} lastPage=''; engagementSent.clear();
    for(const name of [CONSENT_KEY,'_fbp','_fbc'])for(const domain of ['', '; domain=.linkd.com'])document.cookie=`${name}=; Max-Age=0; path=/${domain}; SameSite=Lax; Secure`;
  }
}
