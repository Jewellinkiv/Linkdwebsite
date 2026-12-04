import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {deliverIntake,normalizeIntake,withSalesForce} from './integrations/sales-force.mjs';
const env={SALES_FORCE_ENABLED:'true',SALES_FORCE_SIGNING_KEY:'a-test-only-secret-with-32-characters'};
test('signs an allowlisted payload and retries with one submission ID',async()=>{
 const payload=normalizeIntake({submissionId:'same-id',name:'Test Person',email:'test@example.test',storeName:'Test Store',password:'secret',turnstileToken:'secret'},{brand:'linkd',form:'Test inquiry'});
 let calls=0;
 await deliverIntake(env,'linkd',payload,async(url,options)=>{
  calls++;assert.equal(url,'https://sales.linkd.com/api/webhooks/websites/linkd');
  const [t,v]=options.headers['X-Linkd-Signature'].split(',');
  assert.equal(v.slice(3),createHmac('sha256',env.SALES_FORCE_SIGNING_KEY).update(t.slice(2)+'.'+options.body).digest('hex'));
  assert.equal(JSON.parse(options.body).submissionId,'same-id');assert.doesNotMatch(options.body,/password|turnstile/);
  return new Response('{}',{status:calls===1?503:200});
 });assert.equal(calls,2);
});
test('no forwarding when disabled, invalid, or honeypot; failure is not reported as success',async()=>{
 let calls=0;await deliverIntake({},'linkd',{},async()=>{calls++;throw Error()});assert.equal(calls,0);
 const wrap=withSalesForce(async()=>Response.json({ok:true}),{brand:'linkd',form:'Test',getEnv:async()=>({SALES_FORCE_ENABLED:'true'})});
 const req=data=>new Request('https://linkd.com/api/demo',{method:'POST',body:JSON.stringify(data)});
 assert.equal((await wrap(req({name:'Test',email:'test@example.test',website:'bot'}))).status,200);
 assert.equal((await wrap(req({name:'Test',email:'test@example.test'}))).status,503);
});
test('Meta attribution and January intent reach sales without URL secrets or billing fields', () => {
 const result = normalizeIntake({submissionId:'meta-lead-1',name:'Owner',email:'OWNER@example.test',company:'Demo Store',requestType:'onboarding',preferredTiming:'January 2027',preferredContact:'Email',sourceUrl:'https://linkd.com/schedule-demo?intent=onboarding&utm_source=instagram&utm_medium=paid_social&utm_campaign=linkd_january_2027&utm_content=connected_store&token=private#secret',password:'private',cardNumber:'private'}, {brand:'linkd', form:data=>data.requestType==='onboarding'?'Priority onboarding request':'Demo request'});
 assert.equal(result.form,'Priority onboarding request');
 assert.equal(result.email,'owner@example.test');
 assert.equal(result.fields.requestType,'onboarding');
 assert.equal(result.fields.preferredTiming,'January 2027');
 assert.equal(result.tracking.utm_source,'instagram');
 assert.equal(result.tracking.utm_content,'connected_store');
 assert.doesNotMatch(JSON.stringify(result),/private|token=|#secret|cardNumber|password/);
});
test('rejected or oversized forms never reach the sales connector', async () => {
 let configs=0,handlers=0;
 const wrap=withSalesForce(async()=>{handlers++;return Response.json({message:'Invalid'}, {status:400})},{brand:'linkd',form:'Demo',getEnv:async()=>{configs++;return env}});
 const req = data=>new Request('https://linkd.com/api/inquiry',{method:'POST',body:JSON.stringify(data)});
 assert.equal((await wrap(req({name:'Owner',email:'bad'}))).status,400);
 assert.equal((await wrap(req({name:'x'.repeat(65000)}))).status,413);
 assert.equal(configs,0);assert.equal(handlers,1);
});
test('redirect responses cannot send contact data to another destination', async () => {
 let calls=0;
 await assert.rejects(deliverIntake(env,'linkd',{submissionId:'one'},async(url,init)=>{
   calls++; assert.equal(init.redirect,'manual');
   assert.equal(url,'https://sales.linkd.com/api/webhooks/websites/linkd');
   return new Response(null,{status:302,headers:{location:'https://example.invalid/collect'}});
 }));
 assert.ok(calls<=3);
});
test('conversion receipt is returned only after CRM acknowledgement', async () => {
 const original=globalThis.fetch;
 const req=()=>new Request('https://linkd.com/api/inquiry',{method:'POST',body:JSON.stringify({submissionId:'confirmed-lead',name:'QA',email:'qa@example.test'})});
 try {
  globalThis.fetch=async()=>Response.json({id:'record'});
  const enabled=withSalesForce(async()=>Response.json({ok:true}),{brand:'linkd',form:'Demo',getEnv:async()=>env});
  const result=await enabled(req());assert.equal(result.headers.get('X-Linkd-Lead-ID'),'confirmed-lead');assert.deepEqual(await result.json(),{ok:true});
  const disabled=withSalesForce(async()=>Response.json({ok:true}),{brand:'linkd',form:'Demo',getEnv:async()=>({})});
  assert.equal((await disabled(req())).headers.get('X-Linkd-Lead-ID'),null);
  globalThis.fetch=async()=>new Response(null,{status:503});
  const failed=await enabled(req());assert.equal(failed.status,503);assert.equal(failed.headers.get('X-Linkd-Lead-ID'),null);
 }finally{globalThis.fetch=original}
});
test('server Lead and browser receipt share one ID; Meta failure does not lose the accepted inquiry', async () => {
 const original=globalThis.fetch, calls=[];
 try {
  globalThis.fetch=async(url,init)=>{
   calls.push(String(url));
   if(String(url).startsWith('https://graph.facebook.com/')) {
    const e=JSON.parse(init.body).data[0]; assert.equal(e.event_name,'Lead');assert.equal(e.event_id,'confirmed-lead');
    assert.equal(e.event_source_url,'https://linkd.com/schedule-demo');
    assert.doesNotMatch(init.body,/qa@example|password|QA/);
    return Response.json({error:'unavailable'},{status:503});
   }
   return Response.json({id:'record'});
  };
  const wrapped=withSalesForce(async()=>Response.json({ok:true}),{brand:'linkd',form:'Demo',page:'/schedule-demo',getEnv:async()=>({...env,META_CONVERSIONS_ACCESS_TOKEN:'test-only'})});
  const result=await wrapped(new Request('https://linkd.com/api/inquiry',{method:'POST',headers:{cookie:'linkd-advertising-choice-v1=allow','user-agent':'Test browser','cf-connecting-ip':'192.0.2.1'},body:JSON.stringify({submissionId:'confirmed-lead',name:'QA',email:'qa@example.test'})}));
  assert.equal(result.status,200);assert.equal(result.headers.get('X-Linkd-Lead-ID'),'confirmed-lead');
  assert.deepEqual(calls,['https://sales.linkd.com/api/webhooks/websites/linkd','https://graph.facebook.com/v25.0/1129846359674735/events']);
 } finally {globalThis.fetch=original;}
});
