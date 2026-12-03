import test from 'node:test';
import assert from 'node:assert/strict';
import { captureAttribution } from '../integrations/attribution.mjs';
import { normalizeIntake } from '../integrations/sales-force.mjs';

test('ad attribution survives navigation and reaches the sales payload', () => {
  const data = new Map();
  const storage = { getItem: k => data.get(k), setItem: (k,v) => data.set(k,v) };
  captureAttribution('https://linkd.com/?utm_source=instagram&utm_medium=paid_social&utm_campaign=launch&utm_content=video-v9&token=secret', storage);
  const tracking = captureAttribution('https://linkd.com/schedule-demo', storage);
  const lead = normalizeIntake({name:'Test',email:'qa@example.test',tracking}, {brand:'linkd',form:'Demo'});
  assert.equal(lead.tracking.utm_source, 'instagram');
  assert.equal(lead.tracking.utm_content, 'video-v9');
  assert.doesNotMatch(JSON.stringify([...data.values()]), /token|secret/);
  captureAttribution('https://linkd.com/?utm_source=facebook&utm_campaign=new', storage);
  assert.deepEqual(captureAttribution('https://linkd.com/start', storage), {utm_source:'facebook',utm_campaign:'new'});
});

test('unavailable or corrupt storage never blocks submitting a lead', () => {
  const broken = {getItem(){throw Error();},setItem(){throw Error();}};
  assert.deepEqual(captureAttribution('https://linkd.com/', broken), {});
  assert.deepEqual(captureAttribution('https://linkd.com/?utm_source=facebook', broken), {utm_source:'facebook'});
  assert.deepEqual(captureAttribution('https://linkd.com/', {getItem:()=>'{',setItem(){}}), {});
});
