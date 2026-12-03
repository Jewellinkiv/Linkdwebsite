import {test} from 'node:test';
import assert from 'node:assert/strict';
import {safePixelPage,CONSENT_KEY,trackPage,trackAcceptedLead,chooseAdvertising} from '../integrations/meta-pixel.mjs';
test('Meta tracking excludes credentials, account pages and tokenized URLs',()=>{
 for(const path of ['/','/pricing','/schedule-demo?utm_source=instagram&fbclid=click','/blog/jewelry-crm','/schedule-demo?intent=onboarding','/schedule-demo?demo_month=2027-01','/#pricing'])assert.equal(safePixelPage('https://linkd.com'+path),true,path);
 for(const path of ['/account','/login','/start','/suite-demo?resumeToken=secret','/?email=owner@example.com','/#secret','/api/trial/session'])assert.equal(safePixelPage('https://linkd.com'+path),false,path);
 assert.equal(safePixelPage('https://linkd.com.evil.test/'),false);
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
