/* Aggregate site diagnostics: no visitor identifier, cookie writes, or third-party requests. */
(() => {
  const pages = new Set(['/', '/guided-demo', '/schedule-demo', '/pricing', '/cfo', '/suite-demo', '/jewelry-pos', '/inventory', '/repairs', '/payments', '/accounting', '/integrations', '/ecosystem', '/multi-store', '/security']);
  if (!['linkd.com', 'www.linkd.com'].includes(location.hostname)) return;
  const page = location.pathname.replace(/\/$/, '') || '/';
  if (!pages.has(page)) return;
  const params = new URL(location.href).searchParams;
  const source = ({fb:'facebook', facebook:'facebook', ig:'instagram', instagram:'instagram'})[params.get('utm_source')?.toLowerCase()] || 'other';
  const label=params.get('utm_campaign') || '';
  const campaign=label==='linkd_carousel_dec2026'?'carousel_dec2026':label.startsWith('internal_tracking_qa_')?'internal_qa':'other';
  const sent = new Set();
  function count(metric) {
    if(sent.has(metric))return; sent.add(metric);
    void fetch('/api/site-measurement', {method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true, headers:{'content-type':'application/json'}, body:JSON.stringify({page,source,campaign,metric})}).catch(()=>{});
  }
  function ready() {
    let state='pending';
    if(navigator.globalPrivacyControl || navigator.doNotTrack==='1')state='privacy_blocked';
    else try { const choice=localStorage.getItem('linkd-advertising-choice-v1'); if(choice==='allow')state='allowed'; else if(choice==='decline')state='declined'; } catch {state='storage_unavailable';}
    count('loaded_'+state);
  }
  if(document.prerendering)document.addEventListener('prerenderingchange',ready,{once:true}); else ready();
  window.addEventListener('linkd-advertising-choice', event => {if(['allow','decline'].includes(event.detail))count('choice_'+event.detail);});
})();
