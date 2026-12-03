export const PIXEL_ID = '1129846359674735';
export const CONSENT_KEY = 'linkd-advertising-choice-v1';
const publicPaths = /^\/(?:$|pricing\/?$|schedule-demo\/?$|guided-demo\/?$|suite-demo\/?$|jewelry-pos\/?$|inventory\/?$|repairs\/?$|payments\/?$|accounting\/?$|integrations\/?$|ecosystem\/?$|multi-store\/?$|security\/?$|blog(?:\/[-a-z0-9]+)?\/?$)/;
export function safePixelPage(value) {
  try { const u=new URL(value); return u.protocol==='https:'&&['linkd.com','www.linkd.com'].includes(u.hostname)&&publicPaths.test(u.pathname)&&(!u.hash||/^#(top|main-content|pricing|product|platform|integrations|ecosystem|services|journal|faq|film|feature-(jewelry-pos|crm|inventory|repairs))$/.test(u.hash))&&[...u.searchParams.entries()].every(([k,v])=>/^utm_(source|medium|campaign|content|term)$/.test(k)||k==='fbclid'||(k==='intent'&&v==='onboarding')||(k==='demo_month'&&/^202[67]-(0[1-9]|1[0-2])$/.test(v))); } catch { return false; }
}
export function advertisingAllowed() {
  if(typeof window==='undefined'||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return false;
  try{return localStorage.getItem(CONSENT_KEY)==='allow';}catch{return false;}
}
function eligible(){return advertisingAllowed()&&safePixelPage(window.location.href)&&(!document.referrer||safePixelPage(document.referrer)||!document.referrer.includes('linkd.com'));}
function pixel(){
  if(!eligible())return null;
  if(!window.fbq){
    const q=function(){q.callMethod?q.callMethod.apply(q,arguments):q.queue.push(arguments)};
    q.queue=[];q.loaded=true;q.version='2.0';q.push=q;
    window.fbq=q;window._fbq=q;
    q('set','autoConfig',false,PIXEL_ID);
    q('init',PIXEL_ID);
    const script=document.createElement('script');script.async=true;script.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(script);
  }
  return window.fbq;
}
let lastPage='';
export function trackPage(){const q=pixel();if(q&&lastPage!==location.href){q('consent','grant');q('trackSingle',PIXEL_ID,'PageView');lastPage=location.href;}}
const sent=new Set();
export function trackAcceptedLead(response){
  // The server supplies this only after Sales Force has acknowledged the lead.
  const id=response?.headers?.get('X-Linkd-Lead-ID');
  if(!response?.ok||!id||sent.has(id))return;
  const q=pixel();if(!q)return;
  q('trackSingle',PIXEL_ID,'Lead',{}, {eventID:id});sent.add(id);
}
export function chooseAdvertising(choice){
  try{localStorage.setItem(CONSENT_KEY,choice);}catch{}
  if(choice==='allow')trackPage();
  else {
    window.fbq?.('consent','revoke');lastPage='';
    for(const name of ['_fbp','_fbc'])for(const domain of ['', '; domain=.linkd.com'])document.cookie=`${name}=; Max-Age=0; path=/${domain}; SameSite=Lax; Secure`;
  }
}
