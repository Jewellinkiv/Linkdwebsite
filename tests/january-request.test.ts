import test from 'node:test';
import assert from 'node:assert/strict';
import { sendJanuaryRequest } from '../app/lib/januaryRequest.ts';

test('January follow-up sends contact fields only and never calls signup or billing', async () => {
  for (const requestType of ['reminder', 'trial-demo', 'onboarding'] as const) {
    const calls: string[] = [];
    const input = { submissionId: 'retry-stable-id', requestType, name: 'Test', email: 'test@example.invalid', company: 'Demo', sourceUrl: 'https://linkd.com/start', password: 'must-not-be-sent', card: 'must-not-be-sent' };
    await sendJanuaryRequest(input, async (url, init) => {
      calls.push(String(url));
      const body = JSON.parse(String(init?.body));
      assert.equal(body.requestType, requestType);
      assert.equal(body.submissionId, 'retry-stable-id');
      assert.equal(body.preferredTiming, 'January 2027');
      assert.equal(body.password, undefined);
      assert.equal(body.card, undefined);
      return Response.json({ message: 'Saved' });
    });
    assert.deepEqual(calls, ['/api/inquiry']);
  }
});
test('failed follow-up is surfaced instead of claiming a reminder or demo was saved', async () => {
  await assert.rejects(sendJanuaryRequest({ requestType: 'reminder', name: 'Test', email: 'test@example.invalid', company: 'Demo', sourceUrl: 'https://linkd.com/' }, async () => Response.json({ message: 'Unable to send' }, {status: 502})), /Unable to send/);
});
