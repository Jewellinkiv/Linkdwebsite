import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { metaLeadRequest, normalizeMetaLead } from '../integrations/meta-leads.mjs';

const env = { META_LEADS_ENABLED: 'true', META_LEADS_VERIFY_TOKEN: 'v'.repeat(32), META_LEADS_APP_SECRET: 's'.repeat(32), META_LEADS_PAGE_TOKEN: 'page-token-for-unit-tests', META_LEADS_PAGE_ID: '103040359383405', META_LEADS_FORM_IDS: '123456789', SALES_FORCE_ENABLED: 'true', SALES_FORCE_SIGNING_KEY: 'k'.repeat(32), META_LEADS_FORM_NAME: 'Facebook lead form' };
const event = { leadgen_id: '987654321', page_id: env.META_LEADS_PAGE_ID, form_id: '123456789', ad_id: '777777777' };
const lead = { id: event.leadgen_id, form_id: event.form_id, created_time: '2026-12-11T12:00:00+0000', field_data: [ {name:'full_name', values:['Internal QA']}, {name:'email', values:['qa@example.com']}, {name:'phone_number', values:['555-0100']}, {name:'company_name', values:['Synthetic Jewelry']}, {name:'what_is_your_role', values:['Owner / Director / Manager']} ] };
const payload = e => ({object:'page', entry:[{id:e.page_id, changes:[{field:'leadgen',value:e}]}]});
function request(body = payload(event), secret = env.META_LEADS_APP_SECRET) {
  const raw = JSON.stringify(body);
  return new Request('https://linkd.com/api/meta/leads', { method:'POST', body:raw, headers:{'x-hub-signature-256':`sha256=${createHmac('sha256',secret).update(raw).digest('hex')}`} });
}
test('verification requires enabled integration and matching secret', async () => {
  const url = `https://linkd.com/api/meta/leads?hub.mode=subscribe&hub.verify_token=${env.META_LEADS_VERIFY_TOKEN}&hub.challenge=12345`;
  const result = await metaLeadRequest(new Request(url), env);
  assert.equal(result.status,200); assert.equal(await result.text(),'12345');
  assert.equal((await metaLeadRequest(new Request(url), {...env,META_LEADS_ENABLED:'false'})).status,503);
  assert.equal((await metaLeadRequest(new Request(url.replace('v'.repeat(32),'wrong')) ,env)).status,403);
});
test('rejects forged requests before fetching personal information', async () => {
  let fetched = false;
  const result = await metaLeadRequest(request(payload(event),'wrong-secret'),env,{fetch:async()=>{fetched=true;}});
  assert.equal(result.status,401); assert.equal(fetched,false);
});
test('ignores other Pages and forms without retrieving their leads', async () => {
  let fetched = false;
  const dependencies = {fetch:async()=>{fetched=true;}};
  assert.equal((await metaLeadRequest(request(payload({...event,page_id:'999999999'})),env,dependencies)).status,200);
  assert.equal((await metaLeadRequest(request(payload({...event,form_id:'111111111'})),env,dependencies)).status,200);
  assert.equal(fetched,false);
});
test('retrieves permitted lead and delivers attribution and stable dedupe key', async () => {
  let intake;
  const result = await metaLeadRequest(request(), env, {
    fetch:async(url,options)=>{
      assert.equal(new URL(url).origin,'https://graph.facebook.com');
      assert.equal(new URL(url).pathname,'/v27.0/987654321');
      assert.equal(url.includes(env.META_LEADS_PAGE_TOKEN),false);
      assert.equal(options.headers.authorization,`Bearer ${env.META_LEADS_PAGE_TOKEN}`);
      assert.equal(options.redirect,'manual');
      return Response.json(lead);
    },
    deliver:async(config,brand,data)=>{assert.equal(brand,'linkd'); intake=data; return {enabled:true};},
  });
  assert.equal(result.status,200);
  assert.equal(intake.submissionId,'meta:987654321');
  assert.equal(intake.company,'Synthetic Jewelry');
  assert.equal(intake.fields['answer:what_is_your_role'],'Owner / Director / Manager');
  assert.equal(intake.fields.metaAdId,event.ad_id);
  assert.equal(intake.tracking.utm_medium,'lead_form');
  assert.equal(normalizeMetaLead(lead,event).submissionId,intake.submissionId);
});
test('does not acknowledge a failed retrieval or downstream delivery', async () => {
  assert.equal((await metaLeadRequest(request(),env,{fetch:async()=>new Response('',{status:403})})).status,503);
  assert.equal((await metaLeadRequest(request(),env,{fetch:async()=>new Response('',{status:302,headers:{location:'https://untrusted.example'}})})).status,503);
  assert.equal((await metaLeadRequest(request(),env,{fetch:async()=>Response.json(lead),deliver:async()=>{throw new Error('downstream unavailable');}})).status,503);
  assert.equal((await metaLeadRequest(request(),env,{fetch:async()=>Response.json(lead),deliver:async()=>({enabled:false})})).status,503);
});
test('rejects mismatched returned form/lead and missing contact data', () => {
  assert.throws(()=>normalizeMetaLead({...lead,form_id:'111111111'},event));
  assert.throws(()=>normalizeMetaLead({...lead,id:'111111111'},event));
  assert.throws(()=>normalizeMetaLead({...lead,field_data:[]},event));
});
test('requires full configuration before receiving events', async () => {
  assert.equal((await metaLeadRequest(request(),{...env,META_LEADS_PAGE_TOKEN:''})).status,503);
  assert.equal((await metaLeadRequest(request(),{...env,SALES_FORCE_ENABLED:'false'})).status,503);
});
test('oversized body and invalid signed payloads are bounded', async () => {
  assert.equal((await metaLeadRequest(request({text:'x'.repeat(65000)}),env)).status,413);
  assert.equal((await metaLeadRequest(request({object:'page',entry:'invalid'}),env)).status,400);
  assert.equal((await metaLeadRequest(request(payload({...event,leadgen_id:'../me'})),env)).status,400);
});
test('organic preview leads do not receive invented ad identifiers', () => {
  const organic = normalizeMetaLead(lead,{...event,ad_id:undefined});
  assert.equal(organic.fields.metaAdId,undefined);
  assert.equal(organic.tracking.utm_content,undefined);
});
