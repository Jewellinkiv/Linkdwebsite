import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { dimensions, documentDimensions, measurementRequest, recordMeasurement } from '../integrations/site-measurement.mjs';
const landing='https://linkd.com/guided-demo?utm_source=fb&utm_campaign=linkd_carousel_dec2026&fbclid=private-click&email=private@example.com';
const expected={page:'/guided-demo',source:'facebook',campaign:'carousel_dec2026'};
function database(){const rows=[];return {rows,env:{SITE_MEASUREMENT:{prepare:sql=>({bind:(...values)=>({run:async()=>rows.push({sql,values})})})}}};}
function request(body, extra={}){return new Request('https://linkd.com/api/site-measurement',{method:'POST',headers:{origin:'https://linkd.com','content-type':'application/json',...extra},body:JSON.stringify(body)});}
test('campaign dimensions are bounded and strip all identifiers and arbitrary labels',()=>{
 assert.deepEqual(dimensions(landing),expected);
 assert.deepEqual(dimensions('https://linkd.com/cfo?utm_source=ig&utm_campaign=internal_tracking_qa_1211'),{page:'/cfo',source:'instagram',campaign:'internal_qa'});
 assert.deepEqual(dimensions('https://linkd.com/?utm_source=person@example.com&utm_campaign=secret'),{page:'/',source:'other',campaign:'other'});
 for(const url of ['https://linkd.com/start?token=secret','https://evil.test/guided-demo','https://linkd.com/api/test'])assert.equal(dimensions(url),null);
});
test('document counts exclude crawlers, prefetch, RSC, failures and non-HTML responses',()=>{
 const html=new Response('<html/>',{headers:{'content-type':'text/html'}});
 assert.deepEqual(documentDimensions(new Request(landing),html),expected);
 for(const headers of [{'user-agent':'facebookexternalhit/1.1'},{purpose:'prefetch'},{'sec-purpose':'prefetch;prerender'},{rsc:'1'}])assert.equal(documentDimensions(new Request(landing,{headers}),html),null);
 assert.equal(documentDimensions(new Request(landing),new Response('',{status:404})),null);
 assert.equal(documentDimensions(new Request(landing),new Response('{}',{headers:{'content-type':'application/json'}})),null);
});
test('aggregate receipt needs no marketing consent and persists only six bounded columns',async()=>{
 const {rows,env}=database();
 assert.equal((await measurementRequest(request({...expected,metric:'loaded_pending'}),env)).status,204);
 assert.equal(rows.length,1);
 assert.deepEqual(rows[0].values.slice(1),['/guided-demo','facebook','carousel_dec2026','loaded_pending']);
 assert.match(rows[0].sql,/total=total\+1/);
 assert.doesNotMatch(JSON.stringify(rows),/private-click|private@example.com|user-agent|cookie/);
});
test('reject cross-site, arbitrary payloads, unbounded bodies and private paths',async()=>{
 const {rows,env}=database();
 const body={...expected,metric:'loaded_allowed'};
 assert.equal((await measurementRequest(request(body,{origin:'https://evil.test'}),env)).status,403);
 assert.equal((await measurementRequest(request(body,{'sec-fetch-site':'cross-site'}),env)).status,403);
 assert.equal((await measurementRequest(request({...body,email:'private@example.com'}),env)).status,400);
 assert.equal((await measurementRequest(request({...body,metric:'meta_page_accepted'}),env)).status,400);
 assert.equal((await measurementRequest(request({...body,page:'/account'}),env)).status,400);
 assert.equal((await measurementRequest(request({...body,source:'x'.repeat(700)}),env)).status,413);
 assert.equal(rows.length,0);
});
test('storage outages are isolated and visible; cannot silently report a saved count',async()=>{
 assert.equal(await recordMeasurement({},expected,'document'),false);
 const {env}=database();env.SITE_MEASUREMENT.prepare=()=>{throw new Error('offline');};
 assert.equal((await measurementRequest(request({...expected,metric:'loaded_pending'}),env)).status,503);
});
test('browser signal is independent of React/Meta and sends no credentials or referrer',async()=>{
 const code=readFileSync(new URL('../public/site-measurement.js',import.meta.url),'utf8');
 for(const [choice,privacy,throws,metric] of [[null,false,false,'pending'],['allow',false,false,'allowed'],['decline',false,false,'declined'],['allow',true,false,'privacy_blocked'],[null,false,true,'storage_unavailable']]){
  const calls=[], listeners={};
  const context={URL,Set,location:new URL(landing),navigator:{globalPrivacyControl:privacy},localStorage:{getItem:()=>{if(throws)throw Error();return choice;}},document:{},window:{addEventListener:(type,callback)=>listeners[type]=callback},fetch:async(path,options)=>calls.push({path,...options})};
  vm.runInNewContext(code,context);
  assert.equal(calls.length,1);assert.equal(JSON.parse(calls[0].body).metric,'loaded_'+metric);
  assert.equal(calls[0].credentials,'omit');assert.equal(calls[0].referrerPolicy,'no-referrer');
  assert.doesNotMatch(calls[0].body,/private|fbclid|email/);
  listeners['linkd-advertising-choice']({detail:'allow'});listeners['linkd-advertising-choice']({detail:'allow'});
  assert.equal(calls.length,2);
 }
});
