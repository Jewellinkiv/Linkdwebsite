import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { recoverMetaLeads } from '../integrations/meta-lead-recovery.mjs';
const env={META_LEADS_ENABLED:'true',SALES_FORCE_ENABLED:'true',META_LEADS_PAGE_TOKEN:'test-token',META_LEADS_PAGE_ID:'103040359383405',META_LEADS_FORM_IDS:'1859760935074361',SALES_FORCE_SIGNING_KEY:'k'.repeat(32)};
const body={formId:'1859760935074361',leadIds:['1921238362368034']};
const lead={id:body.leadIds[0],form_id:body.formId,created_time:'2026-12-12T16:59:18Z',field_data:[{name:'full_name',values:['Internal QA']},{name:'email',values:['qa@example.com']},{name:'current_pos',values:['Synthetic POS']}]};
function request(data=body,{secret=env.SALES_FORCE_SIGNING_KEY,timestamp=String(Math.floor(Date.now()/1000)),prefix='meta-lead-recovery/v1'}={}){
 const raw=JSON.stringify(data);return new Request('https://linkd.com/api/meta/leads/recover',{method:'POST',body:raw,headers:{'x-linkd-recovery-timestamp':timestamp,'x-linkd-recovery-signature':'sha256='+createHmac('sha256',secret).update(`${prefix}:${timestamp}:${raw}`).digest('hex')}});
}
test('recovery authenticates before fetching any lead',async()=>{
 const dependencies={fetch:()=>{throw new Error('must not fetch');}};
 for(const options of [{secret:'forged'},{timestamp:'1700000000'},{prefix:'other-context'}])assert.equal((await recoverMetaLeads(request(body,options),env,dependencies)).status,401);
 assert.equal((await recoverMetaLeads(new Request('https://linkd.com/api/meta/leads/recover'),env,dependencies)).status,405);
});
test('recovery bounds lead IDs and rejects forms outside existing allowlist',async()=>{
 const dependencies={fetch:()=>{throw new Error('must not fetch');}};
 for(const data of [{...body,formId:'999999999'},{...body,leadIds:['../me']},{...body,leadIds:[]},{...body,leadIds:Array(21).fill(lead.id)}])assert.equal((await recoverMetaLeads(request(data),env,dependencies)).status,400);
});
test('real source recovery retains January metadata and stable deduplication',async()=>{
 const delivered=[];const dependencies={fetch:async()=>Response.json(lead),deliver:async(_env,brand,payload)=>{assert.equal(brand,'linkd');delivered.push(payload);return {enabled:true};}};
 for(let i=0;i<2;i++){
  const response=await recoverMetaLeads(request({...body,leadIds:[lead.id,lead.id]}),env,dependencies);
  assert.equal(response.status,200);const data=await response.json();assert.deepEqual(data,{results:[{leadId:lead.id,delivered:true}]});assert.equal(JSON.stringify(data).includes('qa@example.com'),false);
 }
 assert.equal(delivered.length,2);assert.equal(delivered[0].submissionId,delivered[1].submissionId);assert.equal(delivered[0].fields.requestedDemoMonth,'January 2027');assert.equal(delivered[0].fields['answer:current_pos'],'Synthetic POS');assert.equal(delivered[0].fields.metaAdId,undefined);
});
test('recovery exposes only failure stage and numeric provider code',async()=>{
 const response=await recoverMetaLeads(request(),env,{fetch:async()=>Response.json({error:{code:190,message:'sensitive provider details'}},{status:400})});
 assert.equal(response.status,503);assert.deepEqual(await response.json(),{results:[{leadId:lead.id,delivered:false,stage:'meta_retrieval',status:400,code:190}]});
 const mismatch=await recoverMetaLeads(request(),env,{fetch:async()=>Response.json({...lead,form_id:'999999999'}),deliver:()=>{throw new Error('must not deliver');}});
 assert.deepEqual((await mismatch.json()).results[0],{leadId:lead.id,delivered:false,stage:'meta_validation'});
 const failure=await recoverMetaLeads(request(),env,{fetch:async()=>Response.json(lead),deliver:async()=>{throw new Error('database details');}});assert.equal((await failure.json()).results[0].stage,'intake_delivery');
});
