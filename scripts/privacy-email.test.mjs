import test from "node:test";
import assert from "node:assert/strict";
import {emailCorrection} from "./privacy-email.mjs";

test("email correction sends both mailbox challenges in the customer's selected locale", async () => {
  const sent = [];
  const pool = {
    async query(sql, params) {
      assert.match(sql, /SELECT locale FROM inntime_customers/);
      assert.equal(params[0], "request-1");
      assert.equal(params[1], "customer-1");
      return { rows: [{ old_email: "old@example.com", locale: "es" }] };
    },
  };
  const correction = emailCorrection(pool, async message => sent.push(message));
  await correction.start("customer-1", "request-1", "new@example.com");
  assert.equal(sent.length, 2);
  assert.deepEqual(sent.map(x => x.side), ["old", "new"]);
  assert.deepEqual(sent.map(x => x.locale), ["es", "es"]);
  assert.deepEqual(sent.map(x => x.email), ["old@example.com", "new@example.com"]);
  assert.ok(sent.every(x => /^[A-Za-z0-9_-]{43}$/.test(x.token)));
});
