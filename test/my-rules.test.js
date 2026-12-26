// YOUR tests. Add at least 5 tests here for rules that the provided tests do not cover.
// Give each test a name that says which rule it checks (see docs/booking-rules.md).
//
// Ideas: the 12-digit "91..." phone form; a hold placed exactly 60 minutes before
// the slot starts; the 23:00 slot at Vijay Nagar on a Friday (and that it does not
// exist on a Thursday); a phone whose hold limit frees up when one hold expires;
// releasing a hold twice; a released hold making the slot free again; the
// Christmas Day price of the Rau football pitch.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from './helpers/server.js';

let app;
before(async () => { app = await startServer('2026-12-17T10:00:00+05:30'); });
after(async () => { await app.close(); });

test('example: the health check answers', async () => {
  const res = await app.get('/api/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { ok: true });
});

test('section 1: Vijay Nagar has the 23:00 slot on Friday and Saturday only', async () => {
  const lastStart = async (date) => {
    const res = await app.get(`/api/slots?pitch=VN-C1&date=${date}`);
    return res.body.slots.at(-1).start;
  };
  assert.equal(await lastStart('2026-12-17'), '22:00'); // Thursday
  assert.equal(await lastStart('2026-12-18'), '23:00'); // Friday
  assert.equal(await lastStart('2026-12-19'), '23:00'); // Saturday
  assert.equal(await lastStart('2026-12-20'), '22:00'); // Sunday
});
