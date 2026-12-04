import {test} from 'node:test';
import assert from 'node:assert/strict';
import {safePixelPage,CONSENT_KEY,trackPage,trackAcceptedLead,chooseAdvertising} from '../integrations/meta-pixel.mjs';
test('Meta tracking excludes credentials, account pages and tokenized URLs',()=>{
 for(const path of ['/','/pricing','/schedule-demo?utm_source=instagram&fbclid=click','/blog/jewelry-crm','/schedule-demo?intent=onboarding','/schedule-demo?demo_month=2027-01','/#pricing'])assert.equal(safePixelPage('https://linkd.com'+path),true,path);
 for(const path of ['/account','/login','/start','/suite-demo?resumeToken=secret','/?email=owner@example.com','/#secret','/api/trial/session'])assert.equal(safePixelPage('https://linkd.com'+path),false,path);
 assert.equal(safePixelPage('https://linkd.com.evil.test/'),false);
});
test('browser and server PageViews share an ID; an SDK error cannot break a successful form',async()=>{
 const oldFetch=globalThis.fetch, posted=[];
 const store=new Map([[CONSENT_KEY,'allow']]);
 globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 globalThis.window={location:{href:'https://linkd.com/pricing?utm_source=instagram'}};globalThis.location=window.location;
 globalThis.document={referrer:'',createElement:()=>({}),head:{appendChild(){}},cookie:''};
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{globalPrivacyControl:false,doNotTrack:null}});
 globalThis.fetch=async(url,options)=>{posted.push({url,...JSON.parse(options.body)});return new Response(null,{status:204});};
 try {
  trackPage(); trackPage();
  assert.equal(posted.length,1);assert.equal(posted[0].url,window.location.href);
  const page=window.fbq.queue.find(a=>a[2]==='PageView');assert.equal(page[4].eventID,posted[0].id);
  assert.match(document.cookie,/linkd-advertising-choice-v1=allow/);
  window.fbq=()=>{throw new Error('SDK failure');};
  assert.doesNotThrow(()=>trackAcceptedLead(new Response('{}',{headers:{'X-Linkd-Lead-ID':'sdk-failure-lead'}})));
  assert.doesNotThrow(()=>chooseAdvertising('decline'));
  assert.match(document.cookie,/Max-Age=0/);
 } finally {globalThis.fetch=oldFetch;}
});
test('Meta events require visitor choice and confirmed CRM receipt; retries deduplicate',()=>{
 const store=new Map(),scripts=[];
 globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 globalThis.window={location:{href:'https://linkd.com/schedule-demo'}};globalThis.location=window.location;
 globalThis.document={referrer:'',createElement:()=>({}),head:{appendChild:s=>scripts.push(s)},cookie:''};
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{globalPrivacyControl:false,doNotTrack:null}});
 trackPage();assert.equal(scripts.length,0);
 chooseAdvertising('allow');assert.equal(store.get(CONSENT_KEY),'allow');assert.equal(scripts.length,1);
 const queue=window.fbq.queue;
 assert.equal(queue.filter(a=>a[2]==='PageView').length,1);trackPage();assert.equal(queue.filter(a=>a[2]==='PageView').length,1);
 trackAcceptedLead(new Response('{}'));assert.equal(queue.filter(a=>a[2]==='Lead').length,0);
 const accepted=new Response('{}',{headers:{'X-Linkd-Lead-ID':'qa-event-1'}});
 trackAcceptedLead(accepted);trackAcceptedLead(accepted);
 assert.equal(queue.filter(a=>a[2]==='Lead').length,1);
 assert.equal(queue.find(a=>a[2]==='Lead')[4].eventID,'qa-event-1');
 chooseAdvertising('decline');trackAcceptedLead(new Response('{}',{headers:{'X-Linkd-Lead-ID':'qa-event-2'}}));assert.equal(queue.filter(a=>a[2]==='Lead').length,1);
 navigator.globalPrivacyControl=true;chooseAdvertising('allow');window.location.href='https://linkd.com/pricing';trackPage();assert.equal(queue.filter(a=>a[2]==='PageView').length,1);
});
