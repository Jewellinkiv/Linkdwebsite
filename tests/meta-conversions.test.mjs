import test from 'node:test';
import assert from 'node:assert/strict';
import { sendMetaEvent, pageViewRequest } from '../integrations/meta-conversions.mjs';
import { CONSENT_KEY } from '../integrations/meta-pixel.mjs';

const env = { META_CONVERSIONS_ACCESS_TOKEN: 'test-only-never-live' };
const event = { name: 'PageView', id: 'test-event-1', url: 'https://linkd.com/?utm_source=instagram&fbclid=click' };
const headers = { origin: 'https://linkd.com', 'content-type':'application/json',
  'user-agent':'Test browser', 'cf-connecting-ip':'192.0.2.1',
  cookie:`${CONSENT_KEY}=allow; _fbp=fb.1.1796382000000.123456; _fbc=fb.1.1796382000000.click` };
const request = (overrides = {}, body = { id: event.id, url: event.url }) => new Request('https://linkd.com/api/meta/page-view', {
  method: 'POST', headers: { ...headers, ...overrides }, body: JSON.stringify(body),
});

test('server events require consent and respect browser privacy signals', async () => {
  let calls = 0;
  const send = async () => { calls++; return Response.json({events_received:1}); };
  for (const change of [{cookie:''}, {cookie:`${CONSENT_KEY}=decline`}, {'sec-gpc':'1'}, {dnt:'1'}]) {
    assert.equal((await sendMetaEvent(request(change),env,event,send)).status,'skipped');
  }
  assert.equal((await sendMetaEvent(request(),{},event,send)).status,'skipped');
  assert.equal(calls,0);
});

test('server copy uses the browser event ID and sends no form data or URL identifiers', async () => {
  const result = await sendMetaEvent(request(),env,event,async (url,init) => {
    assert.equal(url,'https://graph.facebook.com/v25.0/1129846359674735/events');
    assert.equal(init.redirect,'manual');
    const body = JSON.parse(init.body), e = body.data[0];
    assert.equal(e.event_name,'PageView'); assert.equal(e.event_id,event.id);
    assert.equal(e.event_source_url,'https://linkd.com/');
    assert.equal(e.user_data.fbc,'fb.1.1796382000000.click');
    assert.equal(e.user_data.client_ip_address,'192.0.2.1');
    assert.doesNotMatch(init.body,/password|email|utm_|fbclid|test-only|test_event_code/);
    return Response.json({events_received:1});
  });
  assert.equal(result.status,'accepted');
});

test('signup Lead is a fixed server event; private page views and credential URLs are refused', async () => {
  let calls = 0;
  const send = async () => { calls++; return Response.json({events_received:1}); };
  assert.equal((await sendMetaEvent(request(),env,{...event,name:'Lead',url:'https://linkd.com/start'},send)).status,'accepted');
  for (const url of ['https://linkd.com/start','https://linkd.com/account','https://secret@linkd.com/','https://linkd.com/?email=private','https://elsewhere.invalid/'])
    assert.equal((await sendMetaEvent(request(),env,{...event,url},send)).status,'invalid');
  assert.equal(calls,1);
});

test('public endpoint accepts only bounded same-origin PageView requests', async () => {
  const sent = [];
  const send = async (_,init) => { sent.push(JSON.parse(init.body).data[0]); return Response.json({events_received:1}); };
  assert.equal((await pageViewRequest(request({origin:'https://evil.invalid'}),env,send)).status,403);
  assert.equal((await pageViewRequest(request({'sec-fetch-site':'cross-site'}),env,send)).status,403);
  assert.equal((await pageViewRequest(request({}, {id:event.id,url:'x'.repeat(2200)}),env,send)).status,413);
  assert.equal((await pageViewRequest(request({}, {id:event.id,url:'https://linkd.com/account'}),env,send)).status,400);
  assert.equal((await pageViewRequest(request({}, {...event,name:'Lead'}),env,send)).status,204);
  assert.equal(sent.length,1); assert.equal(sent[0].event_name,'PageView');
});

test('a rejected or unavailable Meta service does not reject the lead', async () => {
  for (const send of [async()=>{throw Error('network')}, async()=>Response.json({error:{message:'Rejected'}},{status:400}), async()=>Response.json({events_received:0})])
    assert.equal((await sendMetaEvent(request(),env,{...event,name:'Lead'},send)).status,'failed');
});

test('engagement cannot manufacture leads or transmit arbitrary contact data', async () => {
  const { engagementRequest } = await import('../integrations/meta-conversions.mjs');
  const sent = [];
  const send = async (_, init) => { sent.push(JSON.parse(init.body).data[0]); return Response.json({ events_received: 1 }); };
  for (const body of [
    { name: 'Lead' }, { name: 'Purchase' }, { name: 'ViewContent', content: 'owner@example.com' },
    { name: 'LinkdVideoStart', content: 'private' },
  ]) assert.equal((await engagementRequest(request({}, { id: 'engagement-1', url: 'https://linkd.com/guided-demo', ...body }), env, send)).status, 400);
  assert.equal(sent.length, 0);
  assert.equal((await engagementRequest(request({}, { id: 'engagement-2', url: 'https://linkd.com/guided-demo', name: 'ViewContent', content: 'make-a-sale', email: 'private@example.com' }), env, send)).status, 204);
  assert.equal(sent[0].event_name, 'ViewContent');
  assert.deepEqual(sent[0].custom_data, {content_name: 'make-a-sale', content_category: 'guided_demo'});
  assert.doesNotMatch(JSON.stringify(sent), /private@example/);
  assert.equal((await engagementRequest(request({cookie:''}, { id: 'engagement-3', url: 'https://linkd.com/guided-demo', name: 'LinkdDemoComplete', content: 'make-a-sale' }), env, send)).status, 204);
  assert.equal(sent.length, 1);
});

test('demo engagement remains distinct from a lead and exposes delivery status', async () => {
 const {engagementRequest}=await import('../integrations/meta-conversions.mjs');
 const received=[];
 const send=async(_,init)=>{received.push(JSON.parse(init.body).data[0]);return Response.json({events_received:1});};
 const body={id:'engaged-demo-qa',url:'https://linkd.com/guided-demo',name:'LinkdDemoEngaged',content:'customer-story'};
 const accepted=await engagementRequest(request({},body),env,send);
 assert.equal(accepted.status,204); assert.equal(accepted.headers.get('X-Linkd-Meta-Status'),'accepted');
 assert.equal(received[0].event_name,'LinkdDemoEngaged'); assert.equal(received[0].custom_data.content_name,'customer-story');
 const declined=await engagementRequest(request({cookie:''},body),env,send);
 assert.equal(declined.headers.get('X-Linkd-Meta-Status'),'skipped'); assert.equal(received.length,1);
 const unavailable=await engagementRequest(request({},body),{},send);
 assert.equal(unavailable.headers.get('X-Linkd-Meta-Status'),'skipped'); assert.equal(received.length,1);
 assert.equal((await engagementRequest(request({}, {...body,content:'person@example.com'}),env,send)).status,400);
});
